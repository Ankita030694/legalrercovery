/**
 * The Mediation / Conciliation Notice sent to the accused the day after notice 2.
 * Follows the advocates' own notice format (advocate header, "WITHOUT PREJUDICE", six numbered heads),
 * with the case's figures, the earlier notices, and the call's date, time and join link filled in.
 */

import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";

export interface ConciliationNoticeParams {
  noticeDate: Date;
  noticeRef: string;
  issuingAdvocate: string;
  advocateAddress: string;
  conciliatorNames: string[];
  accusedName: string;
  accusedPhone?: string;
  accusedAddress?: string;
  clientName: string;
  amount: number;
  invoiceNo?: string;
  dueDate?: string;
  notice1Date?: string;
  notice2Date?: string;
  callDateText: string; // "Tuesday, 15 December 2026"
  callTimeText: string; // "11:00 am – 12:00 pm"
  joinUrl: string;
}

type Run = { text: string; bold?: boolean };

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const HEADER_X = 60;
const BODY_X = 84;
const BODY_RIGHT = PAGE_W - 84;
const SIZE = 10;
const LINE = 13.6;

/** Standard PDF fonts only cover Latin-1, so other characters are mapped or dropped. */
function safe(text: string): string {
  return String(text ?? "")
    .replace(/₹/g, "INR ")
    .replace(/[‐‑‒–—]/g, "-")
    .replace(/[‘’‛]/g, "'")
    .replace(/[“”‟]/g, '"')
    .replace(/…/g, "...")
    .replace(/•/g, "-")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, "");
}

/** dd-mm-yyyy in India time, whatever the server's time zone. */
function formatDdMmYyyy(d: Date): string {
  const [y, m, day] = new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10).split("-");
  return `${day}-${m}-${y}`;
}

function formatDateText(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  return isNaN(d.getTime()) ? value : formatDdMmYyyy(d);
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
  return (n === 0 ? "Zero" : convert(n)) + " Only";
}

class Writer {
  page!: PDFPage;
  y = 0;

  constructor(
    private doc: PDFDocument,
    private regular: PDFFont,
    private bold: PDFFont,
    private header: { advocate: string; date: string; ref: string; address: string }
  ) {
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    let y = PAGE_H - 52;
    this.page.drawText(safe(this.header.advocate), { x: HEADER_X, y, size: 11.5, font: this.bold });
    y -= 13;
    this.page.drawText(`Date: ${this.header.date}`, { x: HEADER_X, y, size: 8.5, font: this.regular });
    const ref = `Ref: ${safe(this.header.ref)}`;
    this.page.drawText(ref, { x: PAGE_W - HEADER_X - this.regular.widthOfTextAtSize(ref, 8.5), y, size: 8.5, font: this.regular });
    y -= 12;
    this.page.drawText(safe(this.header.address), { x: HEADER_X, y, size: 8.5, font: this.bold });
    y -= 9;
    this.page.drawLine({ start: { x: HEADER_X, y }, end: { x: PAGE_W - HEADER_X, y }, thickness: 0.8, color: rgb(0, 0, 0) });
    this.y = y - 26;
  }

  ensure(height: number) {
    if (this.y - height < 64) this.newPage();
  }

  gap(h: number) {
    this.y -= h;
  }

  centered(text: string, opts: { bold?: boolean; size?: number; underline?: boolean } = {}) {
    const font = opts.bold ? this.bold : this.regular;
    const size = opts.size || SIZE;
    const t = safe(text);
    const w = font.widthOfTextAtSize(t, size);
    this.ensure(LINE);
    const x = (PAGE_W - w) / 2;
    this.page.drawText(t, { x, y: this.y, size, font });
    if (opts.underline) {
      this.page.drawLine({ start: { x, y: this.y - 1.5 }, end: { x: x + w, y: this.y - 1.5 }, thickness: 0.6, color: rgb(0, 0, 0) });
    }
    this.y -= LINE;
  }

  /** A justified paragraph of mixed regular and bold runs. */
  paragraph(runs: Run[], opts: { x?: number; right?: number; justify?: boolean; after?: number; bullet?: boolean } = {}) {
    const left = opts.x ?? BODY_X;
    const right = opts.right ?? BODY_RIGHT;
    const textX = opts.bullet ? left + 12 : left;
    const maxW = right - textX;
    const words: { text: string; font: PDFFont }[] = [];
    for (const run of runs) {
      const font = run.bold ? this.bold : this.regular;
      for (const part of safe(run.text).split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) words.push({ text: " ", font: this.regular });
        else words.push({ text: part, font });
      }
    }
    // Merge into tokens: a word plus whether a space comes before it
    const tokens: { text: string; font: PDFFont; spaceBefore: boolean }[] = [];
    let pendingSpace = false;
    for (const w of words) {
      if (w.text === " ") {
        pendingSpace = tokens.length > 0;
        continue;
      }
      tokens.push({ ...w, spaceBefore: pendingSpace });
      pendingSpace = false;
    }

    const spaceW = this.regular.widthOfTextAtSize(" ", SIZE);
    const lines: (typeof tokens)[] = [];
    let line: typeof tokens = [];
    let lineW = 0;
    for (const tok of tokens) {
      const w = tok.font.widthOfTextAtSize(tok.text, SIZE);
      const add = (line.length && tok.spaceBefore ? spaceW : 0) + w;
      if (line.length && lineW + add > maxW) {
        lines.push(line);
        line = [{ ...tok, spaceBefore: false }];
        lineW = w;
      } else {
        line.push(line.length ? tok : { ...tok, spaceBefore: false });
        lineW += add;
      }
    }
    if (line.length) lines.push(line);

    lines.forEach((ln, i) => {
      this.ensure(LINE);
      if (opts.bullet && i === 0) {
        this.page.drawCircle({ x: left + 3, y: this.y + 3, size: 1.6, color: rgb(0, 0, 0) });
      }
      const natural = ln.reduce((sum, t, j) => sum + (j && t.spaceBefore ? spaceW : 0) + t.font.widthOfTextAtSize(t.text, SIZE), 0);
      const gaps = ln.filter((t, j) => j && t.spaceBefore).length;
      const isLast = i === lines.length - 1;
      const extra = opts.justify !== false && !isLast && gaps > 0 ? (maxW - natural) / gaps : 0;
      let x = textX;
      ln.forEach((t, j) => {
        if (j && t.spaceBefore) x += spaceW + extra;
        this.page.drawText(t.text, { x, y: this.y, size: SIZE, font: t.font });
        x += t.font.widthOfTextAtSize(t.text, SIZE);
      });
      this.y -= LINE;
    });
    this.y -= opts.after ?? 6;
  }

  heading(text: string) {
    this.ensure(LINE * 3);
    this.paragraph([{ text, bold: true }], { justify: false, after: 4 });
  }
}

export async function generateConciliationNoticePDF(p: ConciliationNoticeParams): Promise<Buffer> {
  const doc = await PDFDocument.create();
  doc.setTitle(`Mediation / Conciliation Notice - ${safe(p.accusedName)}`);
  doc.setAuthor(safe(p.issuingAdvocate));
  const regular = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold);

  const w = new Writer(doc, regular, bold, {
    advocate: p.issuingAdvocate,
    date: formatDdMmYyyy(p.noticeDate),
    ref: p.noticeRef,
    address: p.advocateAddress,
  });

  w.centered("MEDIATION / CONCILIATION NOTICE", { bold: true, size: 10.5 });
  w.centered("WITHOUT PREJUDICE", { bold: true, size: 8.5, underline: true });
  w.gap(10);

  w.paragraph([{ text: "To,", bold: true }], { justify: false, after: 2 });
  w.paragraph([{ text: p.accusedName.toUpperCase() }], { justify: false, after: 2 });
  if (p.accusedPhone) w.paragraph([{ text: p.accusedPhone }], { justify: false, after: 2 });
  if (p.accusedAddress) w.paragraph([{ text: p.accusedAddress }], { justify: false, after: 2 });
  w.gap(6);

  w.paragraph(
    [{ text: "Subject: Notice for Mediation/Conciliation under Section 62 of the Arbitration and Conciliation Act, 1996 for Breach of Contract, Wilful Default, and Non-Payment of Dues", bold: true }],
    { justify: false, after: 8 }
  );

  w.paragraph([{ text: "Dear Sir/Madam," }], { justify: false, after: 6 });

  const invoiceText = p.invoiceNo ? ` under Invoice/Reference No. ${p.invoiceNo}` : "";
  w.paragraph([
    { text: "This notice is issued on behalf of " },
    { text: p.clientName, bold: true },
    { text: ` ("Our Client"), in relation to the outstanding dues payable by you to Our Client${invoiceText}.` },
  ]);

  const amountRuns: Run[] = [
    { text: `INR ${formatIndian(p.amount)}/- (Rupees ${amountInWords(p.amount)})`, bold: true },
  ];
  const earlierNotices =
    p.notice1Date && p.notice2Date
      ? [{ text: " and the legal notices dated " }, { text: p.notice1Date, bold: true }, { text: " and " }, { text: p.notice2Date, bold: true }]
      : [];
  const dueText = p.dueDate ? ` on or before ${formatDateText(p.dueDate)}` : "";

  w.heading("1. Breach of Contract");
  w.paragraph([
    { text: `As per the terms agreed between you and Our Client, you were obligated to pay the amount due to Our Client${dueText}. However, despite repeated reminders` },
    ...earlierNotices,
    { text: ", you have failed to clear the outstanding dues. As on date, a sum of " },
    ...amountRuns,
    { text: " remains outstanding and overdue. Your actions constitute a clear breach of contractual obligations." },
  ]);

  w.heading("2. Wilful Default");
  w.paragraph([
    { text: "Your continued failure to make payment is not attributable to any unforeseen circumstances but reflects a deliberate and wilful default. Multiple opportunities have been extended to you to regularise the payment; however, you have failed to comply with your obligations." },
  ]);

  w.heading("3. Malafide Intent");
  w.paragraph([
    { text: "Your conduct indicates malafide intent to avail the goods, services or funds of Our Client without fulfilling the corresponding financial commitments, thereby causing wrongful loss to Our Client. This has also adversely impacted the trust between the parties." },
  ]);

  w.heading("4. Invocation of Mediation / Conciliation");
  w.paragraph([
    { text: "Without prejudice to its rights and remedies available under law, Our Client is willing to resolve the matter amicably and hereby invites you to participate in mediation/conciliation proceedings in accordance with Section 62 of the Arbitration and Conciliation Act, 1996." },
  ]);
  w.paragraph([
    { text: "The mediation session shall be held online through Google Meet on " },
    { text: p.callDateText, bold: true },
    { text: ", from " },
    { text: `${p.callTimeText} (IST)`, bold: true },
    { text: ", in the presence of " },
    ...p.conciliatorNames.flatMap((name, i) => [
      ...(i === 0 ? [] : [{ text: i === p.conciliatorNames.length - 1 ? " and " : ", " }]),
      { text: name, bold: true },
    ]),
    { text: "." },
  ]);
  w.paragraph([{ text: "You are hereby called upon to:" }], { justify: false, after: 4 });
  w.paragraph(
    [
      { text: "Confirm your willingness to participate in mediation within " },
      { text: "7 (seven) days", bold: true },
      { text: " from receipt of this Notice by replying to this communication." },
    ],
    { bullet: true, x: BODY_X + 12, after: 4 }
  );
  w.paragraph(
    [
      { text: "Join the mediation session at the above date and time through the secure online meeting link " },
      { text: p.joinUrl, bold: true },
      { text: ", which has also been shared with you by email and WhatsApp." },
    ],
    { bullet: true, x: BODY_X + 12, after: 8 }
  );

  w.heading("5. Failure to Respond");
  w.paragraph([
    { text: "In the event no response is received within the stipulated period, or you fail to attend the mediation session, it shall be deemed that you have refused to participate in mediation, and the proceedings shall be treated as " },
    { text: "ex parte", bold: true },
    { text: ". In such circumstances, " },
    { text: p.clientName, bold: true },
    { text: " shall be at full liberty to initiate appropriate civil and criminal proceedings against you, under applicable laws including the " },
    { text: "Bharatiya Nyaya Sanhita, 2023", bold: true },
    { text: ", at your sole risk as to costs and consequences." },
  ]);

  w.heading("6. Reservation of Rights");
  w.paragraph([
    { text: "Our Client expressly reserves all its rights to initiate legal proceedings for recovery of dues, damages, and any other reliefs available under law." },
  ]);
  w.paragraph([
    { text: "We trust that you will treat this matter with seriousness and respond promptly to avoid further legal consequences." },
  ], { after: 16 });

  w.paragraph([{ text: "Yours faithfully," }], { justify: false, after: 18 });
  w.paragraph([{ text: "Authorized Representative" }], { justify: false, after: 2 });
  for (const name of p.conciliatorNames) w.paragraph([{ text: name, bold: true }], { justify: false, after: 1 });

  // Closing rule under the last line, as in the advocates' format
  w.ensure(12);
  w.page.drawLine({ start: { x: HEADER_X, y: w.y - 4 }, end: { x: PAGE_W - HEADER_X, y: w.y - 4 }, thickness: 0.8, color: rgb(0, 0, 0) });

  return Buffer.from(await doc.save());
}
