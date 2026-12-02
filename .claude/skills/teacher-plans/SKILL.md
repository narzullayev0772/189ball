---
name: teacher-plans
description: Prepare teachers' calendar-thematic plans (taqvim-tematik rejalar / календарно-тематическое планирование) for each subject and grade for the school year, publish them on 189ball.uz at the start of the school year, and keep the "this week" view current all year. Use when the owner says "teacher plans", "o‘qituvchilar uchun reja", "taqvim-tematik reja", at the start of a school year (August–September), and for the weekly/quarterly check.
---

# Teacher plans for the school year

Read `docs/content/rules.md` first. Teachers trust these pages for their lessons, so **accuracy beats coverage**:
a plan we can't confirm against an official source is not published.

## When to run

| When                         | What                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| August, before 2 September   | Build plans for the new school year (step 1–4). Publish when the official plans are out.     |
| Weekly, Monday               | Check that "this week" pages show the right topic (holidays and quarter breaks shift weeks). |
| Each quarter start           | Re-check the official site for corrections; fix and note the date.                           |
| On any ministry announcement | Update the calendar (holidays, moved quarters) and the affected weeks.                       |

## 1. Sources

- **Official plans and the school-year calendar**: uzedu.uz / eduportal.uz (Ministry of Preschool and School
  Education) and the Republican Education Centre (RTM). These are official documents: we may restate them
  (rules §1) but always link the original.
- School-year calendar: start date, quarters, holidays, from the ministry's order for that year. Never guess dates.
- Textbook per plan: link the catalogue entry from the `textbooks` skill (same subject, grade, language, school year).

## 2. Data

`content/plans/<schoolYear>/calendar.json` with the quarters and holidays:

```json
{
  "schoolYear": "2026-2027",
  "start": "2026-09-02",
  "quarters": [{ "n": 1, "from": "2026-09-02", "to": "2026-11-04" }],
  "holidays": [
    {
      "from": "2026-11-05",
      "to": "2026-11-11",
      "name": { "uz": "Kuzgi ta’til", "ru": "Осенние каникулы" }
    }
  ],
  "source": "https://…"
}
```

`content/plans/<schoolYear>/<subject>-<grade>-<lang>.json`, one lesson per row in the official order:

```json
{
  "subject": "fizika",
  "grade": 9,
  "lang": "uz",
  "schoolYear": "2026-2027",
  "hoursPerWeek": 2,
  "textbookId": "fizika-9-uz-2026",
  "source": "https://…",
  "checkedAt": "2026-12-02",
  "lessons": [
    { "n": 1, "quarter": 1, "topic": "…", "hours": 1, "pages": "5–9" }
  ]
}
```

The dates of each lesson are **computed** from `calendar.json` + `hoursPerWeek` (skip holidays), not typed in, so a
calendar change moves every plan at once. Weekday-based timetables differ by school, so show **weeks**, not exact days.

## 3. Formats teachers can download

- Web page (searchable, the main thing for SEO).
- Printable PDF built from LaTeX: generate `<subject>-<grade>-<lang>.tex` (a `longtable` with week, topic, hours,
  pages) and build with `latexmk -pdf`. Ask the owner before adding a LaTeX toolchain to the build.
- Optional: `.docx`/`.xlsx` export, because teachers often edit plans in Word/Excel.

## 4. Pages (site support, one-time, not done yet)

- `/oqituvchilar/` (+ `/ru/uchitelyam/` or the same slug): pick subject and grade.
- `/oqituvchilar/<subject>/<grade>/`: the whole year by quarter, **"Bu hafta" (this week) highlighted** and scrolled into
  view. The site is static, so the current week is computed in the browser from today's date and `calendar.json`.
  Before the school year starts, show "Yangi o‘quv yili <start date>" and week 1.
- Each lesson links the textbook pages and, where they exist, 189 tests or blog posts on that topic.
- JSON-LD: `Course` / `LearningResource` with `educationalLevel`, `BreadcrumbList`; sitemap entries.

Hand the site work to the `orchestrate` skill as a task.

## 5. Self-check

- [ ] Every plan has an official `source` and `checkedAt`
- [ ] Lesson count × hours matches the official total for the year
- [ ] The computed calendar has no lessons inside holidays
- [ ] uz and ru both exist where the official plan exists in both languages
