// Helpers for sending a pasted spreadsheet to ChatGPT in batches and reading its reply safely.

/** Rows per ChatGPT call. One loan case takes ~240 output tokens, so 25 rows stays far below the reply limit. */
export const ROWS_PER_BATCH = 25;

const HEADER_WORDS = /\b(name|loan|mobile|phone|email|address|amount|date|pincode|state|city|pan)\b/i;

function cells(line: string): string[] {
  return line.split("\t").map((cell) => cell.trim());
}

/** A header line names columns and carries no long numbers (phone, loan ID, amount). */
function isHeaderLine(line: string): boolean {
  return line.includes("\t") && HEADER_WORDS.test(line) && !/\d{5,}/.test(line);
}

/**
 * Splits a tab-separated paste into batches of whole borrowers, repeating the header line (if any) in each.
 * A row whose name column (second cell) is blank continues the borrower above it, so it is never split off.
 * Text that is not tabular (an email, free text) is returned as one batch.
 */
export function splitPasteIntoBatches(text: string, rowsPerBatch = ROWS_PER_BATCH): string[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  const tabular = lines.filter((line) => line.includes("\t")).length >= Math.max(2, lines.length * 0.8);
  if (!tabular || lines.length <= rowsPerBatch) return [text];

  const header = isHeaderLine(lines[0]) ? lines[0] : null;
  const rows = header ? lines.slice(1) : lines;

  const batches: string[][] = [];
  let current: string[] = [];
  for (const row of rows) {
    const startsNewBorrower = (cells(row)[1] ?? "") !== "";
    if (current.length >= rowsPerBatch && startsNewBorrower) {
      batches.push(current);
      current = [];
    }
    current.push(row);
  }
  if (current.length) batches.push(current);

  return batches.map((batch) => (header ? [header, ...batch] : batch).join("\n"));
}

/** A line such as "cc emails: a@b.com, c@d.com", "CC - a@b.com" or "CC Emails<tab>a@b.com". */
const CC_LINE = /^\s*cc(?:\s*e-?mails?)?(?:\s*(?:ids?|address(?:es)?))?\s*[:\-–=\t]\s*(.+)$/i;
const EMAIL_IN_TEXT = /[^\s@,;:<>()"'\[\]]+@[^\s@,;:<>()"'\[\]]+\.[^\s@,;:<>()"'\[\]]+/g;

/**
 * Takes the CC lines out of a paste so they can be applied to every case in code.
 * A large paste is parsed in several batches, so a CC line left in the text only
 * reaches the batch it falls in (and ChatGPT may copy the address wrongly).
 * A line counts only if it holds at least one email address; anything else stays in the text.
 */
export function takeCcLines(text: string): { text: string; ccEmails: string[] } {
  const ccEmails: string[] = [];
  const kept: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(CC_LINE);
    const found = match ? match[1].match(EMAIL_IN_TEXT) || [] : [];
    if (found.length === 0) {
      kept.push(line);
      continue;
    }
    for (const email of found) {
      if (!ccEmails.some((e) => e.toLowerCase() === email.toLowerCase())) ccEmails.push(email);
    }
  }
  return { text: kept.join("\n"), ccEmails };
}

/** Reads the cases array from ChatGPT's JSON reply, whatever key it was put under. */
export function readCasesFromReply(json: unknown): any[] | null {
  if (!json || typeof json !== "object") return null;
  const record = json as Record<string, unknown>;
  if (Array.isArray(record.cases)) return record.cases;
  const firstArray = Object.values(record).find(Array.isArray);
  return firstArray ? (firstArray as any[]) : null;
}

/** Runs tasks with at most `limit` in flight, keeping results in order. */
export async function runWithLimit<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const index = next++;
      results[index] = await tasks[index]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}
