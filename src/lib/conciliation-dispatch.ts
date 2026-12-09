/**
 * Runs the conciliation add-on on a schedule (see /api/cron/conciliation):
 * - the day after notice 2: books the earliest slot if the user never picked one, sends the conciliation
 *   notice to the accused (email + WhatsApp), creates the Google Calendar event with a Meet link (Google
 *   emails the invite), and emails/WhatsApps the user and both advocates their join links;
 * - on the day of the call: reminds the user and the accused;
 * - after the call: marks it completed.
 */

import { ObjectId, type Db } from "mongodb";
import {
  CONCILIATORS,
  CONCILIATOR_NAMES,
  NOTICE_ISSUING_ADVOCATE,
  autoBookEarliestSlot,
  formatCallDate,
  generateJoinCode,
  getConciliationWindow,
  joinUrl,
  releaseBooking,
  slotLabel,
} from "./conciliation";
import { generateConciliationNoticePDF } from "./conciliation-notice-pdf";
import {
  accusedNoticeEmail,
  advocatesBriefEmail,
  alertConciliationTeam,
  clientBookedEmail,
  reminderEmail,
  sendWatiTemplate,
  type CallDetails,
} from "./conciliation-notify";
import { conciliationEventId, createMeetEvent } from "./google-calendar";
import { sendLegalRecoveryEmail, sendNoticeEmail } from "./email";
import { validEmails } from "./recipient-emails";

const HOUR = 60 * 60 * 1000;
const STALE_LOCK_MS = 15 * 60 * 1000;
/** A booked slot must start at least this long after the notice goes, or the earliest free slot is used. */
const MIN_NOTICE_TO_CALL_MS = 6 * HOUR;
const REMINDER_BEFORE_MS = 3 * HOUR;
const COMPLETE_AFTER_END_MS = 2 * HOUR;
const MAX_SEND_ATTEMPTS = 3;
const ADVOCATE_ADDRESS = "Block-G, Sector-57, Gurugram, Haryana India-122001";

export interface ConciliationRunResult {
  noticesSent: number;
  autoBooked: number;
  reminded: number;
  completed: number;
  cancelled: number;
  problems: string[];
}

function ddmmyyyy(value?: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  if (isNaN(d.getTime())) return undefined;
  const [y, m, day] = new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10).split("-");
  return `${day}-${m}-${y}`;
}

async function loadClient(db: Db, caseDoc: any) {
  let user: any = null;
  try {
    user = await db.collection("users").findOne({ _id: new ObjectId(String(caseDoc.userId)) });
  } catch {}
  return {
    name: caseDoc.clientName || user?.name || user?.companyName || "Client",
    email: validEmails(caseDoc.clientEmail, user?.email)[0] || "",
    phone: caseDoc.clientPhone || user?.phone || "",
  };
}

function callDetails(caseDoc: any, clientName: string): CallDetails {
  const b = caseDoc.conciliation.booking;
  return {
    caseRef: caseDoc.caseId,
    noticeRef: `${caseDoc.caseId}-CN`,
    clientName,
    accusedName: caseDoc.defaulterName,
    amount: Number(caseDoc.stuckAmount) || 0,
    dateText: formatCallDate(b.date),
    timeText: slotLabel(b.slotId),
    advocates: CONCILIATOR_NAMES,
  };
}

async function setConciliation(db: Db, caseId: unknown, fields: Record<string, unknown>) {
  const $set: Record<string, unknown> = { "conciliation.updatedAt": new Date().toISOString() };
  for (const [k, v] of Object.entries(fields)) $set[`conciliation.${k}`] = v;
  await db.collection("cases").updateOne({ _id: caseId as any }, { $set });
}

async function makeCalendarEvent(db: Db, caseDoc: any, clientName: string, clientEmail: string) {
  const b = caseDoc.conciliation.booking;
  const attendees = [
    ...validEmails(caseDoc.email, caseDoc.email2).map(email => ({ email, displayName: caseDoc.defaulterName })),
    ...(clientEmail ? [{ email: clientEmail, displayName: clientName }] : []),
    ...CONCILIATORS.map(c => ({ email: c.email, displayName: c.name })),
  ];
  return createMeetEvent(db, {
    eventId: conciliationEventId(String(caseDoc._id), b.date, b.slotId),
    summary: `Conciliation: ${clientName} and ${caseDoc.defaulterName} (Ref ${caseDoc.caseId}-CN)`,
    description:
      `Mediation/conciliation session about the dues claimed by ${clientName} from ${caseDoc.defaulterName}, ` +
      `conducted by ${CONCILIATOR_NAMES}.\n\nJoin with the Google Meet link in this invite at the scheduled time.`,
    startAt: new Date(b.startAt),
    endAt: new Date(b.endAt),
    attendees,
  });
}

async function sendNotice(db: Db, caseDoc: any, now: Date, result: ConciliationRunResult): Promise<void> {
  const lock = await db.collection("cases").updateOne(
    { _id: caseDoc._id, "conciliation.status": "booked" },
    { $set: { "conciliation.status": "sending", "conciliation.lockedAt": now.toISOString() } }
  );
  if (lock.modifiedCount === 0) return;

  const con = caseDoc.conciliation;
  const b = con.booking;
  const client = await loadClient(db, caseDoc);
  const d = callDetails(caseDoc, client.name);

  // One personal link each, so the team can see who opened theirs
  const joinCodes = con.joinCodes || { client: generateJoinCode(), accused: generateJoinCode(), advocates: generateJoinCode() };
  if (!con.joinCodes) {
    await db.collection<any>("conciliation_links").insertMany(
      (["client", "accused", "advocates"] as const).map(party => ({
        _id: joinCodes[party],
        caseId: caseDoc._id,
        caseRef: caseDoc.caseId,
        party,
        createdAt: now,
        clickCount: 0,
      }))
    );
    await setConciliation(db, caseDoc._id, { joinCodes });
  }
  const links = { client: joinUrl(joinCodes.client), accused: joinUrl(joinCodes.accused), advocates: joinUrl(joinCodes.advocates) };

  const pdf = await generateConciliationNoticePDF({
    noticeDate: now,
    noticeRef: d.noticeRef,
    issuingAdvocate: NOTICE_ISSUING_ADVOCATE,
    advocateAddress: ADVOCATE_ADDRESS,
    conciliatorNames: CONCILIATORS.map(c => c.name),
    accusedName: caseDoc.defaulterName,
    accusedPhone: caseDoc.phone,
    accusedAddress: caseDoc.address,
    clientName: client.name,
    amount: d.amount,
    invoiceNo: caseDoc.invoiceNo || caseDoc.invoices?.[0]?.invoiceNo,
    dueDate: caseDoc.dueDate,
    notice1Date: ddmmyyyy(caseDoc.timeline?.[0]?.completedAt),
    notice2Date: ddmmyyyy(caseDoc.timeline?.[1]?.completedAt),
    callDateText: d.dateText,
    callTimeText: d.timeText,
    joinUrl: links.accused,
  });
  const pdfName = `${String(caseDoc.defaulterName).replace(/[^a-zA-Z0-9]/g, "_")}_Conciliation_Notice.pdf`;

  // 1. The accused: email and WhatsApp
  const accusedEmails = validEmails(caseDoc.email, caseDoc.email2);
  const notice = accusedNoticeEmail(d, links.accused);
  const emailSent = accusedEmails.length
    ? await sendNoticeEmail(accusedEmails.join(","), notice.subject, notice.html, pdf, pdfName).catch(() => false)
    : false;
  const accusedPhones = [caseDoc.phone, caseDoc.phone2].filter(Boolean);
  const waResults = await Promise.all(
    accusedPhones.map(phone =>
      sendWatiTemplate("notice", phone, "conciliation_notice_accused", {
        accused_name: caseDoc.defaulterName,
        client_name: client.name,
        claim_amount: `₹${d.amount.toLocaleString("en-IN")}`,
        call_date: d.dateText,
        call_time: d.timeText,
        join_link: links.accused,
      })
    )
  );
  const whatsappSent = waResults.length > 0 && waResults.some(Boolean);

  if (!emailSent && !whatsappSent) {
    const attempts = (Number(con.attempts) || 0) + 1;
    const giveUp = attempts >= MAX_SEND_ATTEMPTS;
    await setConciliation(db, caseDoc._id, {
      status: giveUp ? "unschedulable" : "booked",
      attempts,
      lastError: "The conciliation notice could not be delivered by email or WhatsApp.",
    });
    if (giveUp) {
      result.problems.push(`${caseDoc.caseId}: notice undeliverable`);
      await alertConciliationTeam(
        `Conciliation notice could not be delivered: ${caseDoc.caseId}`,
        `<p>The conciliation notice for case <strong>${caseDoc.caseId}</strong> (${client.name} v. ${caseDoc.defaulterName}) failed ${attempts} times on email and WhatsApp. The call on ${d.dateText}, ${d.timeText} has not been sent to anyone. Please contact the user.</p>`
      );
    }
    return;
  }

  // 2. The Google Calendar invite with the Meet link (Google emails it to every guest)
  let calendarEventId: string | null = null;
  let meetUrl: string | null = null;
  let calendarError: string | null = null;
  try {
    const ev = await makeCalendarEvent(db, caseDoc, client.name, client.email);
    calendarEventId = ev.eventId;
    meetUrl = ev.meetUrl;
    if (!meetUrl) calendarError = "Google created the event without a Meet link.";
  } catch (err: any) {
    calendarError = err?.message || String(err);
  }
  if (calendarError) {
    await alertConciliationTeam(
      `Conciliation call needs a Meet link: ${caseDoc.caseId}`,
      `<p>The notice for case <strong>${caseDoc.caseId}</strong> went out, but the Google Calendar event failed: ${calendarError}</p><p>The scheduler retries every 15 minutes. Everyone's join link will start working as soon as the event exists. If Google Calendar was disconnected, reconnect it at /api/admin/google-calendar/connect.</p>`
    );
  }

  // 3. The user and the advocates
  const booked = clientBookedEmail(d, links.client);
  if (client.email) await sendNoticeEmail(client.email, booked.subject, booked.html, pdf, pdfName).catch(() => false);
  if (client.phone) {
    await sendWatiTemplate("notice", client.phone, "conciliation_booked_client", {
      client_name: client.name,
      accused_name: caseDoc.defaulterName,
      call_date: d.dateText,
      call_time: d.timeText,
      join_link: links.client,
    });
  }
  const brief = advocatesBriefEmail(d, links.advocates, meetUrl, {
    client: [client.phone, client.email].filter(Boolean).join(", "),
    accused: [caseDoc.phone, accusedEmails.join(", ")].filter(Boolean).join(", "),
  });
  await sendNoticeEmail(CONCILIATORS.map(c => c.email).join(","), brief.subject, brief.html, pdf, pdfName).catch(() => false);

  await setConciliation(db, caseDoc._id, {
    status: "notice_sent",
    noticeRef: d.noticeRef,
    noticeSentAt: now.toISOString(),
    delivery: accusedEmails.length ? { email: emailSent, whatsapp: whatsappSent } : { email: false, emailSkipped: true, whatsapp: whatsappSent },
    calendarEventId,
    meetUrl,
    lastError: calendarError,
  });
  await db.collection("dispatch_logs").insertOne({
    caseId: caseDoc.caseId,
    dbId: caseDoc._id,
    step: "conciliation",
    noticeRef: d.noticeRef,
    recipientEmail: accusedEmails.join(", "),
    recipientPhone: accusedPhones.join(", "),
    dispatchedAt: now.toISOString(),
    callAt: b.startAt,
    channels: {
      email: accusedEmails.length ? { status: emailSent ? "success" : "failed", error: emailSent ? null : "Email failed" } : { status: "skipped", error: "No valid email address on file" },
      whatsapp: { status: whatsappSent ? "success" : "failed", error: whatsappSent ? null : "WATI template failed" },
    },
  });
  result.noticesSent++;
}

async function sendReminders(db: Db, caseDoc: any, now: Date, result: ConciliationRunResult) {
  const claim = await db.collection("cases").updateOne(
    { _id: caseDoc._id, "conciliation.status": "notice_sent", "conciliation.reminderSentAt": { $exists: false } },
    { $set: { "conciliation.reminderSentAt": now.toISOString() } }
  );
  if (claim.modifiedCount === 0) return;

  const con = caseDoc.conciliation;
  const client = await loadClient(db, caseDoc);
  const d = callDetails(caseDoc, client.name);
  const links = { client: joinUrl(con.joinCodes.client), accused: joinUrl(con.joinCodes.accused) };

  const accusedEmails = validEmails(caseDoc.email, caseDoc.email2);
  if (accusedEmails.length) {
    const m = reminderEmail(caseDoc.defaulterName, d, links.accused);
    await sendLegalRecoveryEmail(accusedEmails.join(","), m.subject, m.html).catch(() => false);
  }
  for (const phone of [caseDoc.phone, caseDoc.phone2].filter(Boolean)) {
    await sendWatiTemplate("notice", phone, "conciliation_reminder_accused", {
      accused_name: caseDoc.defaulterName,
      client_name: client.name,
      call_date: d.dateText,
      call_time: d.timeText,
      join_link: links.accused,
    });
  }
  if (client.email) {
    const m = reminderEmail(client.name, d, links.client);
    await sendLegalRecoveryEmail(client.email, m.subject, m.html).catch(() => false);
  }
  if (client.phone) {
    await sendWatiTemplate("notice", client.phone, "conciliation_reminder_client", {
      client_name: client.name,
      accused_name: caseDoc.defaulterName,
      call_date: d.dateText,
      call_time: d.timeText,
      join_link: links.client,
    });
  }
  result.reminded++;
}

async function processCase(db: Db, caseDoc: any, now: Date, result: ConciliationRunResult) {
  const con = caseDoc.conciliation;

  // A run that stopped half way through sending: try again
  if (con.status === "sending") {
    if (now.getTime() - new Date(con.lockedAt || 0).getTime() < STALE_LOCK_MS) return;
    await db.collection("cases").updateOne(
      { _id: caseDoc._id, "conciliation.status": "sending" },
      { $set: { "conciliation.status": "booked" } }
    );
    con.status = "booked";
  }

  if (con.status === "awaiting_slot" || con.status === "booked") {
    if (caseDoc.status !== "active") {
      if (con.booking?.key) await releaseBooking(db, con.booking.key, caseDoc._id);
      await setConciliation(db, caseDoc._id, { status: "cancelled", lastError: `Case is ${caseDoc.status}.` });
      result.cancelled++;
      return;
    }
    const step = Number(caseDoc.currentStep) || 1;
    if (step >= 4) {
      await setConciliation(db, caseDoc._id, { status: "unschedulable", lastError: "Notice 3 went out before the conciliation notice." });
      result.problems.push(`${caseDoc.caseId}: notice 3 already sent`);
      await alertConciliationTeam(
        `Conciliation missed: ${caseDoc.caseId}`,
        `<p>Case <strong>${caseDoc.caseId}</strong> paid for conciliation, but notice 3 went out before the conciliation notice could. Please arrange the call by hand or refund the user.</p>`
      );
      return;
    }
    if (step !== 3) return; // notice 2 hasn't gone yet
    const window = getConciliationWindow(caseDoc);
    if (!window || now < window.noticeAt) return;

    let current = caseDoc;
    const b = con.booking;
    const bookingStillWorks =
      b && window.dates.includes(b.date) && new Date(b.startAt).getTime() - now.getTime() >= MIN_NOTICE_TO_CALL_MS;
    if (!bookingStillWorks) {
      const booked = await autoBookEarliestSlot(db, caseDoc, now);
      if (!booked.ok) {
        await setConciliation(db, caseDoc._id, { status: "unschedulable", lastError: booked.error });
        result.problems.push(`${caseDoc.caseId}: no free slot`);
        await alertConciliationTeam(
          `No conciliation slot left: ${caseDoc.caseId}`,
          `<p>Case <strong>${caseDoc.caseId}</strong> paid for conciliation, but every slot before notice 3 is taken. Please arrange a call by hand or refund the user.</p>`
        );
        return;
      }
      result.autoBooked++;
      current = await db.collection("cases").findOne({ _id: caseDoc._id });
      if (!current) return;
    }
    await sendNotice(db, current, now, result);
    return;
  }

  if (con.status === "notice_sent" && con.booking) {
    const start = new Date(con.booking.startAt).getTime();
    const end = new Date(con.booking.endAt).getTime();

    if (!con.meetUrl && start > now.getTime()) {
      try {
        const client = await loadClient(db, caseDoc);
        const ev = await makeCalendarEvent(db, caseDoc, client.name, client.email);
        if (ev.meetUrl) await setConciliation(db, caseDoc._id, { calendarEventId: ev.eventId, meetUrl: ev.meetUrl, lastError: null });
      } catch (err: any) {
        await setConciliation(db, caseDoc._id, { lastError: err?.message || String(err) });
      }
    }
    if (!con.reminderSentAt && now.getTime() >= start - REMINDER_BEFORE_MS && now.getTime() < start) {
      await sendReminders(db, caseDoc, now, result);
    }
    if (now.getTime() > end + COMPLETE_AFTER_END_MS) {
      await setConciliation(db, caseDoc._id, { status: "completed" });
      result.completed++;
    }
  }
}

export async function runConciliationScheduler(db: Db, now = new Date()): Promise<ConciliationRunResult> {
  const result: ConciliationRunResult = { noticesSent: 0, autoBooked: 0, reminded: 0, completed: 0, cancelled: 0, problems: [] };
  const cases = await db
    .collection("cases")
    .find({ "conciliation.status": { $in: ["awaiting_slot", "booked", "sending", "notice_sent"] } })
    .limit(200)
    .toArray();
  for (const caseDoc of cases) {
    try {
      await processCase(db, caseDoc, now, result);
    } catch (err: any) {
      console.error(`[Conciliation] Case ${caseDoc.caseId} failed:`, err);
      result.problems.push(`${caseDoc.caseId}: ${err?.message || err}`);
    }
  }
  return result;
}
