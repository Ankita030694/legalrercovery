// Wording and calculations shared by the three loan-recovery notices sent to the borrower.
// The police complaint does not use any of this.

export const PENALTY_SUFFIX = '+ (Penalties as applicable)'

// Used where the notice lists what will be recovered: "The entire Repayment Amount + (...)".
export const ENTIRE_AMOUNT_PENALTY_SUFFIX = '+ (Penalty charges as applicable)'

/** The waiver window has to match the payment deadline the same notice gives. */
export function extensionAndWaiverParagraph(waiverDays: number): string {
  return `Despite the extension granted by the Company, you have failed to clear the outstanding dues. Further, you have remained unresponsive to repeated attempts by the Client's team to contact you since the due date, indicating a lack of bona fide intention to repay the outstanding loan amount. However, the applicable penalties shall be waived upon your cooperation and payment of the overdue amount within ${waiverDays} days from receipt of this notice.`
}

// Second and third notices give seven days to pay.
export const EXTENSION_AND_WAIVER_PARAGRAPH = extensionAndWaiverParagraph(7)

/** Reads a calendar date from "YYYY-MM-DD", "DD-MM-YYYY", "DD/MM/YYYY" or a full ISO timestamp. */
export function parseCalendarDate(value: unknown): Date | null {
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value
  if (typeof value !== 'string') return null
  const text = value.trim()
  if (!text) return null

  const yearFirst = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (yearFirst) return buildDate(Number(yearFirst[1]), Number(yearFirst[2]), Number(yearFirst[3]))

  const dayFirst = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/)
  if (dayFirst) return buildDate(Number(dayFirst[3]), Number(dayFirst[2]), Number(dayFirst[1]))

  const parsed = new Date(text)
  return isNaN(parsed.getTime()) ? null : parsed
}

function buildDate(year: number, month: number, day: number): Date | null {
  const date = new Date(year, month - 1, day)
  const isRealDate = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  return isRealDate ? date : null
}

/**
 * Whole calendar days between the repayment date and the date of the notice.
 * Returns null when the repayment date is missing or unreadable, or has not passed yet.
 */
export function calculateOverdueDays(repaymentDate: unknown, noticeDate: unknown = new Date()): number | null {
  const due = parseCalendarDate(repaymentDate)
  const asOf = parseCalendarDate(noticeDate)
  if (!due || !asOf) return null
  const dayNumber = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000
  const days = Math.round(dayNumber(asOf) - dayNumber(due))
  return days > 0 ? days : null
}

export function formatOverdueDays(overdueDays?: number | null): string {
  if (typeof overdueDays !== 'number' || overdueDays <= 0) return ''
  return `${overdueDays} ${overdueDays === 1 ? 'day' : 'days'}`
}

/** The paragraph stating what was to be repaid, by when, and how long it has been overdue. */
export function repaymentParticularsParagraph(args: {
  amountWithPenalty: string
  repaymentDate?: string
  overdueDays?: number | null
  noticeDate: string
}): string {
  const { amountWithPenalty, repaymentDate, overdueDays, noticeDate } = args
  const overdue = formatOverdueDays(overdueDays)
  const dueBy = repaymentDate ? ` on or before <strong>${repaymentDate}</strong> ("Repayment Date")` : ''
  const status = overdue
    ? `The Repayment Amount has remained unpaid and, as on <strong>${noticeDate}</strong>, your loan account is overdue by <strong>${overdue}</strong>, calculated from the Repayment Date.`
    : 'The Repayment Amount has remained unpaid.'
  return `<p>In terms of the Loan Documents, you were liable to repay a sum of <strong>${amountWithPenalty}</strong> ("Repayment Amount")${dueBy}. ${status}</p>`
}
