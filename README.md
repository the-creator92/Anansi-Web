# Anansi site

Small static website for the Anansi iPhone app: home page, two landing pages (families, travellers), support and the privacy policy. English, German and Dutch for home, landing and support; the privacy policy in all ten app languages. Plain HTML and CSS, no JavaScript, no cookies, no analytics, no external fonts or images. The finished pages make no request to any host other than the visitor following the App Store link.

## Build and check

Needs Node 22.7+ (tested on 24). No dependencies.

    npm run build     # writes docs/
    npm run check     # builds, then checks every page in docs/

- `site.config.json`: contact details, App Store URL, campaign query strings per page, form action, flags.
- `src/content.mjs`: all page copy (en, de, nl). `src/style.css`: styling (tokens from the app's theme).
- Privacy policy text is read at build time from the app repository (`../TheVault` by default, or set `ANANSI_REPO`), from `app/privacy.tsx`'s keys in `src/i18n/locales/<lang>.ts`. Rebuild after the app text changes. The date and version come from the app's `app.json`.
- `docs/` is generated and committed (with `.nojekyll`). Do not edit it by hand.
- `preview/` holds local screenshots (git-ignored).

`npm run check` fails on: any script tag, external hosts (only `https://apps.apple.com` in an `href` is allowed), broken internal links or anchors, missing alt text or labels, forbidden words (cloud, sync, upload, Android, "unhackable", price signs and similar, in en/de/nl), dashes used as punctuation, emoji, sharing-between-phones wording while the flag is off, and banned CSS (gradients, uppercase, letter-spacing, shadows, animation, fonts other than 400/600, text below 16px). On privacy pages the word and dash checks only warn, because that text is the app's own and must not be rewritten here.

## Flags and empty values

- `flags.two_iphone_test` (default false): blocks about sharing between phones (household, six phones) stay out until family sharing has been tested on two real iPhones.
- `flags.app_store_live` (default true): set to false to hide the pre-order buttons until the App Store page exists (planned about 18 December 2026).
- `waitlistFormAction`: while empty the waitlist form is left out of the landing pages and the build prints a notice. A dead form never goes live.
- Empty `supportEmail`, `legalName`, `legalAddress` render nothing. The build lists every empty value as "still needed from the owner".
- Never invent contact details.

## Publish on GitHub Pages (owner steps)

1. Create a repository on GitHub (for example `anansi`) and push this repository: `git remote add origin <url>` then `git push -u origin main`.
2. In the repository: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`, Save.
3. The site appears at `https://<user>.github.io/<repo>/`. All links are relative, so a sub-path works.
4. Own domain later: add it under Settings, Pages, Custom domain, and create the DNS record GitHub shows. No change to the site is needed.

## Still needed from the owner

Support e-mail address; legal name and address (shown in the footer and in the waitlist consent line); the waitlist form service and its action URL; optional campaign query strings; a decision on privacy policy wording (see the report: the app text mentions iCloud, sharing between phones and contains dashes); review of translated sentences (marked "tr" in `src/content.mjs`).

## Rules in short

No Android, no cloud/sync/upload as something the app does, no "unhackable" or "100% safe", no visa promises, no prices or discounts, no invented numbers, reviews, quotes or people, no competitor names. Nothing about network traffic beyond the privacy policy text. Tickets are kept as files (PDF); a copy does not replace the passport. Free tier: one trip in total, up to four countries; reminders, backup and restore always free; paid is a one-time purchase, no subscription.
