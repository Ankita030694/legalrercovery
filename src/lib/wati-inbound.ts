import type { Db } from "mongodb";

/**
 * Reads incoming WhatsApp messages from WATI's webhook and finds the case they answer
 * (see /api/webhooks/wati).
 */

const RECENT_NOTICE_MS = 14 * 24 * 60 * 60 * 1000;

export interface WatiInbound {
  /** Last 10 digits of the sender's number. */
  phone: string;
  senderName: string;
  text: string;
  messageId: string | null;
}

const MEDIA_WORDS: Record<string, string> = {
  image: "Sent a photo",
  video: "Sent a video",
  audio: "Sent a voice message",
  voice: "Sent a voice message",
  document: "Sent a document",
  sticker: "Sent a sticker",
  location: "Sent a location",
};

/**
 * `null` when it is not a message from a person. WATI names the event "message" and the number
 * "waId"; "messageReceived" and "senderPhone" are kept for setups that send those.
 */
export function readWatiMessage(payload: any): WatiInbound | null {
  if (payload?.eventType !== "message" && payload?.eventType !== "messageReceived") return null;
  if (payload.owner === true) return null; // sent by us

  const digits = String(payload.waId || payload.senderPhone || "").replace(/\D/g, "");
  const words = [
    payload.text,
    payload.buttonReply?.text,
    payload.interactiveButtonReply?.title,
    payload.listReply?.title,
    MEDIA_WORDS[String(payload.type || "").toLowerCase()],
  ].find((value) => typeof value === "string" && value.trim());
  if (digits.length < 10 || !words) return null;

  return {
    phone: digits.slice(-10),
    senderName: String(payload.senderName || "").trim(),
    text: words.trim(),
    messageId: payload.whatsappMessageId || payload.id || null,
  };
}

/**
 * The case this person was last sent a notice for. One person can owe several clients. If more than
 * one of those clients had a notice sent in the last 14 days, the message could be for either, and a
 * reply must never reach the wrong client: `null` then, and the message stays in WATI's own inbox.
 */
export async function findCaseForWhatsApp(db: Db, phone: string, now = new Date()): Promise<any | null> {
  const endsWithPhone = { $regex: `${phone}$` };
  const cases = await db
    .collection("cases")
    .find({ $or: [{ phone: endsWithPhone }, { phone2: endsWithPhone }], userId: { $exists: true, $ne: null } })
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();
  if (cases.length <= 1) return cases[0] || null;

  const byRef = new Map(cases.map((c) => [c.caseId, c]));
  const logs = await db
    .collection("dispatch_logs")
    .find({ caseId: { $in: [...byRef.keys()] } }, { projection: { caseId: 1, dispatchedAt: 1 } })
    .sort({ dispatchedAt: -1 })
    .limit(200)
    .toArray();
  const ownerOf = (caseId: string) => String(byRef.get(caseId)!.userId);
  const latest = logs[0];
  if (!latest) {
    return new Set(cases.map((c) => String(c.userId))).size === 1 ? cases[0] : null;
  }
  const isUnclear = logs.some(
    (log) =>
      now.getTime() - new Date(log.dispatchedAt).getTime() < RECENT_NOTICE_MS &&
      ownerOf(log.caseId) !== ownerOf(latest.caseId)
  );
  return isUnclear ? null : byRef.get(latest.caseId);
}
