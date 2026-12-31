/**
 * The Legal Recovery Android app. It is on Google Play only: there is no App Store link to show
 * yet, so nothing on the site should mention an iPhone app.
 */
export const PLAY_STORE_APP_ID = "com.legalrecovery.app";

export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PLAY_STORE_APP_ID}`;

/** Where on the site a Google Play badge sits. */
export type AppLinkPlace =
  | "home_hero"
  | "home_section"
  | "guide_page"
  | "about_page"
  | "footer"
  | "mobile_menu";

/**
 * Google Play link that carries the badge's place as the install referrer, so Play Console's
 * acquisition report shows which badge brought the install.
 */
export function playStoreUrl(place: AppLinkPlace): string {
  const referrer = `utm_source=website&utm_medium=badge&utm_campaign=${place}`;
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}
