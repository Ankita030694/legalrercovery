/**
 * The Conciliation Notice sent to the other party the day after notice 2. It goes out on the
 * AMA Legal Solutions letterhead, like notices 1 to 3, and invites the other party to the video
 * conciliation meeting. The wording is the firm's own; change it only when the firm sends new wording.
 */

import { createLetterheadNotice } from "./pdf-generator";

export interface ConciliationNoticeParams {
  noticeDate: Date;
  noticeRef: string;
  accusedName: string;
  accusedPhone?: string;
  accusedEmail?: string;
  accusedAddress?: string;
  clientName: string;
  amount: number;
  callDateKey: string; // "2026-12-15", the call's date in India
  callTimeText: string; // "11:00 am – 12:00 pm"
  platform: string;
  joinUrl: string;
  contactPhone?: string;
  contactEmail: string;
}

/**
 * The letterhead fonts only cover Latin-1, so other characters are mapped or dropped.
 * "**" is the writer's bold marker, so it is removed from names and addresses.
 */
function safe(text: unknown): string {
  return String(text ?? "")
    .replace(/₹/g, "Rs. ")
    .replace(/[‐‑‒–—]/g, "-")
    .replace(/[‘’‛]/g, "'")
    .replace(/[“”‟]/g, '"')
    .replace(/…/g, "...")
    .replace(/•/g, "-")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Bold text followed by a space. The space sits inside the bold markers because the letterhead writer
 * turns a space right after a closing marker into a second gap on justified lines.
 */
const boldThen = (text: string) => `**${text} **`;

/** dd-mm-yyyy in India time, whatever the server's time zone. Matches the date on notices 1 to 3. */
function letterheadDate(d: Date): string {
  const [y, m, day] = new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10).split("-");
  return `${day}-${m}-${y}`;
}

/** "2026-12-15" becomes "15/12/2026 (Tuesday)". */
function meetingDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-");
  const date = new Date(`${dateKey}T00:00:00Z`);
  if (!y || !m || !d || isNaN(date.getTime())) return dateKey;
  const weekday = date.toLocaleDateString("en-IN", { weekday: "long", timeZone: "UTC" });
  return `${d}/${m}/${y} (${weekday})`;
}

function formatIndian(amount: number): string {
  return Math.round(Number(amount) || 0).toLocaleString("en-IN");
}

function amountInWords(amount: number): string {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
    "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const convert = (n: number): string => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + convert(n % 100) : "");
    if (n < 100000) return convert(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + convert(n % 1000) : "");
    if (n < 10000000) return convert(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + convert(n % 100000) : "");
    return convert(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + convert(n % 10000000) : "");
  };
  const n = Math.round(Number(amount) || 0);
  return n === 0 ? "Zero" : convert(n);
}

export async function generateConciliationNoticePDF(p: ConciliationNoticeParams): Promise<Buffer> {
  const { pdfDoc, writer } = await createLetterheadNotice(safe(p.noticeRef), letterheadDate(p.noticeDate));
  const accused = safe(p.accusedName);
  const client = safe(p.clientName);
  pdfDoc.setTitle(`Conciliation Notice - ${accused}`);
  pdfDoc.setAuthor("AMA Legal Solutions");

  writer.writeTitle("CONCILIATION NOTICE");
  writer.writeDispatchMode("NOTICE INVITING PARTICIPATION IN CONCILIATION PROCEEDINGS");

  writer.writeParagraph("To,", 10.5, true);
  writer.writeParagraph(accused, 10.5, true);
  if (p.accusedPhone) writer.writeParagraph(`Mobile: ${safe(p.accusedPhone)}`, 10.5, true);
  if (p.accusedEmail) writer.writeParagraph(`Email: ${safe(p.accusedEmail)}`, 10.5, true);
  writer.writeParagraph(safe(p.accusedAddress) || "Address on file", 10.5, true);

  writer.currentY -= 10;

  writer.writeParagraph("Subject: Notice for Participation in Video Conciliation Proceedings", 11, true);

  writer.writeParagraph("Madam/Sir,", 10.5);

  writer.writeParagraph(
    `Under instructions from and on behalf of our client **${client}**, we hereby address you as under:`,
    10.5
  );

  writer.writeBulletPoint(
    "1.",
    "Our Client has approached us in relation to a matter involving you, concerning certain amounts claimed to be due and payable, which require your attention and resolution."
  );

  writer.writeBulletPoint(
    "2.",
    "Our Client further states that certain amounts are due and payable by you, which have remained unpaid / unresolved despite repeated requests, reminders and communications. " +
      "You are requested to take note that the outstanding amount claimed by our Client has neither been duly paid nor has any mutually acceptable proposal or arrangement been arrived at between the parties for resolution of the matter. " +
      `As per the information and records made available to us, an amount of ${boldThen(`Rs. ${formatIndian(p.amount)}/- (Rupees ${amountInWords(p.amount)} Only)`)}remains due / disputed and requires your attention and resolution.`
  );

  writer.writeBulletPoint(
    "3.",
    "Since the matter has now been entrusted to us, we hereby invite you to participate in Conciliation Proceedings before initiating appropriate legal proceedings for recovery and resolution of the matter. " +
      "Accordingly, you are requested to attend the Video Conference Conciliation Meeting facilitated by AMA Legal Solutions through the following arrangements:"
  );

  // Title, rule and five rows: kept on one page
  writer.ensureSpace(140);
  writer.writeDetailsTable("CONCILIATION MEETING DETAILS", [
    { label: "Client Name:", value: client },
    { label: "Date:", value: meetingDate(p.callDateKey) },
    { label: "Time:", value: `${safe(p.callTimeText)} (IST)` },
    { label: "Platform:", value: safe(p.platform) },
    { label: "Meeting Link:", value: safe(p.joinUrl) },
  ]);

  writer.writeBulletPoint(
    "4.",
    "During the said Conciliation Proceedings, you may express your concerns, present your position and discuss the matter for arriving at an amicable settlement / resolution which would be mutually acceptable to both parties. " +
      "The concerned representative of our client shall also be present during the proceedings."
  );

  const contact = [p.contactPhone, p.contactEmail].map(safe).filter(Boolean).map(boldThen).join("/ ");
  writer.writeBulletPoint(
    "5.",
    `In the event you are faced with any difficulty in attending the proposed Video Conference Meeting, you may contact our office at ${contact}to confirm your willingness to participate and communicate your availability so that suitable arrangements may be made accordingly.`
  );

  writer.writeParagraph(
    `Please note that in the event you fail to respond to this Conciliation Notice or fail to participate in the proposed Conciliation Proceedings within ${boldThen("Seven (7) working days")}from the date of receipt of this Notice, ` +
      "we shall have instructions from our client to initiate appropriate Civil and Criminal legal proceedings against you before the competent Court of Law for recovery of the aforesaid amount, which shall be entirely at your risk, cost and consequences thereof.",
    10.5
  );

  writer.currentY -= 6;
  writer.writeParagraph("Yours faithfully,", 10.5);
  writer.currentY += 10;
  writer.writeSignatureBlock("Authorised Representative", "AMA Legal Solutions");

  return Buffer.from(await pdfDoc.save());
}
