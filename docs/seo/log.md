# SEO log

Weekly watch (`seo` skill §5). Newest entry on top. The digest reports only changes from the previous entry.

## 2026-12-27 (weekly)

**Change since 2026-12-23:** 42 → 52 sitemap URLs; no ranking changes; nothing broken on our side.

**Indexed:** not checked. It needs Search Console, which this cloud session can't open. Last known (24 December): 27 indexed,
15 not. WebSearch `site:` is not used any more, it was wrong before.

**Live site:** sitemap 200, 52 URLs, all 52 answer HTTP 200 with their own canonical and no `noindex`. `robots.txt`: `Allow: /`,
sitemap listed.

**Rankings (WebSearch, about the top 10; it is US-based, so only a rough signal):**

| Query                              | Us       | Top results                                                       |
| ---------------------------------- | -------- | ----------------------------------------------------------------- |
| DTM ball hisoblash                 | not seen | infoedu.uz (yo‘nalish pages); rest is DTM motorsport              |
| калькулятор баллов ДТМ             | not seen | mentalaba.uz/ru/calculator; rest is Russian ЕГЭ                   |
| qishki ta'til 2026-2027            | not seen | spot.uz, anhor.uz, daryo.uz, talimxabarlari.uz                    |
| fizika milliy sertifikat 2027 (new) | not seen | infoedu.uz (3 pages), gov.uz/uzbmb, oliygoh.uz, talimxabarlari.uz |
| milliy sertifikat 2027 jadvali … biologiya kimyo (new) | not seen | infoedu.uz, talimxabarlari.uz, oliygoh.uz, gov.uz/uzbmb |
| школьные каникулы … весенние каникулы (new) | not seen | daryo.uz, talimxabarlari.uz, afisha.uz, anhor.uz: only spring 2026 |

"milliy sertifikat dekabr 2026 imtihon" was not repeated this week.

**Competitors:** for the spring break in Russian, no result found had the 2027 dates, so the school-year calendar post has an
opening. infoedu.uz has a general page, a subject page and a practice page for physics. infoedu.uz is blocked in this session, so its pages
were seen only in search results.

**Outbound links:** 76 unique blog source URLs checked: 65 answer 200. The other 11, all on gov.uz, answer 403 to this session
(gov.uz's own server refuses it), so they are **unverified**, not known to be broken. No textbook catalogue yet
(`content/textbooks/` does not exist), so nothing to check there.

**Problems:** none confirmed. **Fixes made:** none needed.

## 2026-12-24 (Search Console, owner's desktop session)

**Correction:** the earlier entries say the site is not indexed. That came from WebSearch `site:` and is wrong. Search Console
shows **27 pages indexed, 15 not**: 14 "Discovered – currently not indexed" (Google knows them but has not crawled them) and
1 "Crawled – currently not indexed". The sitemap is read successfully (22 December, 42 pages).

**Performance, last 3 months:** 8 clicks, 653 impressions, CTR 1.2%, average position 6.6.

| Page                                              | Impressions |
| ------------------------------------------------- | ----------- |
| /                                                 | 215         |
| /ru/blog/qishki-tatil-2026-2027/                  | 153         |
| /ru/blog/milliy-sertifikat-natijalari-noyabr-2026/ | 125 (0 clicks) |
| /blog/qishki-tatil-2026-2027/                     | 70          |

**Queries:** "189" 69, "qishki dam olish kunlari" 16, "189 ball" 11, "dtm 189 ball test" 8, plus many Russian queries about when
the school quarters end and the spring break starts. Topics from these are in `automation/plan.md`.

**Not indexed and important:** both calculator pages, `/ru/`, `/install/`, `189-ball-qanday-olinadi`.

**Indexing requested today (7):** /ball-hisoblash/, /ru/, /ru/ball-hisoblash/, /install/, /blog/189-ball-qanday-olinadi/,
/blog/milliy-sertifikat-2027-jadvali/, /blog/oqishni-kochirish-yanvar-2027/.

**Fixes made:** calculator and blog links in the header of every inner page, "read next" links under every post, the source list no
longer shown twice, the post's app button now leads to `/install/`.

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
