import crypto from "crypto";
import { Db, ObjectId } from "mongodb";
import { getPublicBaseUrl } from "@/lib/dispatch-batch";
import {
  buildDispatchBatchEmailHtml,
  dispatchBatchEmailSubject,
  sendDispatchBatchEmail,
} from "@/lib/dispatch-batch-email";
import {
  batchCountsAsMailed,
  noticeNumberToTimelineStep,
  resolveBatchNoticeNumber,
  type NoticeNumber,
} from "@/lib/dispatch-eligibility";
import { getDispatcherEmail } from "@/lib/dispatch-settings";
import { IMPLANTIUM_REPRESENTEE_ID } from "@/lib/implantium";

export const ACTOLOAN_REPRESENTEE_ID = "6a7b1038924f12ad12ac4f9d";

interface AutoLotRule {
  key: string;
  clientLabel: string;
  representeeId: string;
  /** Physical notice numbers that go to the dispatcher for this client. */
  notices: NoticeNumber[];
}

/**
 * Clients whose notices go to the dispatcher by themselves, as one email per lot with a
 * download-all button. Everything else stays with the dispatch consoles (or, for retail
 * cases that paid for Speed Post, with `notifyDispatcherOfNotice`).
 */
export const AUTO_LOT_RULES: AutoLotRule[] = [
  { key: "actoloan", clientLabel: "Actoloan", representeeId: ACTOLOAN_REPRESENTEE_ID, notices: [1, 2, 3] },
  { key: "implantium", clientLabel: "Implantium", representeeId: IMPLANTIUM_REPRESENTEE_ID, notices: [3] },
];

/** Notices emailed to the party before this moment were handled by hand and are never picked up. */
export const AUTO_LOT_LIVE_FROM = "2026-12-21T11:45:00.000Z";

/** A lot is mailed once nothing new has gone out for this long, so the dispatcher gets one email for the whole lot. */
const QUIET_MS = 20 * 60 * 1000;
/** A lot that keeps trickling is mailed anyway once its first notice is this old. */
const MAX_WAIT_MS = 3 * 60 * 60 * 1000;
/** The ZIP is built when the dispatcher clicks the button; larger lots are split so it finishes in time. */
const MAX_CASES_PER_EMAIL = 100;
const DOWNLOAD_LINK_DAYS = 14;
const LOCK_MS = 10 * 60 * 1000;
const LOCK_ID = "auto-lot-lock";
const SKIPPED_CASE_STATUSES = ["recovered", "paused"];
const STILL_SENDING_STATUSES = ["scheduled", "processing", "partially_delivered", "failed"];

export const AUTO_LOT_SOURCE = "auto-lot";

interface LotNotice {
  caseDoc: any;
  noticeNumber: NoticeNumber;
  completedAt: string;
}

export interface AutoLotResult {
  lot: string;
  cases: number;
  action: "sent" | "email_failed" | "waiting" | "would_send";
  batchId?: string;
  reason?: string;
}

function timelineEntry(caseDoc: any, step: number): any | null {
  const timeline = Array.isArray(caseDoc?.timeline) ? caseDoc.timeline : [];
  return timeline.find((t: any, idx: number) => (Number(t?.step) || idx + 1) === step) || null;
}

function representeeMatch(rule: AutoLotRule) {
  return { $in: [rule.representeeId, new ObjectId(rule.representeeId)] as any[] };
}

/** Notices of this client already emailed to the party (after go-live) that are not with the dispatcher yet. */
async function findUnmailedNotices(db: Db, rule: AutoLotRule, liveFrom: string): Promise<LotNotice[]> {
  const cases = await db
    .collection("cases")
    .find({
      representeeId: representeeMatch(rule),
      status: { $nin: SKIPPED_CASE_STATUSES },
      timeline: { $elemMatch: { status: "completed", completedAt: { $gte: liveFrom } } },
    })
    .toArray();
  if (cases.length === 0) return [];

  const caseIds = cases.map(c => c._id);
  const priorBatches = await db
    .collection("dispatch_batches")
    .find({ $or: [{ caseIds: { $in: caseIds } }, { caseIds: { $in: caseIds.map(id => id.toString()) } }] })
    .toArray();

  const isWithDispatcher = (c: any, noticeNumber: NoticeNumber) => {
    const id = c._id.toString();
    return priorBatches.some(
      b =>
        (b.caseIds || []).some((bId: any) => String(bId) === id) &&
        resolveBatchNoticeNumber(c, b) === noticeNumber &&
        // An automatic lot counts even if a PDF later failed to build: that shows in the console
        // for a manual resend, and must not trigger a fresh email on every run.
        (batchCountsAsMailed(b, id) || (b.source === AUTO_LOT_SOURCE && b.emailSent !== false))
    );
  };

  const notices: LotNotice[] = [];
  for (const c of cases) {
    for (const noticeNumber of rule.notices) {
      const step = noticeNumberToTimelineStep(noticeNumber, c.category);
      const entry = step === null ? null : timelineEntry(c, step);
      if (!entry || entry.status !== "completed") continue;
      const completedAt = String(entry.completedAt || "");
      if (completedAt < liveFrom) continue;
      if (isWithDispatcher(c, noticeNumber)) continue;
      notices.push({ caseDoc: c, noticeNumber, completedAt });
    }
  }
  return notices;
}

/** Whether the queue still has this notice due for other cases of the client (the lot is mid-send). */
async function isLotStillSending(db: Db, rule: AutoLotRule, noticeNumber: NoticeNumber, now: Date): Promise<boolean> {
  const due = await db
    .collection("cases")
    .find(
      {
        representeeId: representeeMatch(rule),
        status: "active",
        timeline: { $elemMatch: { status: { $in: STILL_SENDING_STATUSES }, scheduledAt: { $lte: now.toISOString() } } },
      },
      { projection: { category: 1, timeline: 1 } }
    )
    .toArray();
  return due.some(c => {
    const step = noticeNumberToTimelineStep(noticeNumber, c.category);
    const entry = step === null ? null : timelineEntry(c, step);
    return !!entry && STILL_SENDING_STATUSES.includes(entry.status) && String(entry.scheduledAt || "") <= now.toISOString();
  });
}

async function sendLot(
  db: Db,
  rule: AutoLotRule,
  noticeNumber: NoticeNumber,
  lot: LotNotice[],
  dispatcherEmail: string,
  now: Date
): Promise<AutoLotResult> {
  const cases = lot.map(n => n.caseDoc);
  const lotKey = `${rule.key}:N${noticeNumber}`;
  const token = crypto.randomBytes(32).toString("hex");
  const batchId = `DISP-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${crypto.randomInt(1000, 10000)}`;
  const expiresAt = new Date(now.getTime() + DOWNLOAD_LINK_DAYS * 24 * 60 * 60 * 1000);
  const notes = `${rule.clientLabel} - Notice ${noticeNumber}. Sent automatically after these notices were emailed to the parties.`;

  // A lot whose email failed earlier is replaced by this attempt, so the console shows one entry for it
  await db.collection("dispatch_batches").deleteMany({ source: AUTO_LOT_SOURCE, autoLotKey: lotKey, emailSent: false });

  const { insertedId } = await db.collection("dispatch_batches").insertOne({
    batchId,
    token,
    source: AUTO_LOT_SOURCE,
    autoLotKey: lotKey,
    caseIds: cases.map(c => c._id),
    caseDispatches: cases.map(c => ({
      caseId: c._id.toString(),
      caseRef: c.caseId || `LR-${c._id.toString().slice(-4)}`,
      defaulterName: c.defaulterName || "Unspecified Person",
      phone: c.phone || "",
      email: c.email || "",
      stuckAmount: Number(c.stuckAmount) || 0,
      category: c.category || "general-recovery",
      step: noticeNumber,
      noticeNumber,
      timelineStep: noticeNumberToTimelineStep(noticeNumber, c.category) ?? noticeNumber,
      label: `Notice ${noticeNumber}`,
    })),
    dispatcherEmail,
    notes,
    targetNotice: noticeNumber,
    targetStep: noticeNumber,
    createdByName: "Automatic",
    totalCases: cases.length,
    status: "active",
    emailSent: false,
    createdAt: now,
    expiresAt,
    downloadCount: 0,
    downloadLogs: [],
  });

  const emailHtml = buildDispatchBatchEmailHtml({
    batchId,
    token,
    cases,
    now,
    expiresAt,
    senderPhone: "",
    dispatcherEmail,
    notes,
    downloadUrl: `${getPublicBaseUrl()}/notice-dispatch/download?token=${token}`,
    resolveNoticeNumber: () => noticeNumber,
  });
  const emailSent = await sendDispatchBatchEmail(
    dispatcherEmail,
    `${dispatchBatchEmailSubject(cases.length)} - ${rule.clientLabel} Notice ${noticeNumber}`,
    emailHtml,
    "[Auto Lot]"
  );

  await db.collection("dispatch_batches").updateOne({ _id: insertedId }, { $set: { emailSent, dispatchedAt: new Date() } });
  console.log(`[Auto Lot] ${lotKey}: ${cases.length} notice(s) to ${dispatcherEmail} as ${batchId}, emailSent=${emailSent}`);
  return { lot: lotKey, cases: cases.length, action: emailSent ? "sent" : "email_failed", batchId };
}

async function acquireLock(db: Db, now: Date): Promise<boolean> {
  try {
    const res = await db.collection<{ _id: string; lockedUntil?: Date }>("dispatch_settings").updateOne(
      { _id: LOCK_ID, lockedUntil: { $lt: now } },
      { $set: { lockedUntil: new Date(now.getTime() + LOCK_MS) } },
      { upsert: true }
    );
    return res.modifiedCount + res.upsertedCount > 0;
  } catch {
    // Duplicate key: another run holds the lock
    return false;
  }
}

/**
 * Emails the dispatcher every finished lot of notices for the clients in AUTO_LOT_RULES.
 * Runs from the dispatch queue cron. A lot is the client's notices of one number that were
 * emailed to the parties and are not with the dispatcher yet; it is mailed once it has gone
 * quiet. A failed email leaves the notices unmailed, so the next run tries again.
 * With `dryRun` nothing is written or sent; the result says what would happen (`liveFrom` then
 * lets a check look further back than go-live).
 */
export async function sendAutoDispatchLots(
  db: Db,
  now = new Date(),
  options: { dryRun?: boolean; liveFrom?: string } = {}
): Promise<AutoLotResult[]> {
  const dryRun = options.dryRun === true;
  const liveFrom = dryRun && options.liveFrom ? options.liveFrom : AUTO_LOT_LIVE_FROM;
  if (!dryRun && !(await acquireLock(db, now))) return [];

  const results: AutoLotResult[] = [];
  try {
    const dispatcherEmail = await getDispatcherEmail(db);
    for (const rule of AUTO_LOT_RULES) {
      const notices = await findUnmailedNotices(db, rule, liveFrom);
      for (const noticeNumber of rule.notices) {
        const lot = notices
          .filter(n => n.noticeNumber === noticeNumber)
          .sort((a, b) => a.completedAt.localeCompare(b.completedAt));
        if (lot.length === 0) continue;
        const lotKey = `${rule.key}:N${noticeNumber}`;

        const oldestAge = now.getTime() - new Date(lot[0].completedAt).getTime();
        const newestAge = now.getTime() - new Date(lot[lot.length - 1].completedAt).getTime();
        if (oldestAge < MAX_WAIT_MS) {
          const reason =
            newestAge < QUIET_MS
              ? "Notices are still going out"
              : (await isLotStillSending(db, rule, noticeNumber, now))
                ? "More notices of this lot are due in the queue"
                : null;
          if (reason) {
            results.push({ lot: lotKey, cases: lot.length, action: "waiting", reason });
            continue;
          }
        }

        for (let i = 0; i < lot.length; i += MAX_CASES_PER_EMAIL) {
          const part = lot.slice(i, i + MAX_CASES_PER_EMAIL);
          results.push(
            dryRun
              ? { lot: lotKey, cases: part.length, action: "would_send" }
              : await sendLot(db, rule, noticeNumber, part, dispatcherEmail, now)
          );
        }
      }
    }
  } catch (err) {
    console.error("[Auto Lot] Failed:", err);
  } finally {
    if (!dryRun) {
      await db
        .collection<{ _id: string; lockedUntil?: Date }>("dispatch_settings")
        .updateOne({ _id: LOCK_ID }, { $set: { lockedUntil: new Date(0) } })
        .catch(() => {});
    }
  }
  return results;
}
