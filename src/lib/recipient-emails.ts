const EMAIL_PATTERN = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;

/**
 * The usable addresses in one or more case email fields. Fields can hold several
 * addresses separated by commas or semicolons; placeholders such as "not found",
 * "NA" or "-" from bulk uploads are dropped, as are duplicates.
 */
export function validEmails(...fields: unknown[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const field of fields) {
    if (typeof field !== "string") continue;
    for (const part of field.split(/[,;]/)) {
      const address = part.trim();
      const key = address.toLowerCase();
      if (EMAIL_PATTERN.test(address) && !seen.has(key)) {
        seen.add(key);
        result.push(address);
      }
    }
  }
  return result;
}

export const NO_EMAIL_ON_FILE = "No valid email address on file";
