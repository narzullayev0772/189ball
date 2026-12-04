# Task: page — /install/ (how to install the 189 Android app: beta via Google Play, or the APK)

Role: frontend-dev → reviewer → seo-auditor
Read first: AGENTS.md, README.md, .claude/agents/frontend-dev.md, `seo` skill §2, docs/content/rules.md
Scope (files it may touch): app/(uz)/install/**, app/(ru)/ru/install/**, components/install/** (new),
config/site.ts, locales/uz.ts, locales/ru.ts, app/sitemap.ts, netlify.toml, components/sections/hero.tsx (one link only)
Out of scope: everything else; no new dependencies

## Why

The app is not public on Google Play yet. Until the store release a new user installs it one of two ways, and each needs
a short visual guide (people get stuck on these steps):

1. **Beta tester via Google Play** (recommended: auto-updates, and testers count toward Google's release requirement).
2. **APK download** from the site (for people who do not want to wait or have no Google Play).

After the release the page shows the Google Play button instead of the beta guide. That switch must be config only.

## What to build

Route `/install/` (uz) and `/ru/install/` (ru), using `Subpage` like the legal pages. Text in `locales/uz.ts` + `ru.ts`
under a new `install` key (uz is the source of truth; ru typed against it).

### config/site.ts (new keys, comment each)

- `apkUrl: ""` — direct APK link. Empty → the APK button renders disabled with the existing "Tez orada" style
  (same pattern as `StoreButton`). The owner fills it in later.
- `betaGroupUrl: "https://groups.google.com/g/ball189-beta"` — the Google Group testers join (anyone can join).
- `betaOptInUrl: "https://play.google.com/apps/testing/uz.ball189.ball189"` — Play closed-testing opt-in page.
- `pages.install: "/install/"`.
- Behaviour: when `googlePlayUrl` is non-empty (after release) the page shows the Google Play button as the main
  action and hides the beta section; the APK section stays as a secondary option.

### Page layout (mobile first, 390 px must look good)

1. Title + one-line intro + two cards side by side on desktop / stacked on phone:
   "Google Play orqali (beta)" — tavsiya etiladi · "APK fayl orqali". Each card jumps to its section.
2. **Beta section**: numbered steps, each with a small drawn illustration made with the existing
   `components/phone/phone-frame.tsx` (`PhoneFrame`, small scale) — no screenshots, no new images:
   1. Telegram'da `@offical189bot` → /start, share your phone number, send the **Gmail you use in Google Play**.
      Button: open the bot (`siteConfig.telegramUrl`). Illustration: chat bubbles.
   2. Join the Google Group with the **same Gmail**: button to `betaGroupUrl`. Illustration: a "Guruhga qo'shilish" button.
   3. Open the testing page (`betaOptInUrl`), press **"Become a tester" / "Testerga aylanish"**. Illustration: that button.
   4. Install from Google Play via the link on that page (closed-test apps may not appear in Play search).
      Illustration: an "O'rnatish" button under the 189 app tile.
   Then a "Ko'p uchraydigan muammolar" box: Play Store opened with a different Google account → "App not available"
   (switch account in Play Store); the link can take from a few minutes up to a few hours to start working after
   joining; do not press "Leave the program" — you would stop being a tester.
   Do not mention bonuses or amounts.
3. **APK section**: button "APK yuklab olish" (`apkUrl`, disabled when empty), then 3 steps with illustrations:
   download → allow "install unknown apps" for the browser when Android asks → install and open. Notes: Android/Play
   Protect may warn because the file is not from Google Play — that is expected for APKs; the APK does not update
   itself, come back to this page for a new version; after the Google Play release, switching to the Play version may
   require reinstalling. Android only; iPhone: App Store coming later (reuse `store` texts).
4. Small FAQ-like line: questions → Telegram bot.

### Wiring

- Metadata via `buildPageMetadata(locale, siteConfig.pages.install, …)`; `opengraph-image.tsx` for both locales
  (copy the legal-page pattern); a `netlify.toml` PNG rule like the other pages; `app/sitemap.ts` entry
  (priority 0.6, monthly).
- Link it from the home hero: next to `hero.comingSoon`, a link "O'rnatish yo'riqnomasi →" / "Как установить →".
- Terms must match the app and existing locale texts; uz uses `‘` (U+2018) like the rest of `uz.ts`.

## Done when

- [x] /install/ and /ru/install/ render, both locales complete, illustrations for every step
- [x] Changing only `siteConfig.googlePlayUrl` / `apkUrl` switches the buttons (checked by setting them locally, then reverted)
- [x] `pnpm typecheck && pnpm lint && pnpm seo` pass (SEO 100)
- [x] 390 px and desktop screenshots of both sections

Report back: changed files, commands run with results, open questions.

## Report (2026-12-04, Claude — dispatch exit 75, no external agent)

- Files: components/install/{install-page,illustrations}.tsx, app/(uz)/install/*, app/(ru)/ru/install/*, config/site.ts,
  locales/uz.ts + ru.ts, app/sitemap.ts, netlify.toml, components/sections/hero.tsx, and
  components/landing-page.tsx (one line: Hero now receives `locale` for the link — outside the listed scope).
- typecheck, lint: clean. seo:audit: 0 errors (1 old warning on /ru/delete-account/). Lighthouse (prelaunched Chrome,
  lhci's launcher times out here) on /install/ and /ru/install/: performance, accessibility, best-practices, SEO all 100.
- Config switch checked by building with googlePlayUrl + apkUrl set (beta section gone, APK link live), then reverted.
- Hero link shows only while the stores are not live (it sits inside the existing comingSoon line).
- Open: apkUrl is empty until an APK is published.

Status: done
