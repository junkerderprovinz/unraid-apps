/**
 * Feed wrapper banners to the GitHub style guide (the krusader layout):
 *   logo (the app mark) on the left, largest ink ~400px, ink-left x=165, ink-vcentre y=250;
 *   the name to its right (official wordmark where the app has one, else Bree Serif Regular)
 *   at a uniform cap-height and a uniform colour (foreground; the brand colour is not used
 *   for text); one Bree Light claim (grey, 44) below the name; name+claim group vcentred on H/2.
 *   Theme-flip.
 *
 * Uniform size: every name is scaled so its capitals are TARGET_CAP px tall (wordmarks by
 * their first capital glyph, fonts by the font cap-height) so "CouchDB" and "n8n" read the
 * same size. Long names auto-fit down on width (keeping ~120px right margin).
 * Uniform colour: the name is always foreground (#1f2328 / #e6edf3); only the logo keeps
 * its brand colour.
 *
 * Text is rendered at the origin and positioned with a <g transform> so opentype.js never
 * emits NaN control points at large coordinates. Deps (global): opentype.js, @resvg/resvg-js,
 * and the house fonts as TTF in HOUSE_FONTS (default %LOCALAPPDATA%\halleluja-fonts).
 * Run: node .github/gen-wrapper-banners.mjs [slug...]
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const require = createRequire(import.meta.url);
const groot = execSync("npm root -g").toString().trim();
const opentype = require(`${groot}/opentype.js`);
const { Resvg } = require(`${groot}/@resvg/resvg-js`);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const NAME_FG_LIGHT = "#1f2328", NAME_FG_DARK = "#e6edf3";
const APPS = [
  { slug: "couchdb", name: { wordmark: true }, claim: "Relax. Your data syncs itself." },
  { slug: "openhands", name: { wordmark: true }, markFromLogoSrc: true, markDark: { 'stroke="black"': 'stroke="#e6edf3"' },
    claim: "Your tireless junior dev, self-hosted." },
  { slug: "standardnotes-server", name: { wordmark: true }, claim: "Notes even we can't read." },
  { slug: "standardnotes-webui", name: { wordmark: true }, claim: "Notes even we can't read." },
  { slug: "n8n", name: { text: "n8n" }, claim: "Wire up everything, babysit nothing." },
  { slug: "euro-office", name: { text: "Euro Office" }, claim: "Docs, sheets and slides, served not surveilled." },
  { slug: "seaweedfs", name: { text: "SeaweedFS" }, claim: "Storage that keeps floating when others sink." },
  { slug: "claper", name: { text: "Claper" }, claim: "Live polls, quizzes and Q&A, no clapping required." },
  // The mark is nearly black (#191B2A) and all but vanishes on the dark ground
  // (#0d1117), so it is recoloured to the light text colour there.
  { slug: "versitygw", name: { text: "VersityGW" }, markDark: { 'fill="#191B2A"': 'fill="#e6edf3"' },
    claim: "Buckets on top, files still files." },
  { slug: "rustfs", name: { text: "RustFS" }, claim: "Object storage, forged not rusted." },
  { slug: "silo", name: { wordmark: true }, claim: "Same buckets, new silo." },
  // A black mark, recoloured on the dark ground for the same reason as VersityGW's.
  { slug: "pocket-id", name: { text: "Pocket ID" }, markDark: { 'fill="#000"': 'fill="#e6edf3"' },
    claim: "Passwords retired, passkeys on duty." },
  { slug: "qdrant", name: { text: "Qdrant" }, claim: "Search by meaning, not by keyword." },
  { slug: "postgresql", name: { text: "PostgreSQL" }, claim: "The elephant never forgets, vectors included." },
  { slug: "weaviate", name: { text: "Weaviate" }, claim: "Objects and vectors, filed side by side." },
  { slug: "milvus", name: { text: "Milvus" }, claim: "Billions of vectors, one container." },
  { slug: "chroma", name: { text: "Chroma" }, claim: "Embeddings in, answers out." },
  { slug: "mariadb", name: { text: "MariaDB" }, claim: "The sea lion keeps your tables." },
  { slug: "redis", name: { text: "Redis" }, claim: "Fast in memory, safe on disk." },
  { slug: "paperclip", name: { text: "Paperclip" }, claim: "Your agents clock in, you keep the books." },
  // A near-black tile would vanish on the dark ground, so tile and smile swap colours there.
  { slug: "happier", name: { text: "Happier" }, markDark: { 'fill="url(#happier-body)"': 'fill="#e6edf3"', 'fill="#ffffff"': 'fill="#0d1117"' },
    claim: "Your agents on the phone, the relay at home." },
];
const ONLY = process.argv.slice(2);
const RUN = ONLY.length ? APPS.filter((a) => ONLY.includes(a.slug)) : APPS;

// The house typeface is licensed, so it is read from a local folder and never committed.
const fonts = process.env.HOUSE_FONTS ?? join(process.env.LOCALAPPDATA ?? tmpdir(), "halleluja-fonts");
const bree = opentype.parse(readFileSync(join(fonts, "bree-serif-regular.ttf")).buffer);
const claimFont = opentype.parse(readFileSync(join(fonts, "bree-light.ttf")).buffer);
const sc = (f, s) => s / f.unitsPerEm;
const bbox = (svg) => new Resvg(svg, { fitTo: { mode: "original" } }).getBBox();
function fitClaim(text, maxW, cap) {
  let size = Math.min(cap, Math.floor((100 * maxW) / claimFont.getAdvanceWidth(text, 100)));
  for (; size > 10; size--) if (!claimFont.getPath(text, 0, 0, size).toPathData(2).includes("NaN")) return size;
  return 10;
}

const W = 1600, H = 500, LOGO_INK = 400, LOGO_X = 165, GAP_LOGO_TEXT = 70, GAP_NAME_CLAIM = 16, CLAIM_CAP = 44, RIGHT_PAD = 120;
const TARGET_CAP = 110;   // uniform capital-letter height for every name (short names fit at this cap)
const breeCapRatio = bbox(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><path d="${bree.getPath("H", 0, 300, 200).toPathData(2)}" fill="#000"/></svg>`).height / 200;

const stripBg = (s) => s
  .replace(/<rect\b[^>]*\bfill="#(?:fff|ffffff|FFF|FFFFFF)"[^>]*\/?>(?:<\/rect>)?/g, "")
  .replace(/<rect\b[^>]*\bfill="white"[^>]*\/?>(?:<\/rect>)?/g, "");
const inner = (s) => s.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const vbOf = (s) => { const m = s.match(/viewBox="([\d.\-]+)\s+([\d.\-]+)\s+([\d.]+)\s+([\d.]+)"/); return m ? { x: +m[1], y: +m[2], w: +m[3], h: +m[4] } : { x: 0, y: 0, w: 512, h: 512 }; };

function markOf(app) {
  const slug = app.slug;
  if (app.markFromLogoSrc && slug === "openhands") {
    const src = readFileSync(join(ROOT, slug, "assets", "logo-src.svg"), "utf8");
    const hands = [...src.matchAll(/<path\b[^>]*\/>/g)].map((m) => m[0]).filter((p) => !/\bfill="black"/.test(p)).join("");
    return { content: `<g fill="none">${hands}</g>`, vb: { x: 0, y: 0, w: 195, h: 30 } };
  }
  const cand = [join(ROOT, slug, "icon.svg"), join(ROOT, slug, "assets", "icon.svg")];
  const p = cand.find((c) => existsSync(c));
  if (!p) throw new Error("no icon.svg for " + slug);
  const s = readFileSync(p, "utf8");
  return { content: stripBg(inner(s)), vb: vbOf(s) };
}

// Official wordmark lifted from logo-src.svg. capContent = the first capital glyph
// (or the whole wordmark for couchdb, whose letters are one merged path with no descender)
// so every name can be scaled to a uniform cap-height. COLOR is recoloured per theme.
function wordmarkOf(slug) {
  const src = readFileSync(join(ROOT, slug, "assets", "logo-src.svg"), "utf8");
  if (slug === "couchdb") {
    const d = src.match(/<path\s+d="([^"]+)"\s+fill="#444444"/i)[1];
    const c = `<path d="${d}" fill="COLOR"/>`;
    return { content: c, capContent: c, vb: { x: 0, y: 0, w: 512, h: 132 } };
  }
  if (slug === "openhands") {
    const letters = [...src.matchAll(/<path\b[^>]*\bfill="black"[^>]*\/>/g)].map((m) => m[0].replace(/fill="black"/, 'fill="COLOR"'));
    return { content: letters.join(""), capContent: letters[0], vb: { x: 0, y: 0, w: 195, h: 30 } };
  }
  if (slug.startsWith("standardnotes")) {
    const g = [...src.matchAll(/<g\b[\s\S]*?<\/g>/g)].map((m) => m[0])[1].replace(/fill="#1C6EE0"/gi, 'fill="COLOR"');
    const first = g.match(/<path\b[^>]*\/>/)[0];
    const gopen = g.match(/^<g\b[^>]*>/)[0];
    return { content: g, capContent: `${gopen}${first}</g>`, vb: { x: 0, y: 0, w: 1200, h: 360 } };
  }
  if (slug === "silo") {
    const letters = src.match(/<g id="silo-logo-word"[\s\S]*?<\/g>/)[0].match(/<path\b[^>]*\/>/g);
    return { content: `<g fill="COLOR">${letters.join("")}</g>`, capContent: `<g fill="COLOR">${letters[0]}</g>`, vb: { x: 0, y: 0, w: 1994, h: 700 } };
  }
  throw new Error("no wordmark extractor for " + slug);
}

const THEMES = [
  { suf: "", bg: "#ffffff", name: NAME_FG_LIGHT, claim: "#5a5d5e", dark: false },
  { suf: "-dark", bg: "#0d1117", name: NAME_FG_DARK, claim: "#9aa4ad", dark: true },
];
function emit(dir, name, svg, bg) {
  writeFileSync(join(dir, `${name}.svg`), svg);
  writeFileSync(join(dir, `${name}.png`), new Resvg(svg, { background: bg, fitTo: { mode: "original" } }).render().asPng());
}

for (const app of RUN) {
  const dir = join(ROOT, app.slug, "assets");
  const mark = markOf(app);

  const mb = bbox(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.vb.x} ${mark.vb.y} ${mark.vb.w} ${mark.vb.h}">${mark.content}</svg>`);
  const sM = LOGO_INK / Math.max(mb.width, mb.height);
  const markW = mb.width * sM, markH = mb.height * sM;
  const markTX = LOGO_X - mb.x * sM, markTY = H / 2 - markH / 2 - mb.y * sM;
  const textX = LOGO_X + markW + GAP_LOGO_TEXT;
  const maxNameW = W - textX - RIGHT_PAD;

  // Name: scale so capitals == TARGET_CAP, then width-fit (long names shrink)
  let nameH, nameW, placeName;
  if (app.name.wordmark) {
    const wm = wordmarkOf(app.slug);
    const wb = bbox(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wm.vb.x} ${wm.vb.y} ${wm.vb.w} ${wm.vb.h}">${wm.content.replace(/COLOR/g, "#000")}</svg>`);
    const capB = bbox(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wm.vb.x} ${wm.vb.y} ${wm.vb.w} ${wm.vb.h}">${wm.capContent.replace(/COLOR/g, "#000")}</svg>`);
    let sN = TARGET_CAP / capB.height;
    if (wb.width * sN > maxNameW) sN = maxNameW / wb.width;
    nameH = wb.height * sN; nameW = wb.width * sN;
    placeName = (color, nameTop) => `<g transform="translate(${(textX - wb.x * sN).toFixed(2)},${(nameTop - wb.y * sN).toFixed(2)}) scale(${sN.toFixed(5)})">${wm.content.replace(/COLOR/g, color)}</g>`;
  } else {
    let ns = TARGET_CAP / breeCapRatio;                 // Bree size for cap-height == TARGET_CAP
    const adv = bree.getAdvanceWidth(app.name.text, ns);
    if (adv > maxNameW) ns = ns * maxNameW / adv;
    // opentype.js rounds some coordinates to NaN, so step the size down until both paths are clean.
    while ([0, 500].some((y) => bree.getPath(app.name.text, 0, y, ns).toPathData(2).includes("NaN"))) ns -= 0.01;
    const cb = bbox(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5000 800"><path d="${bree.getPath(app.name.text, 0, 500, ns).toPathData(2)}" fill="#000"/></svg>`);
    nameH = cb.height; nameW = cb.width;
    const d = bree.getPath(app.name.text, 0, 0, ns).toPathData(2);
    const inkTop = cb.y - 500;                           // cb measured with baseline at y=500
    placeName = (color, nameTop) => `<g transform="translate(${textX.toFixed(2)},${(nameTop - inkTop).toFixed(2)})"><path d="${d}" fill="${color}"/></g>`;
  }

  const claimSize = fitClaim(app.claim, maxNameW, CLAIM_CAP);
  const claimAsc = claimFont.ascender * sc(claimFont, claimSize), claimDesc = -claimFont.descender * sc(claimFont, claimSize);
  const groupH = nameH + GAP_NAME_CLAIM + claimAsc + claimDesc;
  const top = H / 2 - groupH / 2;
  const claimBaseline = Math.round(top + nameH + GAP_NAME_CLAIM + claimAsc);
  const claimD = claimFont.getPath(app.claim, 0, 0, claimSize).toPathData(2);

  for (const t of THEMES) {
    let markContent = mark.content;
    if (t.dark && app.markDark) for (const [from, to] of Object.entries(app.markDark)) markContent = markContent.split(from).join(to);
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${app.slug}">
  <rect width="${W}" height="${H}" fill="${t.bg}"/>
  <g transform="translate(${markTX.toFixed(2)},${markTY.toFixed(2)}) scale(${sM.toFixed(5)})">${markContent}</g>
  ${placeName(t.name, top)}
  <g transform="translate(${textX.toFixed(2)},${claimBaseline})"><path d="${claimD}" fill="${t.claim}"/></g>
</svg>
`;
    emit(dir, `banner${t.suf}`, svg, t.bg);
  }
  console.log(`${app.slug}: name ${nameW.toFixed(0)}x${nameH.toFixed(0)} @${textX.toFixed(0)} | claim ${claimSize} | rmargin ${(W - textX - nameW).toFixed(0)}`);
}
