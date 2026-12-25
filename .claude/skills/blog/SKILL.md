---
name: blog
description: Research a topic for abituriyents, pupils or teachers (DTM news, admission dates, exam rules, study tips, school-year news) from open sources such as kun.uz, uzbmb.uz, uzedu.uz and Telegram channels, then write an original summary post for 189ball.uz in uz + ru as MDX (Markdown, LaTeX math allowed). Use when the owner says "write a post", "blog", "yangilik", "summarise the news about…", or for the weekly news round-up.
---

# Blog: research → own summary → MDX post

Read `docs/content/rules.md` first. The core rule: **we summarise in our own words and link the source; we never copy.**

## 1. Pick the topic

- From the owner's request, or a **news round-up**: the latest items from the sources below that matter to
  abituriyents, school pupils or teachers. Skip politics, crime and anything not about education.
- **About 7 posts in 10 are evergreen**: a page people search for all year (one subject's certificate, how the score is
  counted, school quarters and holidays, documents for admission). About 3 in 10 are news, and only news that changes
  a date, a rule or a step for our reader. News traffic is gone in a week; evergreen pages keep working.
- **One post = one search query.** Write the query down first ("matematika milliy sertifikat 2027"), and put it in the
  title, the first paragraph and the slug. If an existing post already answers it, improve that post.
- Choose by demand: `automation/plan.md`, then the queries in the latest `docs/seo/log.md` entry.
- **Updating an old post counts as the day's work** when its facts, title or answer got stale. Set `updated:`.
- **The title is the reader's problem, as they would type it into Google** (owner, 2026-12-25): "Milliy sertifikat
  natijasini qayerdan ko‘rish mumkin?", not "Milliy sertifikat natijalari chiqdi: noyabr 2026". The first line answers
  that question, or, when there is no short answer, asks it in more detail. Model: `milliy-sertifikat-natijalari-noyabr-2026`.
- Check `content/blog/` so we don't write about the same thing twice. Update the old post instead (`updated:` field).

## 2. Research

Sources in order of trust (official first):

| Kind                            | Where                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Exams, admission, results       | uzbmb.uz, gov.uz/uzbmb, my.uzbmb.uz announcements                                                      |
| Schools, textbooks, school year | uzedu.uz, eduportal.uz                                                                                 |
| Laws, decrees                   | lex.uz                                                                                                 |
| News                            | kun.uz (RSS `https://kun.uz/news/rss`), daryo.uz, gazeta.uz, uza.uz                                    |
| Education news (model source)   | talimtelekanali.uz: newest posts first in `https://talimtelekanali.uz/sitemap.xml` (`/uz/` URLs)       |
| Telegram                        | public channels via `https://t.me/s/<channel>` (web preview); list kept in `content/blog/sources.json` |

- Use WebSearch/WebFetch (or a research subagent per source, see the `orchestrate` skill) to read each source.
- Collect **facts only** into a scratch note: date, number, rule, who said it, URL. Every fact needs a URL.
- A fact found only on a news site, when an official source should exist, gets "according to <site>" or is dropped.
- **talimtelekanali.uz is our model, not our text.** Use it for which education topics matter this week and how a
  clear news post is shaped (headline with the date or deadline, the key fact in the first lines, a short "what to do"
  part). Never copy its sentences, headings, order or images (rules §1). Its `/go/`, `/hamkor/`, `/*/yuklash/` and
  `/*/search/` paths are off-limits (its robots.txt). Its facts are second-hand like any news site.

## 3. Write

**First read the `copywriting` skill** (`.claude/skills/copywriting/SKILL.md`): pick an archetype and hook that differ
from the last posts. The skeleton below is the file format, not the shape every post must take.

File: `content/blog/<locale>/<slug>.mdx` for `uz` and `ru`. Same `slug` (Latin, kebab-case, from the uz title).

```mdx
---
title: "…" # ≤ 60 characters, the main search phrase first
description: "…" # 120–160 characters, a real summary, not a teaser
date: 2026-12-02
updated: 2026-12-02
tags: [dtm, qabul] # from content/blog/tags.json, add new ones there
audience: abituriyent # abituriyent | oquvchi | oqituvchi | ota-ona
sources:
  - { name: "BMBA", url: "https://…" }
  - { name: "Kun.uz", url: "https://…" }
---

<Lead>Optional: the news and why it matters, in plain sentences, not an abstract.</Lead>

Prose paragraphs that tell what happened and what it means for this reader (copywriting §1a).

## …(0–4 clear headings, only where the topic changes)

$$
\text{Ball} = 1{,}1 \cdot m + 3{,}1 \cdot a + 2{,}1 \cdot b
$$

<AppCta /> {/* link to the app / calculator, once per post */}
```

Do not add a "Manbalar" list to the body: the page builds it from `sources:`.

Writing rules:

- **Readable prose first (copywriting §1a, owner 2026-12-11: posts read as AI-written).** The archetype sets the angle
  and order; the text is connected, plainly written prose, with tables, lists and headings within the copywriting limits.
- 300–900 words. The reader knows the answer by the end of the first or second paragraph.
- Our own structure and wording (rules §1). Don't follow the source's paragraph order.
- Math in LaTeX (`$…$` inline, `$$…$$` block). Write plain Markdown when no component is needed (`.md` is fine).
- **3–5 internal links** inside sentences where they help: `/ball-hisoblash/` and related posts (ru links get `/ru/`).
  When a new post is the better answer, also link to it from 1–2 older posts.
- ru: translate **our** uz text, adapting phrasing for Russian-speaking readers.
- Telegram: write `content/social/telegram/<slug>.html` in the same PR (copywriting §3). The gate fails without it.
- Printable version (rare, e.g. a formula sheet): also write `content/blog/<locale>/<slug>.tex` and build the PDF with
  `latexmk -pdf` if it's installed; otherwise tell the owner.

## 4. Self-check before handing over

- [ ] One search query chosen; it is in the title, first paragraph and slug; 3–5 internal links
- [ ] No sentence copied (compare against each source; rules §1)
- [ ] Every number/date has a source in `sources:`
- [ ] uz and ru both exist, same slug, same facts
- [ ] copywriting §5 self-check passes (archetype rotated, Telegram text written, AI tells cut)
- [ ] Title ≤ 60, description 120–160 characters
- [ ] `pnpm build` passes (once the blog route exists; until then validate the frontmatter by hand)

## 5. Hand over

Commit and publish through the `autopilot` skill (pull request; the session runs the gates, including the copy check,
then merges). In `draft` mode the PR stays open for the owner. IndexNow and Telegram follow after the merge (`announce.mjs`).

## What a post may contain (enforced by the build)

Markdown, GFM tables, LaTeX math, `<Lead>…</Lead>`, `<AppCta />` and `{/* comments */}`. Nothing else: no `import`,
no `{expressions}`, no other tags or components. `lib/blog/mdx.tsx` fails the build otherwise, so the gates (and Netlify) block the post.
Pages: `/blog/<slug>/` and `/ru/blog/<slug>/` (only slugs that exist in both languages are published), RSS at
`/blog/rss.xml`, each post gets its own `og.png`.
