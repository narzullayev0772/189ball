# SEO log

Weekly watch (`seo` skill §5). Newest entry on top. The digest reports only changes from the previous entry.

## 2026-12-23 (weekly; the 20 December run did not happen)

**Change since 2026-12-13:** 40 → 42 sitemap URLs (1 new post, uz + ru, on 14 Dec; nothing since); still not indexed;
no ranking changes; one live post is out of date (see Problems).

**Indexed:** `site:189ball.uz` returns no pages from our domain (WebSearch, which may not fully support `site:`).
Search Console / Yandex Webmaster not checked (no browser or API key in the cloud session).

**Live site:** sitemap 200, 42 URLs, all 42 answer HTTP 200. `robots.txt`: `Allow: /`, sitemap listed.

**Rankings (WebSearch, top 10):**

| Query                                 | Us            | Top results                                                        |
| ------------------------------------- | ------------- | ------------------------------------------------------------------ |
| DTM ball hisoblash                    | not in top 10 | infoedu.uz (yo‘nalish pages); rest is DTM motorsport               |
| калькулятор баллов ДТМ                | not in top 10 | mentalaba.uz/ru/calculator; rest is Russian ЕГЭ                    |
| milliy sertifikat dekabr 2026 imtihon | not in top 10 | infoedu.uz (December slips), talimxabarlari.uz, gov.uz/uzbmb       |
| qishki ta'til 2026-2027               | not in top 10 | spot.uz, anhor.uz, daryo.uz, talimxabarlari.uz (all the new dates) |

**Competitors:** infoedu.uz has new pages for the December slips, the 2027 first-half exam schedules and the 18 January
start of term. We published nothing on these.

**Broken outbound links:** 54 unique blog source URLs checked, all 200. No textbook catalogue yet
(`content/textbooks/` does not exist), so nothing to check there.

**Problems:** `/blog/qishki-tatil-2026-2027/` (uz + ru) says 28 Dec – 10 Jan. Order No. 128 of 16 Dec changed the break
to 21 Dec – 17 Jan. **Fixes made:** corrected in PR #43, open for the owner; not live yet.

## 2026-12-13 (weekly)

**Change since 2026-12-06:** 24 → 40 sitemap URLs (8 new posts, uz + ru); still not indexed; no ranking changes.

**Indexed:** `site:189ball.uz` still returns no pages from our domain (WebSearch). Search Console / Yandex Webmaster
not checked (no browser or API key in the cloud session). IndexNow was sent after every live post. The 8 days of
manual deploys (Netlify not publishing `main`) delayed IndexNow for most of them.

**Live site:** sitemap 200, 40 URLs, all 40 answer HTTP 200. `robots.txt`: `Allow: /`, sitemap listed.

**Rankings (WebSearch, top 10):**

| Query                                 | Us            | Top results                                           |
| ------------------------------------- | ------------- | ----------------------------------------------------- |
| DTM ball hisoblash                    | not in top 10 | infoedu.uz (yo‘nalish pages); rest is DTM motorsport  |
| калькулятор баллов ДТМ                | not in top 10 | mentalaba.uz/ru/calculator; rest is Russian ЕГЭ       |
| milliy sertifikat dekabr 2026 imtihon | not in top 10 | gov.uz/uzbmb, infoedu.uz (per-subject pages), talimxabarlari.uz |
| qishki ta'til 2026-2027 (new)         | not in top 10 | anhor.uz, infoedu.uz, kursiv.media, talimxabarlari.uz |

**Competitors:** infoedu.uz now ranks its per-subject milliy sertifikat pages (`/milliy-sertifikat/<fan>`: ona-tili,
geografiya, huquqshunoslik, tarix) for the December exam queries: date, seats, fee in one place. Same proposal as last
week (needs the owner). oliygoh.uz has a 2027-abituriyent tag but no new admission rules since July.

**Broken outbound links:** 51 unique blog source URLs checked, all 200. No textbook catalogue yet
(`content/textbooks/` does not exist), so nothing to check there.

**Problems:** not indexed after 2 weeks. **Fixes made:** none needed (0 errors in the build audit all week).

## 2026-12-06 (weekly, first entry)

**Indexed:** `site:189ball.uz` returns no pages from our domain (WebSearch). Search Console / Yandex Webmaster not
checked (no browser or API key in the cloud session). Site is ~1 week old; IndexNow has been sent after every merge.

**Live site:** sitemap 200, 24 URLs, all 24 answer HTTP 200. `robots.txt`: `Allow: /`, sitemap listed.

**Rankings (WebSearch, top 10):**

| Query                                 | Us            | Top results                                             |
| ------------------------------------- | ------------- | ------------------------------------------------------- |
| DTM ball hisoblash                    | not in top 10 | infoedu.uz (yo‘nalish pages); rest is DTM motorsport    |
| калькулятор баллов ДТМ                | not in top 10 | mentalaba.uz/ru/calculator; rest is Russian ЕГЭ         |
| milliy sertifikat dekabr 2026 imtihon | not in top 10 | gov.uz/uzbmb, infoedu.uz, talimxabarlari.uz, oliygoh.uz |

**Competitors:** infoedu.uz has per-subject milliy sertifikat pages (`/milliy-sertifikat/<fan>`) and a statistics
page; mentalaba.uz has a "which university can I enter" calculator by score. Both are ideas for our own pages
(proposal only, needs the owner).

**Broken outbound links:** 24 unique blog source URLs checked, all 200. No textbook catalogue yet
(`content/textbooks/` does not exist), so nothing to check there.

**Problems:** not indexed yet. **Fixes made:** none needed.
