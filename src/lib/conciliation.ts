/**
 * Conciliation add-on (₹699 per opposing party).
 *
 * The day after notice 2 goes out, the accused gets a Conciliation Notice on the AMA Legal Solutions
 * letterhead. Our team then holds a video call with the accused on the user's behalf, on Google Meet, in a
 * slot the user picked, on a day between the conciliation notice and notice 3. Notice 3 and the police
 * complaint stay on schedule. To users and the accused the call is "facilitated by AMA Legal Solutions":
 * never describe it as two advocates, and never name them.
 *
 * Only general-recovery cases have it: loan-recovery cases file the police complaint on day 3.
 */

import crypto from "crypto";
import type { Db } from "mongodb";

import { CONCILIATION_FEE_PER_PARTY } from "./conciliation-pricing";

export {
  CONCILIATION_FEE_PER_PARTY,
  calculateConciliationFee,
  parseConciliationChoice,
} from "./conciliation-pricing";

/** Outside production, CONCILIATION_TEST_ADVOCATE_EMAIL sends the advocates' emails and invites to a test inbox. */
const advocateTestInbox =
  process.env.NODE_ENV !== "production" ? process.env.CONCILIATION_TEST_ADVOCATE_EMAIL?.trim() : undefined;

/** The advocates invited to every call, so a slot holds one call. Internal: they get the brief and the invite. */
export const CONCILIATORS = [
  { name: "Advocate Shrey Arora", email: "shreyarora17@gmail.com", phone: "7042813171" },
  { name: "Advocate Anuj Anand Malik", email: "advanujmalik@gmail.com", phone: "8700343611" },
].map(c => (advocateTestInbox ? { ...c, email: advocateTestInbox } : c));

/** How the people running the call are named to users and the other party. Never name the advocates there. */
export const CONCILIATION_TEAM = "AMA Legal Solutions";

/** The office contact printed in the conciliation notice for the other party. Both are printed in point 5 of the notice. */
export const CONCILIATION_CONTACT_EMAIL = "notice@amalegalsolutions.com";
export const CONCILIATION_CONTACT_PHONE = "8700343611";

export const CONCILIATION_PLATFORM = "Google Meet";

export const CONCILIATION_SLOTS = [
  { id: "1100", startHour: 11, endHour: 12, label: "11:00 am – 12:00 pm" },
  { id: "1500", startHour: 15, endHour: 16, label: "3:00 pm – 4:00 pm" },
] as const;

export type ConciliationSlotId = (typeof CONCILIATION_SLOTS)[number]["id"];

/** Calls that can run in the same slot. Both advocates attend every call, so one. */
export const CALLS_PER_SLOT = 1;

/** No calls on these weekdays (0 = Sunday). */
export const CONCILIATION_DAYS_OFF = [0];

/** The conciliation notice goes this long after notice 2. */
export const NOTICE_DELAY_AFTER_NOTICE_2_MS = 24 * 60 * 60 * 1000;

const DAY_MS = 24 * 60 * 60 * 1000;
const NOTICE_INTERVAL_MS = 7 * DAY_MS;
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

export type ConciliationStatus =
  | "awaiting_slot" // paid, no slot picked yet
  | "booked" // slot picked, notice not sent yet
  | "sending" // the scheduler is sending the notice right now
  | "notice_sent" // notice, invite and links sent
  | "completed" // the call time has passed
  | "cancelled" // the case stopped before the notice went out
  | "unschedulable"; // no free slot was left before notice 3; the team must arrange it

export interface ConciliationBooking {
  key: string;
  date: string; // YYYY-MM-DD, IST
  slotId: ConciliationSlotId;
  startAt: string; // ISO
  endAt: string; // ISO
  pickedBy: "user" | "auto" | "admin";
  pickedAt: string;
}

export interface CaseConciliation {
  status: ConciliationStatus;
  fee: number;
  source: "checkout" | "case_page";
  purchasedAt: string;
  txnId?: string;
  booking?: ConciliationBooking;
  noticeRef?: string;
  noticeSentAt?: string;
  delivery?: { email: boolean; whatsapp: boolean; emailSkipped?: boolean };
  calendarEventId?: string;
  meetUrl?: string;
  joinCodes?: { client: string; accused: string; advocates: string };
  reminderSentAt?: string;
  lockedAt?: string;
  attempts?: number;
  lastError?: string;
  updatedAt?: string;
}

/** YYYY-MM-DD of a moment, in India time. */
export function istDateKey(d: Date): string {
  return new Date(d.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function istWeekday(dateKey: string): number {
  return new Date(`${dateKey}T00:00:00Z`).getUTCDay();
}

function addDays(dateKey: string, days: number): string {
  const d = new Date(`${dateKey}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function slotTimes(dateKey: string, slotId: string): { startAt: Date; endAt: Date } | null {
  const slot = CONCILIATION_SLOTS.find(s => s.id === slotId);
  if (!slot) return null;
  const midnightUtc = new Date(`${dateKey}T00:00:00Z`).getTime();
  return {
    startAt: new Date(midnightUtc + slot.startHour * 3600000 - IST_OFFSET_MS),
    endAt: new Date(midnightUtc + slot.endHour * 3600000 - IST_OFFSET_MS),
  };
}

export function slotLabel(slotId: string): string {
  return CONCILIATION_SLOTS.find(s => s.id === slotId)?.label || slotId;
}

/** "Tuesday, 15 December 2026" */
export function formatCallDate(dateKey: string): string {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function isConciliationEligibleCase(caseDoc: any): boolean {
  return (caseDoc?.category || "general-recovery") !== "loan-recovery";
}

export interface ConciliationWindow {
  /** When the conciliation notice is due to go out. */
  noticeAt: Date;
  /** When notice 3 is due. */
  notice3At: Date;
  /** Days a call can be on (IST), in order. */
  dates: string[];
}

/**
 * The days a case's call can be on: after the day the conciliation notice goes out and before the
 * day notice 3 is due. Unknown until notice 1 has gone out, since the later notices follow it.
 */
export function getConciliationWindow(caseDoc: any): ConciliationWindow | null {
  if (!caseDoc || !Array.isArray(caseDoc.timeline) || !isConciliationEligibleCase(caseDoc)) return null;
  const step = Number(caseDoc.currentStep) || 1;
  if (step < 2 || step > 3) return null;

  let notice2At: Date;
  let notice3At: Date;
  if (step === 2) {
    // Notice 2 is scheduled; notice 3 follows it by 7 days
    const scheduled = caseDoc.timeline[1]?.scheduledAt;
    if (!scheduled) return null;
    notice2At = new Date(scheduled);
    notice3At = new Date(notice2At.getTime() + NOTICE_INTERVAL_MS);
  } else {
    const sent = caseDoc.timeline[1]?.completedAt;
    const scheduled3 = caseDoc.timeline[2]?.scheduledAt;
    if (!sent || !scheduled3) return null;
    notice2At = new Date(sent);
    notice3At = new Date(scheduled3);
  }
  if (isNaN(notice2At.getTime()) || isNaN(notice3At.getTime())) return null;

  const noticeAt = new Date(notice2At.getTime() + NOTICE_DELAY_AFTER_NOTICE_2_MS);
  const lastDate = istDateKey(notice3At);
  const dates: string[] = [];
  for (let d = addDays(istDateKey(noticeAt), 1); d < lastDate; d = addDays(d, 1)) {
    if (!CONCILIATION_DAYS_OFF.includes(istWeekday(d))) dates.push(d);
  }
  return { noticeAt, notice3At, dates };
}

export interface SlotOption {
  date: string;
  slotId: ConciliationSlotId;
  label: string;
  startAt: string;
  available: boolean;
  /** The slot this case already holds. */
  mine: boolean;
}

/** Every slot in a case's window, with whether it is still free. */
export async function listSlotOptions(db: Db, caseDoc: any, now = new Date()): Promise<SlotOption[]> {
  const window = getConciliationWindow(caseDoc);
  if (!window || window.dates.length === 0) return [];

  const bookings = await db
    .collection("conciliation_bookings")
    .find({ date: { $in: window.dates } })
    .project({ date: 1, slotId: 1, caseId: 1 })
    .toArray();
  const caseIdStr = String(caseDoc._id);
  const takenCount = new Map<string, number>();
  for (const b of bookings) {
    if (String(b.caseId) === caseIdStr) continue;
    const k = `${b.date}_${b.slotId}`;
    takenCount.set(k, (takenCount.get(k) || 0) + 1);
  }
  const myKey = caseDoc.conciliation?.booking ? `${caseDoc.conciliation.booking.date}_${caseDoc.conciliation.booking.slotId}` : null;

  const options: SlotOption[] = [];
  for (const date of window.dates) {
    for (const slot of CONCILIATION_SLOTS) {
      const times = slotTimes(date, slot.id)!;
      const k = `${date}_${slot.id}`;
      options.push({
        date,
        slotId: slot.id,
        label: slot.label,
        startAt: times.startAt.toISOString(),
        available: times.startAt > now && (takenCount.get(k) || 0) < CALLS_PER_SLOT,
        mine: k === myKey,
      });
    }
  }
  return options;
}

/**
 * Books a slot for a case, freeing any slot it held before. One booking document per seat in a slot
 * (`<date>_<slot>_<n>`), so two cases can never take the same seat even when they book at once.
 */
export async function bookSlot(
  db: Db,
  caseDoc: any,
  date: string,
  slotId: string,
  pickedBy: ConciliationBooking["pickedBy"],
  now = new Date()
): Promise<{ ok: true; booking: ConciliationBooking } | { ok: false; error: string }> {
  const window = getConciliationWindow(caseDoc);
  const times = slotTimes(date, slotId);
  if (!window || !times) return { ok: false, error: "This slot can't be booked for this case." };
  if (!window.dates.includes(date)) return { ok: false, error: "Pick a day between notice 2 and notice 3." };
  if (times.startAt <= now) return { ok: false, error: "That slot has already started." };

  const caseId = caseDoc._id;
  const previous: ConciliationBooking | undefined = caseDoc.conciliation?.booking;
  if (previous && previous.date === date && previous.slotId === slotId) return { ok: true, booking: previous };

  let key: string | null = null;
  for (let seat = 1; seat <= CALLS_PER_SLOT && !key; seat++) {
    const candidate = `${date}_${slotId}_${seat}`;
    try {
      await db.collection<any>("conciliation_bookings").insertOne({
        _id: candidate,
        date,
        slotId,
        caseId,
        caseRef: caseDoc.caseId,
        bookedAt: now,
      });
      key = candidate;
    } catch (err: any) {
      if (err?.code !== 11000) throw err;
    }
  }
  if (!key) return { ok: false, error: "That slot was just taken. Please pick another one." };

  const booking: ConciliationBooking = {
    key,
    date,
    slotId: slotId as ConciliationSlotId,
    startAt: times.startAt.toISOString(),
    endAt: times.endAt.toISOString(),
    pickedBy,
    pickedAt: now.toISOString(),
  };

  // Only a case still waiting for its notice can change slot
  const update = await db.collection("cases").updateOne(
    { _id: caseId, "conciliation.status": { $in: ["awaiting_slot", "booked"] } },
    { $set: { "conciliation.status": "booked", "conciliation.booking": booking, "conciliation.updatedAt": now.toISOString() } }
  );
  if (update.modifiedCount === 0) {
    await db.collection<any>("conciliation_bookings").deleteOne({ _id: key });
    return { ok: false, error: "The conciliation notice has already gone out, so the slot can't change now." };
  }
  if (previous?.key) await releaseBooking(db, previous.key, caseId);
  return { ok: true, booking };
}

export async function releaseBooking(db: Db, key: string, caseId: unknown): Promise<void> {
  await db.collection<any>("conciliation_bookings").deleteOne({ _id: key, caseId });
}

/** Books the earliest free slot in the case's window. */
export async function autoBookEarliestSlot(db: Db, caseDoc: any, now = new Date()) {
  const options = await listSlotOptions(db, caseDoc, now);
  for (const option of options) {
    if (!option.available) continue;
    const res = await bookSlot(db, caseDoc, option.date, option.slotId, "auto", now);
    if (res.ok) return res;
  }
  return { ok: false as const, error: "No free slot is left before notice 3." };
}

/** The conciliation record a case gets when the add-on is paid for. */
export function newCaseConciliation(source: CaseConciliation["source"], txnId?: string, now = new Date()): CaseConciliation {
  return {
    status: "awaiting_slot",
    fee: CONCILIATION_FEE_PER_PARTY,
    source,
    purchasedAt: now.toISOString(),
    ...(txnId ? { txnId } : {}),
    updatedAt: now.toISOString(),
  };
}

/** Whether a case can still have the add-on bought for it from the case page. */
export function canAddConciliation(caseDoc: any): boolean {
  return (
    isConciliationEligibleCase(caseDoc) &&
    caseDoc?.status === "active" &&
    !caseDoc?.conciliation &&
    (Number(caseDoc?.currentStep) || 1) <= 2
  );
}

const JOIN_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateJoinCode(): string {
  const bytes = crypto.randomBytes(7);
  return Array.from(bytes, b => JOIN_CODE_ALPHABET[b % JOIN_CODE_ALPHABET.length]).join("");
}

export function joinUrl(code: string): string {
  return `https://legalrecovery.in/j/${code}`;
}

/** Opening the join link this long before the call goes straight to Meet. */
export const JOIN_OPENS_BEFORE_MS = 15 * 60 * 1000;
/** And it keeps working this long after the slot ends. */
export const JOIN_CLOSES_AFTER_MS = 60 * 60 * 1000;
