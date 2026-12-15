/**
 * Step 1 of the sign-up form (name, phone, what to recover) is saved to `contact_submissions`
 * under this source when the visitor presses "Continue". See /api/users/step1-lead.
 */
export const STEP1_LEAD_SOURCE = "signup-step1";

/** How far a step 1 lead got afterwards, worked out when the team's list is loaded. */
export type Step1LeadProgress = "step1_only" | "otp_step" | "payment_step" | "paid";
