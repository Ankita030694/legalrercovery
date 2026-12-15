/**
 * Step 1 of the sign-up form (name, phone, what to recover) is saved here when the visitor presses
 * "Continue". Shown on the Conversion Funnel page (/authority/conversion-funnel) as its own panel.
 *
 * It is a separate collection on purpose: `pending_verification` and `pending_payment` feed the
 * automated WhatsApp and email follow-ups, which need an email address. Nothing automated reads this one.
 */
export const STEP1_LEADS = "signup_step1_leads";
