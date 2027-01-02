/**
 * Microsoft Clarity helpers. The tag itself is loaded by <MicrosoftClarity /> in the root layout.
 * Calls made before the tag loads are queued; they do nothing on the server, when Clarity is
 * blocked, or on the pages <MicrosoftClarity /> skips.
 *
 * Sign-up funnel events, in order (use them as steps of a Clarity funnel):
 *   signup_form_opened      the sign-up popup opened
 *   signup_details_saved    quick form only: step 1 (name, phone, recovery type) continued
 *   signup_otp_sent         details submitted and the OTP was sent
 *   signup_otp_verified     OTP accepted (tag signup_user = new | existing)
 *   signup_payment_redirect sent to PayU
 *   payment_success         back on /payment-success with a verified payment
 * Step 2 of the form (email, state, add-ons), to see where visitors stop before the OTP:
 *   signup_speedpost_added / signup_speedpost_removed   Speed Post add-on ticked / unticked
 *   signup_parties_opened / signup_parties_changed      party-count link opened / count changed
 *   signup_pay_tap          step 2's button ("Get OTP", earlier "Verify Email & Pay") was tapped
 *   signup_pay_blocked      that tap was stopped by a missing or invalid field
 *                           (tag signup_blocked_field = email | state | other)
 *   signup_otp_send_failed  the tap went through but the OTP request failed
 *   signup_step2_back       "Back" to step 1
 * Resume page (/resume/<token>, the link in the follow-up messages):
 *   resume_page_opened      the saved details loaded and the page is ready to pay
 *   resume_pay_tap          a pay button was tapped (tag resume_pay_button = top | bottom)
 *   resume_pay_blocked      that tap was stopped because the Speed Post question has no answer
 * Other: whatsapp_button_click (floating "Chat on WhatsApp" button),
 *        play_store_click (any "Get it on Google Play" badge).
 */

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

/**
 * Returns window.clarity, creating Clarity's own queue stub if the tag has not run yet
 * (e.g. an event fired on hydration), so the call is replayed once Clarity loads.
 */
function getClarity(): ClarityFn | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { clarity?: ClarityFn };
  if (!w.clarity) {
    const stub: ClarityFn = function (...args: unknown[]) {
      (stub.q = stub.q || []).push(args);
    };
    w.clarity = stub;
  }
  return w.clarity;
}

/** Records a custom event on the current Clarity session. */
export function trackClarityEvent(name: string): void {
  try {
    getClarity()?.("event", name);
  } catch {
    // ignore
  }
}

/** Adds a filterable tag to the current Clarity session. */
export function setClarityTag(key: string, value: string): void {
  try {
    getClarity()?.("set", key, value);
  } catch {
    // ignore
  }
}

/**
 * Links the session to a sign-up lead so its recording can be found from the lead's id.
 * Only the internal pending-lead id is sent, never a name, phone number or email.
 */
export function tagClarityLead(leadId: string): void {
  if (!leadId) return;
  try {
    const clarity = getClarity();
    clarity?.("identify", leadId);
    clarity?.("set", "lead_id", leadId);
  } catch {
    // ignore
  }
}
