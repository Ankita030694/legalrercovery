// Builds src/data/related-guides-own-pages.json: the routes whose page renders its own
// <RelatedRecoveryGuides />. The root layout also renders one for every route, so on these
// routes the layout's copy steps aside (otherwise the block shows twice in a row).
//
// Runs automatically before `npm run build` (see "prebuild" in package.json).
// Run by hand after adding pages: node scripts/build-related-guides-index.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = path.join(ROOT, "src/app");
const OUT = path.join(ROOT, "src/data/related-guides-own-pages.json");
const LAYOUT = path.join(APP_DIR, "layout.tsx");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function routeOf(file) {
  const segments = path
    .relative(APP_DIR, path.dirname(file))
    .split(path.sep)
    .filter((s) => s && !/^\(.*\)$/.test(s)); // route groups don't appear in the URL
  if (segments.some((s) => s.startsWith("_") || s.startsWith("@"))) return null; // private / parallel
  return "/" + segments.join("/");
}

const routes = new Set();
for (const file of walk(APP_DIR)) {
  if (file === LAYOUT) continue;
  if (!fs.readFileSync(file, "utf8").includes("<RelatedRecoveryGuides")) continue;
  const route = routeOf(file);
  if (route) routes.add(route === "/" ? "/" : route.replace(/\/+$/, ""));
}

const sorted = [...routes].sort();
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`related-guides-own-pages.json: ${sorted.length} routes`);
