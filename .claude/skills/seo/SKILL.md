---
name: seo
description: Keep 189ball.uz visible in Google, Yandex and Bing - audit the built site, fix SEO issues, plan new pages from search demand, submit new URLs, and watch rankings and indexing over time. Use when the owner says "SEO", "search", "Google", "Yandex", "why don't we rank", "is the page indexed", after publishing new pages, and on the weekly check.
---

# SEO: audit → fix → submit → watch

The site is a static Next export (`out/`), uz at `/`, ru at `/ru/`. Every page must exist in both languages.

## 1. Audit (every run, and before every merge that adds pages)

```bash
pnpm build && node .claude/skills/seo/scripts/audit.mjs out
```

The script checks each page: one `<h1>`, title ≤ 65 chars, description 70–170, canonical = own URL, `lang`,
hreflang uz/ru/x-default, `og:title`/`og:image` (and that the image has a PNG rule in `netlify.toml`),
JSON-LD parses, `<img>` alt, robots.txt, and that sitemap ↔ built pages match both ways.
**Errors block the merge; fix warnings when cheap.**

Then by hand, for pages changed in this run:

- Phone screenshot (Playwright, 390 px): content readable, no horizontal scroll.
- Lighthouse when Chrome is available (`/opt/pw-browsers/chromium`):
  `npx lighthouse http://localhost:<port>/ --only-categories=seo,performance --chrome-flags="--headless --no-sandbox"`.
  Aim for SEO 100, performance ≥ 90 on mobile.
- Validate new JSON-LD types against https://validator.schema.org.

## 2. Fix — the house rules for every page

- Metadata through `lib/metadata.ts` (`buildMetadata` for home, `buildPageMetadata` for everything else). Never
  hand-write `<head>` tags.
- Every new route: add it to `app/sitemap.ts`, give it an `opengraph-image.tsx` (see `app/(uz)/ball-hisoblash/`) **and** a
  `netlify.toml` Content-Type rule for that path, and link it from at least one existing page (no orphan pages).
- Title: the main search phrase first, ≤ 60 chars before ` — 189`. Description: a real answer, 120–160 chars.
- One `h1` with the main phrase; `h2`s phrased as the questions people search.
- JSON-LD fitting the page: `BreadcrumbList` always; `BlogPosting`, `Book`, `Course`/`LearningResource`,
  `WebApplication` as relevant. `FAQPage` gives no Google rich result any more (keep it for Yandex/Bing; it is cheap).
- Only real data (`docs/content/rules.md`). Thin, templated pages hurt the whole site: a page goes live only when it
  has something a searcher can use (a tool, a book list, a plan, a real answer).

## 3. Plan new pages from demand

1. List candidate queries for abituriyents, pupils, parents and teachers in uz **and** ru
   (e.g. "DTM ball hisoblash", "9-sinf fizika darslik pdf", "taqvim-tematik reja 2026-2027", "калькулятор баллов ДТМ").
2. Check demand and competitors with WebSearch, and with Google Search Console / Yandex Wordstat data when the owner
   shares it. Note who ranks top 3 and what their page offers.
3. Propose pages to the owner as a table: query → page → data we have → competitor → effort. Build only approved
   ones, through the `orchestrate` skill. Content goes through `blog`, `textbooks` or `teacher-plans`.

## 4. Submit after publishing

- Sitemap is at `https://189ball.uz/sitemap.xml`; it is listed in robots.txt.
- **IndexNow** (Bing, Yandex) for new or changed URLs. The key file is in `public/` (the `.txt` file named after the key):
  ```bash
  KEY=$(basename public/*.txt .txt)
  curl -s -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' \
    -d "{\"host\":\"189ball.uz\",\"key\":\"$KEY\",\"urlList\":[\"https://189ball.uz/<path>/\"]}"
  ```
  Done for new posts by the autopilot after each merge (`scripts/social/announce.mjs`). By hand only for URLs that are live (HTTP 200).
- Google has no ping API for normal pages: the sitemap plus Search Console "Request indexing" (the owner does this) is enough.

## 5. Watch (weekly; can run as a scheduled task)

| Check                       | How                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| Indexed?                    | Search Console "Pages" report (`browser` skill, from a desktop session). WebSearch `site:` is **not** proof: it showed nothing while 27 pages were indexed |
| Rankings for target queries | WebSearch the query list from step 3; record our position (or "not in top 10")                  |
| Live site healthy           | `curl -sI` each sitemap URL → 200; `robots.txt` not blocking; canonical tags unchanged          |
| Competitors                 | New pages from the top-3 sites for our queries                                                  |
| Broken outbound links       | Textbook and blog source URLs still load (they move every school year)                          |

Append each run to `docs/seo/log.md`: date, indexed count, query → position table, problems found, fixes made.
Compare with the previous entry and report **changes** to the owner, not the whole table.

## 6. Control what is public

- Pages that must not be indexed (drafts, previews): `robots: { index: false }` in their metadata, and keep them
  out of the sitemap. Never block CSS/JS in robots.txt.
- Remove a page: delete it, remove it from the sitemap, and ask the owner to use Search Console's removal tool
  if it must vanish fast. A moved page needs a redirect in `netlify.toml` (`[[redirects]]`, status 301).
- Never publish personal data (user names, phone numbers) in pages or JSON-LD. Example names in app screenshots
  are illustrative (see `locales/uz.ts` `phone`).
- Search engine accounts (Search Console, Yandex Webmaster, Bing Webmaster) are the owner's. This skill reads
  exports or API data the owner provides; it never asks for passwords.
