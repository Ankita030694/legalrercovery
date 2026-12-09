/**
 * Google Calendar through a normal Gmail account (no Google Workspace).
 *
 * The Gmail that organises the conciliation calls signs in once at /api/admin/google-calendar/connect.
 * Its refresh token is kept in app_settings, and every call event is created on its calendar with a
 * Meet link; Google emails the invite to every guest.
 *
 * Env: GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET (an OAuth "Web application" client whose
 * redirect URIs include <site>/api/admin/google-calendar/callback).
 */

import type { Db } from "mongodb";

export const GOOGLE_CALENDAR_SCOPES = ["https://www.googleapis.com/auth/calendar.events", "openid", "email"];
const SETTINGS_ID = "google_calendar";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const EVENTS_URL = "https://www.googleapis.com/calendar/v3/calendars/primary/events";

function clientCredentials() {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) throw new Error("GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET are not set.");
  return { clientId, clientSecret };
}

export function googleCalendarRedirectUri(origin: string): string {
  return `${origin.replace(/\/$/, "")}/api/admin/google-calendar/callback`;
}

export function googleConsentUrl(origin: string, state: string): string {
  const { clientId } = clientCredentials();
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: googleCalendarRedirectUri(origin),
    response_type: "code",
    scope: GOOGLE_CALENDAR_SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent", // always return a refresh token
    include_granted_scopes: "true",
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

/** Exchanges the consent code and stores the organiser account's refresh token. */
export async function saveGoogleConnection(db: Db, code: string, origin: string): Promise<{ email: string }> {
  const { clientId, clientSecret } = clientCredentials();
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: googleCalendarRedirectUri(origin),
      grant_type: "authorization_code",
    }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data.refresh_token) {
    throw new Error(`Google did not return a refresh token: ${data.error_description || data.error || res.status}`);
  }
  let email = "";
  try {
    email = JSON.parse(Buffer.from(String(data.id_token).split(".")[1], "base64url").toString()).email || "";
  } catch {}

  await db.collection<any>("app_settings").updateOne(
    { _id: SETTINGS_ID },
    { $set: { refreshToken: data.refresh_token, email, scope: data.scope, connectedAt: new Date() } },
    { upsert: true }
  );
  cachedToken = null;
  return { email };
}

export async function getGoogleConnection(db: Db): Promise<{ email: string; connectedAt: Date } | null> {
  const doc = await db.collection<any>("app_settings").findOne({ _id: SETTINGS_ID });
  return doc?.refreshToken ? { email: doc.email || "", connectedAt: doc.connectedAt } : null;
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(db: Db): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.token;
  const doc = await db.collection<any>("app_settings").findOne({ _id: SETTINGS_ID });
  if (!doc?.refreshToken) throw new Error("Google Calendar is not connected. Open /api/admin/google-calendar/connect as admin.");
  const { clientId, clientSecret } = clientCredentials();
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: doc.refreshToken,
      grant_type: "refresh_token",
    }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(`Google token refresh failed: ${data.error_description || data.error || res.status}. Reconnect the Gmail account.`);
  }
  cachedToken = { token: data.access_token, expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.token;
}

export interface CalendarEventInput {
  /** Our own id for the event: lowercase a-v and 0-9 only, 5-1024 characters. Retrying with it never makes a second event. */
  eventId: string;
  summary: string;
  description: string;
  startAt: Date;
  endAt: Date;
  attendees: { email: string; displayName?: string }[];
}

export interface CalendarEventResult {
  eventId: string;
  meetUrl: string | null;
  htmlLink: string | null;
}

function meetUrlOf(event: any): string | null {
  return (
    event?.hangoutLink ||
    event?.conferenceData?.entryPoints?.find((p: any) => p.entryPointType === "video")?.uri ||
    null
  );
}

/** Creates the call on the organiser's calendar with a Meet link and has Google email the invite to every guest. */
export async function createMeetEvent(db: Db, input: CalendarEventInput): Promise<CalendarEventResult> {
  const token = await getAccessToken(db);
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  const body = {
    id: input.eventId,
    summary: input.summary,
    description: input.description,
    start: { dateTime: input.startAt.toISOString(), timeZone: "Asia/Kolkata" },
    end: { dateTime: input.endAt.toISOString(), timeZone: "Asia/Kolkata" },
    attendees: input.attendees,
    guestsCanInviteOthers: false,
    guestsCanModify: false,
    conferenceData: {
      createRequest: { requestId: input.eventId, conferenceSolutionKey: { type: "hangoutsMeet" } },
    },
    reminders: { useDefault: false, overrides: [{ method: "popup", minutes: 30 }] },
  };

  let res = await fetch(`${EVENTS_URL}?conferenceDataVersion=1&sendUpdates=all`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  let event: any = await res.json().catch(() => ({}));

  if (res.status === 409) {
    // Already created on an earlier try
    res = await fetch(`${EVENTS_URL}/${input.eventId}`, { headers });
    event = await res.json().catch(() => ({}));
  }
  if (!res.ok) {
    throw new Error(`Google Calendar error ${res.status}: ${event?.error?.message || "unknown"}`);
  }

  // The Meet link can take a moment to be ready
  for (let attempt = 0; attempt < 3 && !meetUrlOf(event) && event?.conferenceData?.createRequest?.status?.statusCode === "pending"; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const again = await fetch(`${EVENTS_URL}/${input.eventId}`, { headers });
    if (again.ok) event = await again.json();
  }

  return { eventId: event.id || input.eventId, meetUrl: meetUrlOf(event), htmlLink: event.htmlLink || null };
}

/** Event id for a case's call: our ids are hex, which the Calendar API accepts. */
export function conciliationEventId(caseDbId: string, bookingDate: string, slotId: string): string {
  return `lrc${caseDbId}${bookingDate.replace(/-/g, "")}${slotId}`.toLowerCase();
}
