/**
 * Messages for the conciliation add-on: WhatsApp templates (WATI) and the email bodies.
 *
 * WATI templates these send, all on the AMA WATI notice account (NOTICE_WATI_*), submitted 2026-12-09.
 * Each takes named variables (sent by name and by position):
 *   To the accused:
 *     conciliation_notice_accused   accused_name, client_name, claim_amount, call_date, call_time, join_link
 *     conciliation_reminder_accused accused_name, client_name, call_date, call_time, join_link
 *   To the user:
 *     conciliation_booked_client    client_name, accused_name, call_date, call_time, join_link
 *     conciliation_reminder_client  client_name, accused_name, call_date, call_time, join_link
 */

import { sendLegalRecoveryEmail } from "./email";

function formatPhone(phone: string): string {
  let p = String(phone || "").trim().replace(/\D/g, "");
  if (p.startsWith("0") && p.length === 11) p = p.slice(1);
  if (p.length === 10) p = `91${p}`;
  return p;
}

/** Sends an approved WATI template. `account` picks the notice WhatsApp number or the main one. */
export async function sendWatiTemplate(
  account: "notice" | "main",
  phone: string,
  template: string,
  params: Record<string, string>
): Promise<boolean> {
  const apiKey = account === "notice" ? process.env.NOTICE_WATI_API_KEY || process.env.WATI_API_KEY : process.env.WATI_API_KEY;
  const baseUrl = account === "notice" ? process.env.NOTICE_WATI_BASE_URL || process.env.WATI_API_ENDPOINT : process.env.WATI_API_ENDPOINT;
  const tenantId = account === "notice" ? process.env.NOTICE_WATI_TENANT_ID : undefined;
  const to = formatPhone(phone);
  if (!apiKey || !baseUrl || to.length < 12) return false;

  let base = baseUrl.replace(/\/$/, "");
  if (tenantId && !base.endsWith(tenantId)) base = `${base}/${tenantId}`;
  const headers: Record<string, string> = {
    Authorization: apiKey.startsWith("Bearer ") ? apiKey : `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
  if (tenantId) {
    headers.tenantId = tenantId;
    headers["Tenant-Id"] = tenantId;
  }

  const values = Object.values(params);
  const parameters = [
    ...Object.entries(params).map(([name, value]) => ({ name, value })),
    ...values.map((value, i) => ({ name: String(i + 1), value })),
  ];

  try {
    const res = await fetch(`${base}/api/v2/sendTemplateMessage?whatsappNumber=${to}`, {
      method: "POST",
      headers,
      body: JSON.stringify({ template_name: template, broadcast_name: template, parameters }),
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`[Conciliation WATI] ${template} to ${to} failed: ${res.status} ${text.slice(0, 300)}`);
      return false;
    }
    try {
      const data = JSON.parse(text);
      if (data.result === false || data.status === "error") {
        console.error(`[Conciliation WATI] ${template} to ${to} refused:`, text.slice(0, 300));
        return false;
      }
    } catch {}
    return true;
  } catch (err) {
    console.error(`[Conciliation WATI] ${template} to ${to} error:`, err);
    return false;
  }
}

const esc = (v: unknown) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const AMA_SIGNATURE = `
  <div style="border-top: 1px solid #e5e7eb; padding-top: 15px; margin-top: 20px;">
    <img src="https://www.legalrecovery.in/notices/ama_logo.png" width="220" height="61" alt="AMA Legal Solutions" style="width: 220px; height: 61px; display: block; margin-bottom: 10px;" />
    <strong style="color: #111827; font-size: 16px; display: block; letter-spacing: 0.5px;">AMA LEGAL SOLUTIONS</strong>
    <span style="font-size: 14px; color: #4b5563; display: block; font-weight: 600;">Advocate &amp; Solicitors</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">HIGH COURT OF DELHI</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">MEMBER - BAR COUNCIL OF DELHI</span>
    <span style="font-size: 13px; color: #6b7280; display: block; margin-top: 5px;">Gurugram-Delhi-Noida-Bengaluru-Mumbai</span>
    <a href="https://www.amalegalsolutions.com" style="font-size: 13px; color: #0066cc; text-decoration: underline; display: block; margin-top: 2px;">www.amalegalsolutions.com</a>
  </div>
  <br />
  <div style="font-size: 11px; color: #9ca3af; line-height: 1.4; border-top: 1px dashed #e5e7eb; padding-top: 10px;">
    <strong>Confidentiality Notice:</strong> This e-mail and any attachments are intended solely for the use of the recipient and may contain privileged or confidential information. If you are not the intended recipient, please notify the sender and delete this message immediately.
  </div>`;

const wrap = (inner: string) =>
  `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">${inner}</div>`;

const joinButton = (url: string, label = "Join the conciliation call") =>
  `<p style="margin: 22px 0;"><a href="${esc(url)}" style="background: #DC2626; color: #ffffff; padding: 12px 22px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">${label}</a><br /><span style="font-size: 13px; color: #6b7280;">or open ${esc(url)}</span></p>`;

export interface CallDetails {
  caseRef: string;
  noticeRef: string;
  clientName: string;
  accusedName: string;
  amount: number;
  dateText: string;
  timeText: string;
  contactEmail: string;
  contactPhone?: string;
}

const amountText = (n: number) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;

export function accusedNoticeEmail(d: CallDetails, joinLink: string) {
  return {
    subject: `Conciliation Notice – Invitation to Video Conciliation Meeting on ${d.dateText} (Ref: ${d.noticeRef})`,
    html: wrap(`
  <p>Madam/Sir,</p>
  <p>Under instructions from and on behalf of our client, <strong>${esc(d.clientName)}</strong>, please find attached a Conciliation Notice addressed to <strong>${esc(d.accusedName)}</strong> regarding an amount of <strong>${amountText(d.amount)}</strong> which remains due / disputed.</p>
  <p>Before initiating appropriate legal proceedings, we invite you to attend a Video Conference Conciliation Meeting facilitated by AMA Legal Solutions on <strong>${esc(d.dateText)}</strong>, from <strong>${esc(d.timeText)} (IST)</strong>, on Google Meet. During the meeting you may express your concerns, present your position and discuss an amicable settlement.</p>
  ${joinButton(joinLink, "Join the conciliation meeting")}
  <p>If you face any difficulty in attending, please contact our office at ${esc([d.contactPhone, d.contactEmail].filter(Boolean).join(" / "))}, or reply to this email, to confirm your willingness to participate and your availability.</p>
  <p>Please note that if you fail to respond to the Conciliation Notice or fail to participate within <strong>Seven (7) working days</strong> from its receipt, we shall have instructions from our client to initiate appropriate Civil and Criminal legal proceedings against you, entirely at your risk, cost and consequences.</p>
  ${AMA_SIGNATURE}`),
  };
}

export function clientBookedEmail(d: CallDetails, joinLink: string) {
  return {
    subject: `Your conciliation call is on ${d.dateText} (Case ${d.caseRef})`,
    html: wrap(`
  <p>Dear ${esc(d.clientName)},</p>
  <p>AMA Legal Solutions has sent the Conciliation Notice to <strong>${esc(d.accusedName)}</strong> by email and WhatsApp (copy attached). The video call is fixed:</p>
  <p style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px 16px;">
    <strong>${esc(d.dateText)}</strong><br />${esc(d.timeText)} (IST), on Google Meet<br />Facilitated by AMA Legal Solutions
  </p>
  ${joinButton(joinLink)}
  <p><strong>Before the call:</strong> keep your invoices, agreement, payment reminders and any messages with ${esc(d.accusedName)} ready. Our team leads the discussion on your behalf; you only need to confirm facts and say what settlement you would accept.</p>
  <p>The link opens the call 15 minutes before it starts. You will also get a Google Calendar invite from our conciliation account. If the other party agrees to pay, the terms are noted on the call. Your third notice and the police complaint stay on schedule unless you stop the case from your dashboard.</p>
  <p>Legal Recovery</p>`),
  };
}

export function advocatesBriefEmail(d: CallDetails, joinLink: string, meetUrl: string | null, contacts: { client: string; accused: string }) {
  return {
    subject: `Conciliation call ${d.dateText}, ${d.timeText}: ${d.clientName} v. ${d.accusedName} (${d.caseRef})`,
    html: wrap(`
  <p>Dear Team,</p>
  <p>A conciliation call is scheduled on <strong>${esc(d.dateText)}, ${esc(d.timeText)} (IST)</strong>.</p>
  <table cellpadding="6" style="border-collapse: collapse; font-size: 14px;">
    <tr><td style="color:#6b7280">Case</td><td><strong>${esc(d.caseRef)}</strong></td></tr>
    <tr><td style="color:#6b7280">Client</td><td>${esc(d.clientName)} ${esc(contacts.client)}</td></tr>
    <tr><td style="color:#6b7280">Accused</td><td>${esc(d.accusedName)} ${esc(contacts.accused)}</td></tr>
    <tr><td style="color:#6b7280">Amount</td><td>${amountText(d.amount)}</td></tr>
  </table>
  ${joinButton(joinLink)}
  ${meetUrl ? `<p style="font-size: 13px; color: #6b7280;">Google Meet: ${esc(meetUrl)}</p>` : ""}
  <p>The conciliation notice sent to the accused is attached. The host of the call must be signed in to the conciliation Gmail to let people in.</p>`),
  };
}

export function reminderEmail(name: string, d: CallDetails, joinLink: string) {
  return {
    subject: `Reminder: conciliation call today at ${d.timeText.split(" – ")[0]} (Ref: ${d.noticeRef})`,
    html: wrap(`
  <p>Dear ${esc(name)},</p>
  <p>This is a reminder that the conciliation call between <strong>${esc(d.clientName)}</strong> and <strong>${esc(d.accusedName)}</strong> is today, <strong>${esc(d.dateText)}</strong>, from <strong>${esc(d.timeText)} (IST)</strong>, on Google Meet, facilitated by AMA Legal Solutions.</p>
  ${joinButton(joinLink)}
  ${AMA_SIGNATURE}`),
  };
}

/** Emails the team about a conciliation that needs a person. */
export async function alertConciliationTeam(subject: string, html: string): Promise<void> {
  const to = process.env.DISPATCH_ALERT_EMAIL || process.env.ADMIN_EMAIL;
  console.error(`[Conciliation] ALERT: ${subject}`);
  if (!to) return;
  await sendLegalRecoveryEmail(to, subject, `<div style="font-family: Arial, sans-serif; font-size: 14px;">${html}</div>`).catch(() => false);
}
