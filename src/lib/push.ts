/**
 * Notifications on the phones that have the Legal Recovery app, sent through Firebase Cloud
 * Messaging (free, no Cloud Functions).
 *
 * The app registers its phone at POST /api/mobile/push-device. The places that save an Inbox
 * notification, a payment or a conciliation change then call pushToUser().
 *
 * Env: FIREBASE_SERVICE_ACCOUNT, the whole JSON of a service account key of the Firebase project.
 * Without it nothing is sent and everything else works as before.
 */

import crypto from "crypto";
import type { Db } from "mongodb";

const DEVICES = "push_devices";
const MAX_PHONES_PER_USER = 10;
const TIMEOUT_MS = 5_000;
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

/** `_id` is the phone's Firebase installation ID, so a phone belongs to one account at a time. */
interface PushDevice {
  _id: string;
  userId: string;
  platform: string;
  updatedAt: Date;
}

/**
 * One notification. It can be read on a locked phone by anyone nearby, so it must never hold a
 * name, an amount or the text of a reply.
 */
export interface PushAlert {
  /** The same tag replaces the earlier notification on the phone. */
  tag: string;
  title: string;
  body: string;
  /** Page the app opens: "inbox", "home" or "case:<LR reference>" (AlertRoutes in the app). */
  route: string;
}

// ---- The words ------------------------------------------------------------

const caseRoute = (caseId?: string) => (caseId ? `case:${caseId}` : "inbox");

export const paymentAlert: PushAlert = {
  tag: "payment",
  title: "Payment received",
  body: "Thank you. Your account is updated.",
  route: "home",
};

export function noticeSentAlert(caseId: string, step: number): PushAlert {
  return {
    tag: `notice:${caseId}:${step}`,
    title: `Notice ${step} has been sent`,
    body: "Tap to see your case.",
    route: caseRoute(caseId),
  };
}

export function policeComplaintAlert(caseId: string): PushAlert {
  return {
    tag: `police:${caseId}`,
    title: "Your police complaint has been sent",
    body: "Tap to see your case.",
    route: caseRoute(caseId),
  };
}

/** For a reply or email update saved in the Inbox. `null` for the client's own message. */
export function inboxAlert(item: {
  type: string;
  caseId?: string;
  metadata?: { senderRole?: string; messageId?: string };
}): PushAlert | null {
  if (item.metadata?.senderRole === "client") return null;
  const isReply = item.type === "email_reply" || item.type === "whatsapp_reply";
  return {
    tag: isReply ? `reply:${item.caseId}` : `update:${item.metadata?.messageId || item.caseId}`,
    title: isReply ? "New reply on your case" : "New update on your case",
    body: "Tap to read it in your Inbox.",
    route: "inbox",
  };
}

const CALL_WORDS: Record<string, [title: string, body: string]> = {
  notice_sent: ["Your conciliation notice has been sent", "Tap to see how to join the call."],
  completed: ["Your conciliation call is complete", "Tap to see your case."],
  cancelled: ["Your conciliation call was cancelled", "Tap to see your case."],
  unschedulable: ["Update on your conciliation call", "Our team will contact you to arrange it."],
};

/** `null` for a step the client does not need to hear about. */
export function conciliationAlert(caseId: string, status: unknown): PushAlert | null {
  const words = CALL_WORDS[String(status)];
  return words ? { tag: `call:${caseId}`, title: words[0], body: words[1], route: caseRoute(caseId) } : null;
}

/** Our team picked or changed the time of the call. */
export function callTimeAlert(caseId: string): PushAlert {
  return {
    tag: `call:${caseId}`,
    title: "Your conciliation call has a new time",
    body: "Tap to see the day and time.",
    route: caseRoute(caseId),
  };
}

// ---- The phones -----------------------------------------------------------

export function isPushConfigured(): boolean {
  return serviceAccount() !== null;
}

let indexReady: Promise<unknown> | null = null;

export async function savePushDevice(db: Db, userId: string, fid: string, platform: string): Promise<void> {
  const devices = db.collection<PushDevice>(DEVICES);
  indexReady ??= devices.createIndex({ userId: 1, updatedAt: -1 }).catch(() => {
    indexReady = null;
  });
  await indexReady;
  await devices.updateOne({ _id: fid }, { $set: { userId, platform, updatedAt: new Date() } }, { upsert: true });
}

// ---- Sending --------------------------------------------------------------

/** Before 8 am and after 9 pm in India the notification comes without a sound. */
export function isQuietTime(now: Date): boolean {
  const hour = new Date(now.getTime() + IST_OFFSET_MS).getUTCHours();
  return hour < 8 || hour >= 21;
}

/** Sends to every phone of the user. Never throws: a notification must not break a payment or a notice. */
export async function pushToUser(db: Db, userId: unknown, alert: PushAlert | null): Promise<void> {
  try {
    const account = serviceAccount();
    if (!account || !alert || !userId) return;
    const devices = await db
      .collection<PushDevice>(DEVICES)
      .find({ userId: String(userId) })
      .sort({ updatedAt: -1 })
      .limit(MAX_PHONES_PER_USER)
      .toArray();
    if (devices.length === 0) return;

    const accessToken = await getAccessToken(account);
    const isQuiet = isQuietTime(new Date());
    await Promise.all(devices.map((device) => sendToPhone(db, account, accessToken, device._id, alert, isQuiet)));
  } catch (err) {
    console.error("[Push] Not sent:", err instanceof Error ? err.message : err);
  }
}

async function sendToPhone(
  db: Db,
  account: ServiceAccount,
  accessToken: string,
  fid: string,
  alert: PushAlert,
  isQuiet: boolean
): Promise<void> {
  try {
    const res = await fetch(`https://fcm.googleapis.com/v1/projects/${account.project_id}/messages:send`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ message: buildMessage(fid, alert, isQuiet) }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (res.ok) return;
    const data: any = await res.json().catch(() => ({}));
    const code = data?.error?.details?.find((d: any) => d?.errorCode)?.errorCode || data?.error?.status || res.status;
    // The app was removed, logged out or belongs to another Firebase project
    if (code === "UNREGISTERED" || code === "SENDER_ID_MISMATCH") {
      await db.collection<PushDevice>(DEVICES).deleteOne({ _id: fid });
      return;
    }
    console.error(`[Push] Firebase refused a message: ${code}`);
  } catch (err) {
    console.error("[Push] One phone was not reached:", err instanceof Error ? err.message : err);
  }
}

/** The channel ids and the icon are defined in the app (device_phone_alerts.dart). */
export function buildMessage(fid: string, alert: PushAlert, isQuiet: boolean) {
  return {
    fid,
    notification: { title: alert.title, body: alert.body },
    data: { route: alert.route, tag: alert.tag, quiet: isQuiet ? "1" : "0" },
    android: {
      // Without this a phone in deep sleep gets it much later
      priority: "HIGH",
      ttl: "259200s", // a phone that is off for 3 days still gets it
      notification: {
        channel_id: isQuiet ? "case_updates_quiet" : "case_updates",
        tag: alert.tag,
        icon: "ic_notice",
        color: "#DC2626",
        visibility: "PUBLIC",
      },
    },
  };
}

// ---- Signing in to Firebase -----------------------------------------------

interface ServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

function serviceAccount(): ServiceAccount | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
  if (!raw) return null;
  try {
    const account = JSON.parse(raw);
    if (account.project_id && account.client_email && account.private_key) return account;
  } catch {}
  console.error("[Push] FIREBASE_SERVICE_ACCOUNT is not the JSON of a service account key.");
  return null;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(account: ServiceAccount): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = crypto.createSign("RSA-SHA256").update(unsigned).sign(account.private_key, "base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`Google sign-in failed: ${data.error || res.status}`);
  cachedToken = { value: data.access_token, expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.value;
}
