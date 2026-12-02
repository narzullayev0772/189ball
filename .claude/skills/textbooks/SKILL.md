---
name: textbooks
description: Find school textbooks (darsliklar, grades 1–11, uz and ru) and other study files (PDF, EPUB, DJVU) for each DTM subject, check their source and licence, and add them to the catalogue behind the subject pages on 189ball.uz so people can find and download them. Use when the owner says "add books", "darsliklar", "subject page books", or before a new school year.
---

# Textbooks catalogue for subject pages

Read `docs/content/rules.md` first. §3 decides whether we may host a file or only link to it.

## Goal

Each subject page (`/fanlar/<subject>/`, subject codes from 189-server `prisma/seeds/subjects.ts`) shows
the textbooks for that subject by grade and language, with a **download** button, a short own-words description
and a link to 189 tests on the same subject. These pages should rank for searches like "9-sinf fizika darslik pdf".

## 1. Find books

1. **Official first:** eduportal.uz and uzedu.uz (Ministry of Preschool and School Education), where textbooks are
   published free for each school year. Use the edition for the **current school year**.
2. Open-licence material (CC, public domain) for extra study files, e.g. olympiad or SAT prep. Record the licence.
3. Mirror sites (oliygoh.uz, infoedu.uz, Telegram bots) are only for **finding** a book's title. Always trace it back
   to the official file; never take the file from a mirror.

## 2. Check each file

- Open the official URL. Does it download? What format (PDF, EPUB, DJVU), size, page count?
- Title, grade, subject, language, authors, publisher, year, from the file's title page, not from a mirror.
- Licence per rules §3: `official-free`, `open`, `unknown` or `restricted`.

## 3. Write the catalogue entry

`content/textbooks/catalog.json`, one entry per file:

```json
{
  "id": "fizika-9-uz-2026",
  "subject": "fizika",
  "grade": 9,
  "lang": "uz",
  "title": "Fizika. 9-sinf",
  "authors": ["…"],
  "publisher": "…",
  "year": 2026,
  "schoolYear": "2026-2027",
  "format": "pdf",
  "sizeMb": 12.4,
  "pages": 208,
  "sourceName": "eduportal.uz",
  "sourceUrl": "https://…",
  "license": "official-free",
  "mirror": false,
  "summary": {
    "uz": "2–3 sentences in our own words: what the book covers",
    "ru": "…"
  },
  "checkedAt": "2026-12-02"
}
```

- `mirror: true` (we host the file under `public/files/textbooks/<id>.<ext>`) **only** with `license: "open"`, or
  `official-free` plus written OK from the owner. Otherwise the download button is the `sourceUrl`.
- Files over ~15 MB go to object storage, not the git repo (Netlify and git both suffer). Ask the owner where.
- The `summary` follows rules §1: our own words, no copying the book's preface.

## 4. Re-check

Official links move every school year. On each run, re-open every `sourceUrl`. If a link is dead, find the new URL
or mark it `"status": "broken"` so the page hides the button. Update `checkedAt`.

## 5. Site support (one-time, not done yet)

`/fanlar/[subject]/` (+ `/ru/`): subject intro, books by grade/language (`Book` JSON-LD with `bookFormat`,
`inLanguage`, `url`), links to tests, the calculator and related blog posts, `BreadcrumbList`, sitemap entries.
Hand it to the `orchestrate` skill as a task.
