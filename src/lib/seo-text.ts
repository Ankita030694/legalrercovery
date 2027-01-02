// Keeps page titles and meta descriptions inside what a search result can show.
// Google cuts a title at about 561px (19px Arial) and a description at about 985px (14px Arial);
// Screaming Frog reports anything longer, as well as titles over 60 and descriptions over 155 characters.

// Arial character widths, in thousandths of the font size
const WIDTHS: Record<string, number> = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333,
  "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, ":": 278, ";": 278, "<": 584, "=": 584,
  ">": 584, "?": 556, "@": 1015, "[": 278, "]": 278, _: 556, "|": 260, "–": 556, "—": 1000, "’": 222,
  "‘": 222, "“": 333, "”": 333, "₹": 556, "…": 1000,
  a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833,
  n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
  A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500, K: 667, L: 556, M: 833,
  N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
};

/** Approximate width of the text in Arial at the given font size, in pixels. */
export function textPixelWidth(text: string, fontSize: number): number {
  let units = 0;
  for (const char of text) units += WIDTHS[char] ?? (/\d/.test(char) ? 556 : 600);
  return (units * fontSize) / 1000;
}

const TITLE_MAX_CHARS = 60;
// Screaming Frog's limits are 561px and 985px. It measures 1-3% wider than the table above, so
// both limits here sit a little lower.
const TITLE_MAX_PX = 540;
// Screaming Frog measures titles a little narrower than the 20px Google draws them at
const TITLE_FONT_PX = 19;
const DESCRIPTION_MAX_CHARS = 155;
const DESCRIPTION_MAX_PX = 960;

export const titleFits = (title: string) =>
  title.length <= TITLE_MAX_CHARS && textPixelWidth(title, TITLE_FONT_PX) <= TITLE_MAX_PX;

export const descriptionFits = (description: string) =>
  description.length <= DESCRIPTION_MAX_CHARS && textPixelWidth(description, 14) <= DESCRIPTION_MAX_PX;

const tidyEnd = (text: string) =>
  text
    .replace(/[\s,;:|&\-–—(]+$/, "")
    .replace(/\s+(?:to|the|a|an|for|of|in|and|or|with|on|at|by|from|about|your|vs)$/i, "")
    .replace(/[\s,;:|&\-–—(]+$/, "");

/** Cuts the text back to whole words until `fits` accepts it. */
function cutToFit(text: string, fits: (candidate: string) => boolean, ending = ""): string {
  const words = text.split(/\s+/);
  while (words.length > 1) {
    words.pop();
    const candidate = tidyEnd(words.join(" ")) + ending;
    if (fits(candidate)) return candidate;
  }
  return text;
}

/**
 * A page title that fits a search result. Drops the parts that carry least meaning first:
 * the site name, then a trailing "(2026)" or "(2026 Guide)", then whatever follows the last
 * colon, dash or bar, and only then whole words from the end.
 */
export function fitTitle(raw: string): string {
  let title = raw.replace(/\s+/g, " ").trim();
  if (titleFits(title)) return title;

  const steps: ((value: string) => string)[] = [
    (value) => value.replace(/\s*[|\-–—]\s*LegalRecovery(?:\.in)?$/i, ""),
    (value) => value.replace(/\s*\((?:20\d\d)(?:\s+[A-Za-z ]+)?\)$/, ""),
    (value) => {
      const cut = Math.max(value.lastIndexOf(": "), value.lastIndexOf(" | "), value.lastIndexOf(" – "), value.lastIndexOf(" — "));
      return cut >= 30 ? value.slice(0, cut) : value;
    },
  ];
  for (const step of steps) {
    title = tidyEnd(step(title));
    if (titleFits(title)) return title;
  }
  return cutToFit(title, titleFits);
}

/** A meta description that fits a search result, ended with "..." when it had to be cut. */
export function fitDescription(raw: string): string {
  const description = raw.replace(/\s+/g, " ").trim();
  if (descriptionFits(description)) return description;
  return cutToFit(description, descriptionFits, "...");
}
