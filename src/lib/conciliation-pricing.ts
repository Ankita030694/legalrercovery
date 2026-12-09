/**
 * Conciliation add-on pricing. Kept apart from ./conciliation so pages in the browser can import it.
 */

export const CONCILIATION_FEE_PER_PARTY = 699;

export function calculateConciliationFee(oppositionCount: number, optedIn: boolean): number {
  return optedIn ? Math.max(1, Number(oppositionCount) || 1) * CONCILIATION_FEE_PER_PARTY : 0;
}

/** Returns the user's Yes/No answer, or null when the request didn't include one. */
export function parseConciliationChoice(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}
