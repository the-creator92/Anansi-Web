// Checks the generated pages in docs/. Exit code 1 if anything fails.
//   node check.mjs      (or: npm run check, which builds first)
// Privacy policy pages contain the app's own text, which this site must not rewrite.
// For those pages the word, dash and flag checks only warn; external links, scripts and
// emoji fail everywhere.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DOCS = join(ROOT, 'docs');
const config = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
const flags = config.flags || {};
// The site's own address (canonical, language alternates, the 404 page's links).
const OWN_HOST = config.customDomain || (config.siteUrl ? new URL(config.siteUrl).host : '');

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DOCS);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const cssFiles = files.filter((f) => f.endsWith('.css'));

const failures = [];
const warnings = [];
const fail = (f, msg) => failures.push(`${relative(DOCS, f)}: ${msg}`);
const warn = (f, msg) => warnings.push(`${relative(DOCS, f)}: ${msg}`);

const FORBIDDEN = [
  /\bcloud/i, /\bsync/i, /synchron/i, /upload/i, /hochlad/i, /\bandroid/i,
  /unhackable/i, /unhackbar/i, /onhackbaar/i,
  /100\s?%\s?(safe|secure|sicher|veilig)/i, /(sicher|veilig|safe|secure)\s+100\s?%/i,
  /[€$£]\s?\d/, /\d\s?(€|\$|£|euro\b|eur\b|usd\b)/i,
  /\b(discount|rabatt|korting|sale)\b/i,
];
const SHARING = /six phones|sechs handys|zes telefoons|household|haushalt|huishouden|anansi family|anansi familie|anansi gezin/i;
const DASH = /[—–]/;
const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}️]/u;

let externalAction = 0;

for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const isPrivacy = /(^|\/)privacy\/index\.html$/.test(relative(DOCS, f));
  const report = isPrivacy ? warn : fail;

  // --- scripts: none at all
  if (/<script\b/i.test(html)) fail(f, 'contains a <script> tag');
  if (/\son[a-z]+\s*=/i.test(html)) fail(f, 'contains an inline event handler');

  // --- hosts
  for (const m of html.matchAll(/\b(href|src|action|poster|srcset|data|formaction)\s*=\s*"([^"]*)"/gi)) {
    const attr = m[1].toLowerCase();
    const val = m[2];
    if (/^\s*(https?:)?\/\//i.test(val)) {
      let host = '';
      try { host = new URL(val.startsWith('//') ? `https:${val}` : val).host; } catch { host = val; }
      if (attr === 'href' && host === 'apps.apple.com' && val.startsWith('https://')) continue;
      if (attr === 'href' && host === OWN_HOST && val.startsWith('https://')) continue;
      if (attr === 'action' || attr === 'formaction') { externalAction++; continue; }
      fail(f, `external reference ${attr}="${val}"`);
    }
  }
  if (/url\(\s*["']?(https?:)?\/\//i.test(html)) fail(f, 'external url() in style');
  if (/<style\b/i.test(html)) warn(f, 'inline <style> present');
  if (/<(iframe|embed|object|video|audio)\b/i.test(html)) fail(f, 'embed element present');

  // --- structure
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(f, `expected one h1, found ${h1}`);
  const lang = (html.match(/<html lang="([^"]+)" dir="([^"]+)"/) || []);
  if (!lang[1]) fail(f, 'html lang/dir missing');
  if ((lang[1] === 'ar') !== (lang[2] === 'rtl')) fail(f, `dir="${lang[2]}" does not match lang="${lang[1]}"`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]*"/.test(m[0])) fail(f, 'img without alt'); // alt="" marks a decorative image
  for (const m of html.matchAll(/<input\b[^>]*\bid="([^"]+)"/g)) {
    if (!new RegExp(`<label[^>]*for="${m[1]}"`).test(html)) fail(f, `input #${m[1]} has no label`);
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) fail(f, 'duplicate id');

  // --- relative links resolve
  for (const m of html.matchAll(/\b(?:href|src)\s*=\s*"([^"#?][^"]*|#[^"]*)"/g)) {
    const v = m[1];
    if (/^(https?:|mailto:|tel:)/i.test(v)) continue;
    const [pathPart, frag] = v.split('#');
    const target = pathPart ? resolve(dirname(f), pathPart) : f;
    if (!existsSync(target)) { fail(f, `broken link ${v}`); continue; }
    if (frag && target.endsWith('.html')) {
      const th = readFileSync(target, 'utf8');
      if (!th.includes(`id="${frag}"`)) fail(f, `link ${v} points to a missing anchor`);
    }
  }

  // --- text: tags removed, plus alt/title/description attributes
  // Link-preview tags hold the page's own address by design; they are not visible text.
  const attrs = [...html.replace(/<meta property="og:(url|image)" content="[^"]*">/g, '').matchAll(/\b(?:alt|title|content|aria-label)="([^"]*)"/g)].map((m) => m[1]).join(' ');
  const text = html.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ') + ' ' + attrs;
  const plain = text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

  if (EMOJI.test(plain)) fail(f, 'emoji found');
  if (DASH.test(plain)) report(f, 'em or en dash in text');
  for (const re of FORBIDDEN) {
    const m = plain.match(re);
    if (m) report(f, `forbidden term ${re} matched "${m[0]}"`);
  }
  if (!flags.two_iphone_test && !isPrivacy && SHARING.test(plain)) fail(f, 'sharing wording while flags.two_iphone_test is off');
  if (/\bhttps?:\/\//i.test(plain) && !isPrivacy) fail(f, 'URL written in text');
}

// --- css and fonts
for (const f of cssFiles) {
  const css = readFileSync(f, 'utf8');
  if (/url\(\s*["']?(https?:)?\/\//i.test(css)) fail(f, 'external url() in css');
  if (/@import/i.test(css)) fail(f, '@import in css');
  if (/(linear|radial|conic)-gradient|text-transform|letter-spacing|backdrop-filter|box-shadow|text-shadow|animation|@keyframes/i.test(css)) fail(f, 'banned style (gradient, uppercase, letter-spacing, blur, shadow, animation)');
  if (/font-weight:\s*(?!400|600)\d+|font-weight:\s*bold/i.test(css)) fail(f, 'font weight other than 400 or 600');
  for (const m of css.matchAll(/font-size:\s*([\d.]+)(px|rem)/g)) {
    const px = m[2] === 'rem' ? parseFloat(m[1]) * 16 : parseFloat(m[1]);
    if (px < 16) fail(f, `font-size below 16px: ${m[0]}`);
  }
  for (const m of css.matchAll(/url\("([^"]+)"\)/g)) {
    if (!existsSync(resolve(dirname(f), m[1]))) fail(f, `missing file ${m[1]}`);
  }
}

console.log(`Checked ${htmlFiles.length} pages and ${cssFiles.length} stylesheet(s).`);
if (externalAction) console.log(`Note: ${externalAction} form action(s) point to the configured form service (set by the owner).`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}, privacy policy text comes from the app and is not rewritten here):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (failures.length) {
  console.log(`\nFAILED (${failures.length}):`);
  for (const x of failures) console.log(`  - ${x}`);
  process.exit(1);
}
console.log('\nOK: all checks passed.');
