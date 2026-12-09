#!/usr/bin/env node
/*
 * Builds products.js (the shop) from Cara + Lila's products.csv.
 *
 *   node scripts/build-picks.mjs [path/to/products.csv] [path/to/videos.csv]
 *
 * Defaults to ../caig-app/cl/products.csv and ../caig-app/cl/videos.csv.
 *
 * A product is listed only when ALL of these are true:
 *   - status is "test" or "winner"
 *   - affiliate_link is a real https:// link
 *   - price_gbp is a number and date_checked is a date (YYYY-MM-DD)
 * Anything else is skipped and reported, so nothing unverified goes live.
 *
 * Optional extra columns the shop understands, if you add them to the CSV:
 *   category  e.g. "Kitchen", "Draughts", "Gifts under £20"
 *   series    e.g. "THE DEPOSIT · Part 3"  (which post it appeared in)
 *   series_date  YYYY-MM-DD the post went out (used for newest-first)
 * Without them, the shop uses the latest matching row in videos.csv.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const csvPath = path.resolve(process.argv[2] || path.join(root, "../caig-app/cl/products.csv"));
const videosPath = path.resolve(process.argv[3] || path.join(path.dirname(csvPath), "videos.csv"));

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(v => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(v => v.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const head = rows[0].map(h => h.trim().toLowerCase());
  return rows.slice(1).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s);

function retailerFromUrl(url) {
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (/amazon\.|amzn\./.test(host)) return "Amazon UK";
  if (/tiktok\./.test(host)) return "TikTok Shop";
  return host;
}

function productImage(source, id) {
  if (!source) return "";
  if (/^https:\/\//i.test(source)) return source;
  const candidates = [path.resolve(path.dirname(csvPath), source), path.resolve(source)];
  const file = candidates.find(f => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) return "";
  const outDir = path.join(root, "assets/products");
  fs.mkdirSync(outDir, { recursive: true });
  const out = path.join(outDir, `${id}.webp`);
  try {
    const tmp = path.join(outDir, `.${id}.png`);
    execFileSync("sips", ["-Z", "800", file, "--out", tmp, "-s", "format", "png"], { stdio: "ignore" });
    execFileSync("cwebp", ["-quiet", "-q", "80", tmp, "-o", out]);
    fs.rmSync(tmp, { force: true });
    return `/assets/products/${id}.webp`;
  } catch {
    const ext = path.extname(file).toLowerCase() || ".jpg";
    const copy = path.join(outDir, `${id}${ext}`);
    fs.copyFileSync(file, copy);
    return `/assets/products/${id}${ext}`;
  }
}

if (!fs.existsSync(csvPath)) {
  console.error(`Can't find products.csv at ${csvPath}`);
  process.exit(1);
}
const products = parseCsv(fs.readFileSync(csvPath, "utf8"));
const videos = fs.existsSync(videosPath) ? parseCsv(fs.readFileSync(videosPath, "utf8")) : [];

const listed = [];
const skipped = [];
for (const p of products) {
  const name = p.product;
  if (!name) continue;
  const status = (p.status || "").toLowerCase();
  const reasons = [];
  if (!["test", "winner"].includes(status)) reasons.push(`status is "${p.status || "blank"}"`);
  if (!/^https:\/\/\S+$/i.test(p.affiliate_link || "")) reasons.push("no https link");
  // Amazon's Associates rules don't allow prices typed in by hand, so Amazon
  // picks never show a price on the site: the button sends people to today's price.
  const isAmazon = /(^|\.)amazon\.|amzn\.(to|eu)/i.test(p.affiliate_link || "");
  const price = Number(String(p.price_gbp || "").replace(/[£,\s]/g, ""));
  const hasPrice = !!p.price_gbp && Number.isFinite(price) && price > 0;
  if (!isAmazon && !hasPrice) reasons.push("no price");
  if (!isDate(p.date_checked || "")) reasons.push("no date checked (YYYY-MM-DD)");
  if (reasons.length) { skipped.push(`${name}: ${reasons.join(", ")}`); continue; }

  const id = slug(`${name}-${p.exact_variant || ""}`);
  const lastVideo = videos
    .filter(v => (v.product || "").toLowerCase() === name.toLowerCase() && isDate(v.date || ""))
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const series = p.series || (lastVideo ? (lastVideo.hook_line || "From our videos") : "New in");
  const seriesDate = isDate(p.series_date || "") ? p.series_date : (lastVideo ? lastVideo.date : p.date_checked);

  listed.push({
    id,
    name,
    variant: p.exact_variant || "",
    price: isAmazon || !hasPrice ? "" : price.toFixed(2),
    checked: p.date_checked,
    retailer: p.retailer || retailerFromUrl(p.affiliate_link),
    url: p.affiliate_link,
    image: productImage(p.image_source, id),
    fixes: p.visible_problem_fixed || "",
    keyword: p.keyword || "",
    category: p.category || "Fixes",
    series,
    seriesDate,
    winner: status === "winner"
  });
}

listed.sort((a, b) => b.seriesDate.localeCompare(a.seriesDate) || a.name.localeCompare(b.name));

const out = `/*
 * GENERATED by scripts/build-picks.mjs from products.csv on ${new Date().toISOString().slice(0, 10)}.
 * Don't edit by hand: change products.csv and run the script again.
 */
window.CL_PRODUCTS = ${JSON.stringify(listed, null, 2)};
`;
fs.writeFileSync(path.join(root, "products.js"), out);

console.log(`Listed ${listed.length} product(s) in products.js.`);
if (skipped.length) {
  console.log(`Skipped ${skipped.length} (not ready to show):`);
  for (const s of skipped) console.log(`  - ${s}`);
}
if (!products.length) console.log("products.csv has no rows yet, so the shop shows its empty state.");
