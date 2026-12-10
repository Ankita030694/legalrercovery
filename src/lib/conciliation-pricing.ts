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

/** The service as it is described to users, at checkout, on the dashboard and on /conciliation. */
export const CONCILIATION_SERVICE_NAME = "Video Call Conciliation";

export const CONCILIATION_SUMMARY =
  "Our team facilitates video call discussions with the concerned party to help resolve payment disputes and recover outstanding amounts through amicable conciliation.";

export const CONCILIATION_POINTS = [
  "Scheduled video calls with the opposite party on your behalf.",
  "Professional representation of your payment or recovery concerns.",
  "Facilitation of discussions to resolve disputed amounts.",
  "Negotiation to reach mutually agreeable payment or settlement terms.",
];
