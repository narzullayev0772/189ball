# Task: first blog post — how the DTM score is calculated, with official sources

Role: researcher → writer → reviewer
Skill: blog (the agent reads .claude/skills/blog/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-02-first-post-facts.md, content/blog/uz/dtm-ball-hisoblash-formulasi.mdx, content/blog/ru/dtm-ball-hisoblash-formulasi.mdx
Out of scope: everything else; no new dependencies
Done when:

- [ ] Fact sheet: the DTM scoring rule (questions per block, points per answer, 189 max), the 2026 test dates and result date, each with an official URL (uzbmb.uz / gov.uz/uzbmb / lex.uz) where one exists
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, links /ball-hisoblash/
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: approved (reviewer round 2) + lead verification done, 2026-12-02

Writer round 2 (2026-12-02): review items 1, 2, 3, 5 applied to uz + ru. Item 2: lead now states only what the ministry
page says (5 subjects, 90 questions, max 189 for 2026/2027); Anhor.uz not added. Item 3: mandat date attributed to Spot.uz,
Spot.uz URL added to `sources:` in both posts. Item 4 (opening official pages) still open, for the lead/researcher.

Writer notes (2026-12-02):

- overlap.mjs NOT run: the writer session had no shell tool. Reviewer must run it against every `sources:` URL.
- No source page was opened by researcher or writer (fact sheet is from search snippets). Reviewer should open
  uzbmb.uz scoring page, gov.uz/edu 142572 and gov.uz/uzbmb 206510 (confirms 15 Aug mandat date) before publishing.
- content/blog/tags.json does not exist; used tags [dtm, qabul] from the skill template.
- Question for researcher: an official (BMBA) source for the 14–23 July 2026 test dates; until then attributed to Gazeta.uz.

## Review

Reviewer, 2026-12-02. Verdict: **changes requested** (back to writer; item 3 also needs the researcher).

Commands run:

- `pnpm typecheck` pass; `pnpm lint` pass; `pnpm build` pass (MDX guard ok, both locales built at /blog/ and /ru/blog/);
  `pnpm seo` pass; `node .claude/skills/seo/scripts/audit.mjs out` 0 errors, 1 warning (/ru/delete-account/, not this task).
- `node scripts/content/overlap.mjs content/blog/uz/dtm-ball-hisoblash-formulasi.mdx <url>` for all 9 `sources:` URLs:
  **not checkable here (network)**, every one failed with ENOTFOUND (uzbmb.uz, gov.uz, gazeta.uz, kun.uz, yuz.uz,
  talimxabarlari.uz). Not counted as a pass; CI must run it.
- Fact spot-check (WebFetch uzbmb.uz scoring page, gov.uz/uzbmb 206510): **not checkable here (network)**, ENOTFOUND.
  No source page has been opened by anyone on this task (researcher, writer, reviewer).

Checked and fine:

- Title 45 (uz) / 42 (ru) chars; description 143 (uz) / 131 (ru); body about 460 / 494 words (counted with node).
- uz: 54 o‘/g‘ with U+2018, no ASCII ' or ʻ; tutuq is U+2019.
- Worked example: 8+7+9 = 24; 24×1,1 = 26,4; 22×3,1 = 68,2; 18×2,1 = 37,8; sum 132,4. Max 33+93+63 = 189. Correct.
- Every number/date in both posts matches the fact sheet. Gazeta.uz (14–23 July, 08:00/15:00), Kun.uz (25 July–8 Aug),
  Yuz.uz/Talim xabarlari (68,0 / 56,7) are attributed. Nothing from "Unconfirmed" (677,907, 12,997, super-contract) used.
- Sources list renders from frontmatter as "Manbalar" / "Источники" (components/blog/blog-post.tsx), so rules §1 is met
  without a body list. /ball-hisoblash/ and /ru/ball-hisoblash/ links resolve. No §3 licence questions (no downloads).
- Scope: the three task files are the only files for this task. The working tree also holds uncommitted blog-infrastructure
  changes (app/*/blog, components/blog, lib/blog, locales, package.json, ...) that no task file here covers; lead,
  keep them out of this task's PR or give them their own task and review.

Changes requested:

1. ru: replace Latin "DTM" with "ДТМ" as in locales/ru.ts (title line 2, description line 3, lead line 21, headings
   lines 24 and 37). Also follow locales/ru.ts for the agency: it says "Агентство по оценке знаний и навыков", the post
   says Latin "BMBA"; spell it out on first mention (abbreviation after, if any). Translate the first ru `sources:` name
   (still Uzbek: "BMBA — test topshiriqlari soni va baholash mezoni").
2. Lead, uz + ru: "Oliy ta’lim vazirligi ma’lumotiga ko‘ra ... mezonlar o‘zgarmagan" / "По данным Министерства ... не
   изменились". The fact sheet ties gov.uz/edu 142572 only to "90 questions, 5 subjects, 189 max" for 2026/2027; "same
   as previous year" comes from Anhor.uz (news), which is not in `sources:`. Either state only what the ministry said
   (90/5/189 apply to 2026/2027), or attribute "unchanged" to Anhor.uz and add it to `sources:`.
3. Mandat date 15 August 2026 (uz + ru) is stated as fact with no attribution, but the fact sheet's "Unconfirmed" section
   says one summary did not show it and 206510 must be opened to confirm. Researcher: open gov.uz/uzbmb 206510 and confirm
   date plus mandat.uzbmb.uz / my.uzbmb.uz. Until confirmed, attribute it ("Spot.uz xabariga ko‘ra" / "по сообщению
   Spot.uz") and add the Spot.uz URL to `sources:`.
4. Before publish, someone with network access to uzbmb.uz and gov.uz must open the official pages and confirm at least
   the scoring table (uzbmb.uz scoring page) and item 3; record the result in the fact sheet. Rules §2: unconfirmed facts
   get cut. This sandbox cannot do it; gov.uz and uzbmb.uz must be allowed in the network settings, or done in CI/another session.
5. Minor, uz + ru "2027" section: "rasmiy e’lon yo‘q" / "официальных объявлений ... нет" claims more than the fact sheet
   ("none found"). Say "we have not found any" ("topilmadi" / "мы не нашли").

Not blocking, for the lead: the copy check (overlap.mjs) is still unrun against every source; the PR must not merge
until CI runs it with network and it passes.

## Review (round 2)

Reviewer, 2026-12-02. Verdict: **approved**, with the conditions below for the lead. As the coordinator asked, item 4
(opening the official pages) was left to the lead and not judged here.

Commands run:

- `pnpm build` passes (both locales of the post built); `pnpm typecheck` passes; `pnpm lint` passes;
  `node .claude/skills/seo/scripts/audit.mjs out` gives 0 errors and 1 warning (/ru/delete-account/, not this task).
- `node scripts/content/overlap.mjs ... https://www.spot.uz/oz/2026/08/15/mandat-26/`: **not checkable here (network)**,
  ENOTFOUND www.spot.uz. Same for all 9 earlier sources in round 1. Not counted as a pass.

Round-1 items:

1. Done. ru has 0 Latin "DTM" and 5 "ДТМ" (title, description, lead, two headings); 0 "BMBA". The agency is written
   "Агентство по оценке знаний и навыков" as in locales/ru.ts, and every ru `sources:` name is in Russian.
2. Done. The lead (uz + ru) now gives the ministry only 5 subjects / 90 questions / 189 max for 2026/2027, which matches
   the fact sheet line for gov.uz/edu 142572. "Unchanged" is no longer credited to the ministry.
3. Done. The 15 August 2026 mandat date is credited to Spot.uz in both posts. The Spot.uz URL is in `sources:` (uz + ru)
   and in the fact sheet (§2, line 29).
4. Left to the lead (see the conditions below).
5. Done. "rasmiy e’lon topilmadi" / "мы не нашли".

Re-checked: titles are 45 / 42 characters and descriptions 143 / 131 (counted with node); the bodies are about 473 / 516
words. The uz post has 54 o‘/g‘ written with U+2018 and no wrong apostrophes. The example arithmetic is unchanged and
correct. uz and ru state the same facts, and every number/date is still in the fact sheet with the same value.

Conditions for the lead before merge:

- Item 4: someone with network access opens uzbmb.uz (scoring page) and gov.uz/uzbmb 206510 and records the result in
  the fact sheet. The mandat.uzbmb.uz / my.uzbmb.uz sentence rests on 206510 alone. The Spot.uz support for 15 August is
  the date in the URL only (from a search snippet).
- CI must run overlap.mjs against all 10 sources with network and pass.
- The uncommitted blog-infrastructure changes outside this task's scope (see round 1) stay out of this task's PR.

## Lead (2026-12-02)

- Opened the official pages (see the fact sheet): scoring and the 15 August date confirmed.
- Cut the 3-hour and certificate claims (only on uzbmb.uz, unreachable); removed the uzbmb.uz and Spot.uz sources.
- Copy check: 0.0% shared and 0-word longest run against all 7 remaining sources, uz and ru.
