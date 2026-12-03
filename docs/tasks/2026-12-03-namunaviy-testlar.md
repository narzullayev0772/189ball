# Task: post — BMBA published sample tasks for the national test system (December 2026)

Role: researcher → writer → reviewer
Skill: blog (the agent reads .claude/skills/blog/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-03-namunaviy-testlar-facts.md, content/blog/uz/milliy-test-namunaviy-topshiriqlar-2026.mdx, content/blog/ru/milliy-test-namunaviy-topshiriqlar-2026.mdx
Out of scope: everything else; no new dependencies
Sources to start from: https://gov.uz/oz/uzbmb/news/view/254277 (official), https://gov.uz/oz/uzbmb/sections/view/49500 (official page with the files), https://talimtelekanali.uz/uz/milliy-test-tizimi-boyicha-namunaviy-test-topshiriqlari-elon-qilindi-02-12-2026/ (news, model only; never copy)
Done when:

- [ ] Fact sheet: date published, which subjects, which languages, which subjects include a written part (yozma ish), where the files are; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, links the official page (no hosting of BMBA files), links /ball-hisoblash/ only if relevant
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: approved (reviewer: Claude, exit 75, 2026-12-03)

Writer notes (2026-12-03, Claude, exit 75): uz 368 / ru 376 words; titles 50 / 52, descriptions 156 / 155.
overlap.mjs: 0.0% shared, longest run 0 words, uz and ru against all 3 sources. Note: gov.uz serves its Uzbek text
with odd letters (ö, ş, ğ) to this client, so the check against the two official pages is weaker; those pages are short lists.

## Review

Verdict: **approved** (reviewer: Claude, exit 75, 2026-12-03). No edits made to the posts.

1. Scope: commit 8fbb52c touches only the 4 files in scope; working tree clean.
2. Content
   - Facts: every claim in uz and ru maps to the fact sheet (date 2026-11-30, 12 subjects, uz/kaa/ru, per-language
     split, kimyo + biologiya written work, 36 PDFs, page in "Milliy sertifikatlash tizimi"). Nothing about PDF contents
     (question count, time, scoring); the practice tips are generic. The exam it belongs to is left open, as the sheet says.
   - Spot-checked against the sources (curl, HTTP 200): news 254277 dated "2026-11-30 13:50:00", the subject list
     and the three languages match; page 49500 has 36 unique api-portal PDF links, "yozma ish" rows (uz/kaa), section
     "Milliy sertifikatlash tizimi", last updated 2026-11-18 19:53:47.
   - uz and ru state the same facts; ru uses "Агентство по оценке знаний и навыков" and "ДТМ" as in locales/ru.ts.
   - Uzbek apostrophes: 0 ASCII/modifier apostrophes, o‘/g‘ use U+2018, tutuq belgisi U+2019.
   - Title 50 / 52, description 156 / 155 chars; body 370 / 378 words. Only Markdown, a GFM table, <Lead>, <AppCta />.
   - Sources: frontmatter lists all 3 (rendered by components/blog/blog-post.tsx); BMBA files linked, not hosted (§3).
   - overlap.mjs, uz and ru against all 3 URLs: 0.0% shared, longest run 0 words (exit 0).
3. Code: `pnpm typecheck` ok, `pnpm lint` ok, `pnpm build` ok (both /blog/… and /ru/blog/… plus og.png built),
   `pnpm seo` ok (audit 16 pages, 0 errors, 1 old warning on /ru/delete-account/; Lighthouse assertions passed).
   Internal links resolve: out/blog/milliy-sertifikat-dekabr-2026/, out/ru/blog/…, out/ball-hisoblash/, out/ru/ball-hisoblash/.

Notes (not blocking):
- Fact sheet calls BMBA "under the Ministry of Higher Education, Science and Innovation"; gov.uz now names it
  "Ta'lim va ilm fan vazirligi huzuridagi". The posts don't mention the ministry, so nothing to fix in them.
- Pre-existing SEO warning: /ru/delete-account/ description 61 chars (outside this task).
