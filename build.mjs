// Static site generator for the Anansi site. No dependencies.
//   node build.mjs
// Reads site.config.json and the app repository (default ../TheVault, or $ANANSI_REPO)
// for the privacy policy text, and writes plain HTML and CSS into docs/.

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import {
  LANGS, langNames, ui, home, form, landing, support, translatedForReview,
} from './src/content.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'docs');
const REPO = resolve(process.env.ANANSI_REPO || join(ROOT, '..', 'TheVault'));
const config = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
const flags = config.flags || {};
/** Absolute address of the site: the own domain when set, else the GitHub Pages address. */
const SITE = (config.customDomain ? `https://${config.customDomain}/` : config.siteUrl || '').replace(/\/?$/, '/');
const abs = (file) => SITE + file.replace(/index\.html$/, '');
const OG_LANGS = ['en', 'de', 'nl'];
const OG_LOCALE = { en: 'en_US', de: 'de_DE', nl: 'nl_NL', es: 'es_ES', fr: 'fr_FR', pt: 'pt_PT', it: 'it_IT', ja: 'ja_JP', zh: 'zh_CN', ar: 'ar_SA' };

const ALL_LANGS = ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'ja', 'zh', 'ar'];
const RTL = new Set(['ar']);
const notices = [];
const needed = [];

// ------------------------------------------------------------ helpers
const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const on = (flag) => !flag || flags[flag] === true;
const off = (flagOff) => !flagOff || flags[flagOff] !== true;

/** Output file of a page. English lives at the root, other languages in a folder. */
function pageFile(lang, slug) {
  const parts = [];
  if (lang !== 'en') parts.push(lang);
  if (slug) parts.push(slug);
  parts.push('index.html');
  return parts.join('/');
}
/** Relative link from one output file to another. */
function link(fromFile, toFile) {
  const r = posix.relative(posix.dirname(fromFile), toFile);
  return r || 'index.html';
}
const assetPath = (fromFile, p) => link(fromFile, `assets/${p}`);

function appStoreHref(pageKey) {
  if (!config.appStoreUrl) return '';
  const camp = (config.campaign?.[pageKey] || '').replace(/^[?&]+/, '');
  if (!camp) return config.appStoreUrl;
  return config.appStoreUrl + (config.appStoreUrl.includes('?') ? '&' : '?') + camp;
}

function pngSize(path) {
  const b = readFileSync(path);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

// ------------------------------------------------------------ layout
const pageList = [];

function layout({ lang, slug, file, title, description, bodyHero, bodyMain, navMode, switchTargets }) {
  const t = ui[lang] || ui.en;
  const dir = RTL.has(lang) ? 'rtl' : 'ltr';
  const supportLang = support[lang] ? lang : 'en';
  const hasSite = LANGS.includes(lang);

  const homeHref = link(file, pageFile(hasSite ? lang : 'en', ''));
  const nav = hasSite
    ? `<ul>
        <li><a href="${link(file, pageFile(lang, 'family'))}">${esc(t.navFamily)}</a></li>
        <li><a href="${link(file, pageFile(lang, 'traveller'))}">${esc(t.navTraveller)}</a></li>
        <li><a href="${link(file, pageFile(lang, 'support'))}">${esc(t.support)}</a></li>
      </ul>`
    : '';

  const switcher = switchTargets
    .map(([l, f]) => (l === lang
      ? `<li><span class="current" lang="${l}" aria-current="page">${esc(langNames[l])}</span></li>`
      : `<li><a href="${link(file, f)}" lang="${l}" hreflang="${l}">${esc(langNames[l])}</a></li>`))
    .join('\n          ');

  const privacyLabel = navMode?.privacyLabel || t.privacy;
  const supportLabel = hasSite ? t.support : 'Support (English)';
  const supportAttr = hasSite ? '' : ' lang="en" hreflang="en"';
  const legal = [config.legalName, config.legalAddress, config.supportEmail && `<a href="mailto:${esc(config.supportEmail)}">${esc(config.supportEmail)}</a>`]
    .filter(Boolean);
  const legalBlock = legal.length
    ? `<p class="label">${esc(t.contactBlock)}</p>
      <address>${[config.legalName && esc(config.legalName), config.legalAddress && esc(config.legalAddress), config.supportEmail && `<a href="mailto:${esc(config.supportEmail)}">${esc(config.supportEmail)}</a>`].filter(Boolean).join('\n')}</address>`
    : '';

  const html = `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#1c2f5c">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="${assetPath(file, 'favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${assetPath(file, 'apple-touch-icon.png')}">
<link rel="stylesheet" href="${assetPath(file, 'style.css')}">
${SITE ? headMeta({ lang, file, title, description, switchTargets }) : ''}
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="cover">
  <div class="wrap">
    <nav class="bar" aria-label="Anansi">
      <a class="brand" href="${homeHref}" aria-label="${esc(t.home)}">Anansi</a>
      ${nav}
    </nav>
    <div class="hero">
${bodyHero}
    </div>
  </div>
</header>
<main id="main">
  <div class="wrap">
${bodyMain}
  </div>
</main>
<footer>
  <div class="wrap">
    <ul>
      <li><a href="${link(file, pageFile(lang, 'privacy'))}">${esc(privacyLabel)}</a></li>
      <li><a href="${link(file, pageFile(supportLang, 'support'))}"${supportAttr}>${esc(supportLabel)}</a></li>
    </ul>
    <nav aria-label="${esc(t.language)}">
      <ul>
          ${switcher}
      </ul>
    </nav>
    <p class="muted">${esc(t.footerNote)}</p>
    ${legalBlock}
  </div>
</footer>
</body>
</html>
`;
  pageList.push(file);
  const out = join(OUT, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

/** Canonical, language alternates and link preview (Open Graph) tags. */
function headMeta({ lang, file, title, description, switchTargets }) {
  const og = OG_LANGS.includes(lang) ? lang : 'en';
  const alts = switchTargets.map(([l, f]) => `<link rel="alternate" hreflang="${l}" href="${abs(f)}">`);
  const en = switchTargets.find(([l]) => l === 'en');
  if (en) alts.push(`<link rel="alternate" hreflang="x-default" href="${abs(en[1])}">`);
  return [
    `<link rel="canonical" href="${abs(file)}">`,
    ...alts,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Anansi">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${abs(file)}">`,
    `<meta property="og:image" content="${SITE}assets/og-${og}.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Anansi">`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n');
}

const ctaButton = (lang, pageKey) => {
  if (!flags.app_store_live || !config.appStoreUrl) return '';
  return `      <p><a class="btn" href="${esc(appStoreHref(pageKey))}">${esc(ui[lang].preorder)}</a></p>`;
};

const switchSite = (slug) => LANGS.map((l) => [l, pageFile(l, slug)]);

// ------------------------------------------------------------ home
const HOME_SHOTS = {
  en: [['std-1', 'Travel documents in one place'], ['std-2', 'Ready at the desk, even offline'], ['std-4', 'Scan, and the fields fill in'], ['std-7', 'A checklist for every destination']],
  de: [['std-1', 'Reisedokumente an einem Ort'], ['std-2', 'Bereit am Schalter, auch ohne Internet'], ['std-4', 'Scannen, und die Felder füllen sich'], ['std-7', 'Eine Checkliste pro Reiseziel']],
  nl: [['std-1', 'Reisdocumenten op één plek'], ['std-2', 'Klaar aan de balie, ook zonder internet'], ['std-4', 'Scan, en de velden vullen zich'], ['std-7', 'Een checklist per bestemming']],
};

function buildHome(lang) {
  const c = home[lang];
  const t = ui[lang];
  const file = pageFile(lang, '');
  const feats = c.features.filter((f) => on(f.flag))
    .map((f) => `      <li><h3>${esc(f.h)}</h3><p>${esc(f.p)}</p></li>`).join('\n');
  const hero = `      <img class="app-icon" src="${assetPath(file, 'icon.png')}" width="96" height="96" alt="">
      <p class="kicker">${esc(c.kicker)}</p>
      <h1>${esc(c.h1)}</h1>
      <p class="lede">${esc(c.lede)}</p>
${ctaButton(lang, 'home')}`;
  // Store screenshots with their store captions (docs/marketing/store/<lang>.md, 1, 2, 4, 7).
  const shots = HOME_SHOTS[lang].map(([name, alt]) => {
    const { w, h } = pngSize(join(ROOT, 'src/static/img', lang, `${name}.png`));
    return `      <li><img src="${assetPath(file, `img/${lang}/${name}.png`)}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></li>`;
  }).join('\n');
  const main = `    <p>${esc(c.intro)}</p>
    <ul class="shots" tabindex="0" aria-label="${esc(t.screens)}">
${shots}
    </ul>
    <h2>${esc(c.featuresTitle)}</h2>
    <ul class="rows">
${feats}
    </ul>
    <h2>${esc(c.chooseTitle)}</h2>
    <ul class="choices">
      <li><a class="choice" href="${link(file, pageFile(lang, 'family'))}"><strong>${esc(c.familyCard.h)}</strong><span>${esc(c.familyCard.p)}</span></a></li>
      <li><a class="choice" href="${link(file, pageFile(lang, 'traveller'))}"><strong>${esc(c.travellerCard.h)}</strong><span>${esc(c.travellerCard.p)}</span></a></li>
    </ul>`;
  layout({ lang, slug: '', file, title: c.title, description: c.description, bodyHero: hero, bodyMain: main, switchTargets: switchSite('') });
}

// ------------------------------------------------------------ landing pages
function buildLanding(kind, lang) {
  const c = landing[kind][lang];
  const f = form[lang];
  const t = ui[lang];
  const file = pageFile(lang, kind);
  const supportFile = pageFile(lang, 'support');

  const shots = c.shots.map(([name, alt]) => {
    const src = join(ROOT, 'src/static/img', lang, `${name}.png`);
    const { w, h } = pngSize(src);
    return `      <li><img src="${assetPath(file, `img/${lang}/${name}.png`)}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></li>`;
  }).join('\n');

  const blocks = c.blocks.filter((b) => on(b.flag) && off(b.flagOff))
    .map((b) => `      <li><h3>${esc(b.h)}</h3><p>${esc(b.p)}</p></li>`).join('\n');

  const faqIds = c.faq.filter((x) => typeof x === 'string' || (on(x.flag) && off(x.flagOff)))
    .map((x) => (typeof x === 'string' ? x : x.id));
  const faqLinks = faqIds.map((id) => `      <li><a href="${link(file, supportFile)}#${id}">${esc(support[lang].faq[id].q)}</a></li>`).join('\n');

  // Waitlist form: left out while no form service is configured.
  let formHtml = '';
  if (config.waitlistFormAction) {
    const responsible = [config.legalName, config.legalAddress, config.supportEmail].filter(Boolean).join(', ');
    const fitFamily = kind === 'family' ? ' checked' : '';
    const fitTraveller = kind === 'traveller' ? ' checked' : '';
    formHtml = `
    <section class="waitlist" aria-labelledby="wl-title">
      <h2 id="wl-title">${esc(f.title)}</h2>
      <p>${esc(f.sub)}</p>
      <form action="${esc(config.waitlistFormAction)}" method="post">
        <input type="hidden" name="language" value="${lang}">
        <input type="hidden" name="page" value="${kind}">
        <div class="field">
          <label class="lbl" for="wl-email">${esc(f.email)}</label>
          <input id="wl-email" name="email" type="email" required autocomplete="email" inputmode="email">
        </div>
        <fieldset>
          <legend>${esc(f.iphone)}</legend>
          <label class="choice-row"><input type="radio" name="iphone" value="yes" required><span>${esc(f.yes)}</span></label>
          <label class="choice-row"><input type="radio" name="iphone" value="no" required><span>${esc(f.no)}</span></label>
          <p class="fine">${esc(f.noNote)}</p>
        </fieldset>
        <fieldset>
          <legend>${esc(f.fit)}</legend>
          <label class="choice-row"><input type="radio" name="audience" value="family" required${fitFamily}><span>${esc(f.family)}</span></label>
          <label class="choice-row"><input type="radio" name="audience" value="traveller" required${fitTraveller}><span>${esc(f.traveller)}</span></label>
        </fieldset>
        <div class="field">
          <label class="choice-row"><input type="checkbox" name="beta" value="yes"><span>${esc(f.beta)}</span></label>
        </div>
        <p class="fine">${esc(f.privacy)}${responsible ? ` ${esc(f.responsible)} ${esc(responsible)}.` : ''} <a href="${link(file, pageFile(lang, 'privacy'))}">${esc(f.privacyPage)}</a></p>
        <button class="btn" type="submit">${esc(f.submit)}</button>
      </form>
    </section>`;
  } else {
    notices.push(`NOTICE: waitlist form left OUT of ${file} (waitlistFormAction is empty in site.config.json).`);
  }

  const hero = `      <h1>${esc(c.h1)}</h1>
      <p class="lede">${esc(c.sub)}</p>
${ctaButton(lang, kind)}`;
  const main = `    <ul class="shots" tabindex="0" aria-label="${esc(t.screens)}">
${shots}
    </ul>
    <ul class="rows">
${blocks}
    </ul>
    <div class="note">
      <p>${esc(c.note)}</p>
      <p class="muted">${esc(c.copyNote)}</p>
    </div>
    <h2>${esc(c.faqTitle)}</h2>
    <ul class="plain-list">
${faqLinks}
    </ul>
    <p><a href="${link(file, supportFile)}">${esc(t.allQuestions)}</a></p>
${formHtml}`;
  layout({ lang, slug: kind, file, title: c.title, description: c.sub, bodyHero: hero, bodyMain: main, switchTargets: switchSite(kind) });
}

// ------------------------------------------------------------ support
function buildSupport(lang) {
  const c = support[lang];
  const t = ui[lang];
  const file = pageFile(lang, 'support');
  const ids = c.order.filter((x) => typeof x === 'string' || (on(x.flag) && off(x.flagOff)))
    .map((x) => (typeof x === 'string' ? x : x.id));
  const items = ids.map((id) => {
    const q = c.faq[id];
    const body = q.a.map((blk) => {
      if (blk[0] === 'p') return `      <p>${inline(blk[1])}</p>`;
      if (blk[0] === 'ol' || blk[0] === 'ul') return `      <${blk[0]}>${blk[1].map((x) => `<li>${inline(x)}</li>`).join('')}</${blk[0]}>`;
      if (blk[0] === 'privacy') return `      <p><a href="${link(file, pageFile(lang, 'privacy'))}">${esc(t.privacyLink)}</a></p>`;
      return '';
    }).join('\n');
    return `    <section class="qa" aria-labelledby="${id}">
      <h2 id="${id}">${esc(q.q)}</h2>
${body}
    </section>`;
  }).join('\n');

  let contact = '';
  if (config.supportEmail) {
    contact = `    <h2>${esc(c.title)}</h2>
    <p>${esc(c.contactIntro)} <a href="mailto:${esc(config.supportEmail)}">${esc(config.supportEmail)}</a></p>`;
  }
  const hero = `      <h1>${esc(c.h1)}</h1>
      <p class="lede">${esc(c.sub)}</p>`;
  const main = `${contact ? contact + '\n' : ''}${items}`;
  layout({ lang, slug: 'support', file, title: `${c.title} | Anansi`, description: c.sub, bodyHero: hero, bodyMain: main, switchTargets: switchSite('support') });
}

// ------------------------------------------------------------ privacy policy (text from the app)
async function loadLocale(lang) {
  const p = join(REPO, 'src/i18n/locales', `${lang}.ts`);
  if (!existsSync(p)) throw new Error(`Locale file not found: ${p} (set ANANSI_REPO)`);
  const mod = await import(pathToFileURL(p).href);
  return mod[lang];
}
const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

// The order and keys follow app/privacy.tsx.
const POLICY = [
  ['sections.shortVersion.heading', ['sections.shortVersion.body']],
  ['sections.whatWeStoreHeading', ['sections.whatWeStore1', 'sections.whatWeStore2', 'sections.whatWeStore3']],
  ['sections.whatWeDoNotStoreHeading', ['sections.whatWeDoNotStore1', 'sections.whatWeDoNotStore2', 'sections.whatWeDoNotStore3']],
  ['sections.permissionsHeading', [
    ['sections.permissionsCameraBold', 'sections.permissionsCameraBody'],
    ['sections.permissionsFaceIdBold', 'sections.permissionsFaceIdBody'],
    ['sections.permissionsNotificationsBold', 'sections.permissionsNotificationsBody'],
  ]],
  ['sections.networkHeading', ['sections.networkBody']],
  ['sections.ocrHeading', ['sections.ocrBody']],
  ['sections.backupsHeading', ['sections.backupsBody']],
  ['sections.purchasesHeading', ['sections.purchasesBody']],
  ['sections.childrenHeading', ['sections.childrenBody']],
  ['sections.changesHeading', ['sections.changesBody']],
  ['sections.systemApisHeading', ['sections.systemApisBody', 'sections.systemApisDiskSpace', 'sections.systemApisFileTimestamps', 'sections.systemApisUserDefaults', 'sections.systemApisNone']], // iOS only in the app, and this site is for iPhone
  ['sections.contactHeading', ['sections.contactBody']],
];

/** Paragraphs that start with a bullet become list items. */
function renderParas(texts) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(`    <ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`); list = []; } };
  for (const raw of texts) {
    for (const line of String(raw).split('\n')) {
      if (!line.trim()) continue;
      const m = line.match(/^\s*[•·]\s*(.*)$/);
      if (m) list.push(m[1]); else { flush(); out.push(`    <p>${esc(line)}</p>`); }
    }
  }
  flush();
  return out.join('\n');
}

async function buildPrivacy() {
  const en = await loadLocale('en');
  const appJson = JSON.parse(readFileSync(join(REPO, 'app.json'), 'utf8'));
  const updated = appJson.expo?.extra?.privacyPolicyUpdated || '2026-06-05';
  const version = appJson.expo?.version || '1.0.0';

  for (const lang of ALL_LANGS) {
    const loc = lang === 'en' ? en : await loadLocale(lang);
    const tr = (key) => {
      const v = get(loc, `privacy.${key}`) ?? get(en, `privacy.${key}`);
      if (get(loc, `privacy.${key}`) == null && lang !== 'en') notices.push(`NOTICE: privacy.${key} missing in ${lang}.ts, English text used.`);
      return v;
    };
    const file = pageFile(lang, 'privacy');
    const t = ui[lang] || ui.en;
    let dateText = updated;
    try {
      dateText = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric' })
        .format(new Date(`${updated}T12:00:00`));
    } catch { /* keep ISO date */ }

    const sections = POLICY.map(([headKey, paras]) => {
      const heading = tr(headKey);
      let body;
      if (Array.isArray(paras[0])) {
        body = paras.map(([b, rest]) => `    <p><strong>${esc(tr(b))}</strong>${esc(tr(rest))}</p>`).join('\n');
      } else {
        body = renderParas(paras.map(tr));
      }
      if (headKey === 'sections.contactHeading' && config.supportEmail) {
        const mail = `<a href="mailto:${esc(config.supportEmail)}">${esc(config.supportEmail)}</a>`;
        const text = tr('sections.contactBody');
        // Since 12 Dec 2026 the app text carries the address as {email}; older text gets it appended.
        body = text.includes('{email}') ? `    <p>${esc(text).replace('{email}', mail)}</p>` : body + `\n    <p>${mail}</p>`;
      }
      return `    <section>\n    <h2>${esc(heading)}</h2>\n${body}\n    </section>`;
    }).join('\n');

    const stampLine = tr('footer').replace('{date}', dateText).replace('{version}', version);
    const title = tr('title');
    const hero = `      <h1>${esc(title)}</h1>
      <p class="lede">${esc(stampLine)}</p>`;
    const main = `    <div class="policy">
${sections}
    </div>`;
    layout({
      lang, slug: 'privacy', file, title: `${title} | Anansi`, description: tr('sections.shortVersion.body'),
      bodyHero: hero, bodyMain: main,
      switchTargets: ALL_LANGS.map((l) => [l, pageFile(l, 'privacy')]),
    });
  }
  if (!config.supportEmail) needed.push('(privacy policy) contact line: the app text only points to the App Store contact form; no e-mail is added until supportEmail is set');
}

// ------------------------------------------------------------ run
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/static'), join(OUT, 'assets'), { recursive: true });
cpSync(join(ROOT, 'src/style.css'), join(OUT, 'assets/style.css'));
writeFileSync(join(OUT, '.nojekyll'), '');

for (const lang of LANGS) {
  buildHome(lang);
  buildLanding('family', lang);
  buildLanding('traveller', lang);
  buildSupport(lang);
}
await buildPrivacy();

// 404: GitHub Pages serves it for any missing path, so links are absolute.
{
  const t = ui.en;
  const home = SITE || '/';
  writeFileSync(join(OUT, '404.html'), `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex">
<title>${esc(t.notFoundTitle)} | Anansi</title>
<link rel="icon" href="${home}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${home}assets/style.css">
</head>
<body>
<header class="cover">
  <div class="wrap">
    <nav class="bar" aria-label="Anansi"><a class="brand" href="${home}">Anansi</a></nav>
    <div class="hero">
      <h1>${esc(t.notFoundTitle)}</h1>
      <p class="lede">${esc(t.notFoundBody)}</p>
    </div>
  </div>
</header>
<main id="main">
  <div class="wrap">
    <ul class="plain-list">
      <li><a href="${home}">English</a></li>
      <li><a href="${home}de/" lang="de">Deutsch</a></li>
      <li><a href="${home}nl/" lang="nl">Nederlands</a></li>
    </ul>
  </div>
</main>
</body>
</html>
`);
}

if (SITE) {
  const urls = pageList.map((f) => `  <url><loc>${abs(f)}</loc></url>`).join('\n');
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
}
if (config.customDomain) writeFileSync(join(OUT, 'CNAME'), `${config.customDomain}\n`);

// ------------------------------------------------------------ report
console.log(`Built ${pageList.length} pages into docs/ (privacy text from ${REPO}).`);
console.log(`Flags: ${JSON.stringify(flags)}`);
for (const n of [...new Set(notices)]) console.log(n);

if (!config.supportEmail) needed.unshift('supportEmail (support page contact line, footer, privacy contact line, waitlist "responsible" line)');
if (!config.legalName) needed.push('legalName (footer legal block, waitlist consent line "Responsible")');
if (!config.legalAddress) needed.push('legalAddress (footer legal block, waitlist consent line)');
if (!config.waitlistFormAction) needed.push('waitlistFormAction (form service not chosen: the form is left out of all six landing pages)');
for (const k of ['home', 'family', 'traveller']) {
  if (!config.campaign?.[k]) needed.push(`campaign.${k} (optional campaign query string for the App Store link, empty is fine)`);
}
console.log('\nStill needed from the owner:');
for (const n of needed) console.log(`  - ${n}`);
console.log('\nTranslated for this site (review): see translatedForReview in src/content.mjs:');
for (const n of translatedForReview) console.log(`  - ${n}`);
