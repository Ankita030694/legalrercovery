/**
 * Which button opened the sign-up form, sent with the lead as attribution.signupEntry
 * (and the page it was on as attribution.signupPath), so conversions can be compared by entry point.
 *
 * Values:
 *  - "sticky_bar"   the bottom "Start now" bar
 *  - "auto_popup"   the engagement popup (opened by the site, not a click)
 *  - "navbar"       the "Recover My Money" button in the menu
 *  - "home_hero"    the home page's main button
 *  - "cta:<text>"   any other button, by its visible text (the ~340 in-page CTAs)
 *  - "inline"       a form placed directly on the page (/contact, /recover-my-money, /email-landing, StartNoticeBlock pages)
 */

const MAX_LEN = 80;
const CLICK_WINDOW_MS = 3000;

type Entry = { entry: string; path: string; at: number };

let explicit: Entry | null = null;
let lastClick: Entry | null = null;
let current: Entry | null = null;
let listening = false;

function clean(text: string): string {
  return text.replace(/\s+/g, " ").trim().slice(0, MAX_LEN);
}

function path(): string {
  return typeof window === "undefined" ? "" : window.location.pathname;
}

/** Records every button/link click (capture phase), so a form opened by it can name it. */
export function listenForSignupClicks() {
  if (listening || typeof document === "undefined") return;
  listening = true;
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.("button, a, [role='button']") as HTMLElement | null;
      if (!el) return;
      const label = el.dataset.cta || el.getAttribute("aria-label") || el.textContent || "";
      lastClick = { entry: el.dataset.cta ? el.dataset.cta : `cta:${clean(label)}`, path: path(), at: Date.now() };
    },
    true
  );
}

/** Names the entry point explicitly, for forms opened in code (bar, popup). */
export function markSignupEntry(entry: string) {
  explicit = { entry: clean(entry), path: path(), at: Date.now() };
}

/** Called when the sign-up modal opens: fixes the entry point for this form. */
export function captureSignupEntryOnOpen() {
  const now = Date.now();
  if (explicit && now - explicit.at < CLICK_WINDOW_MS) current = explicit;
  else if (lastClick && now - lastClick.at < CLICK_WINDOW_MS) current = lastClick;
  else current = { entry: "unknown", path: path(), at: now };
  explicit = null;
}

/** What to send with the lead. A form not inside the modal is "inline". */
export function getSignupEntry(inModal: boolean): { signupEntry: string; signupPath: string } {
  if (inModal && current) return { signupEntry: current.entry, signupPath: current.path };
  return { signupEntry: "inline", signupPath: path() };
}
