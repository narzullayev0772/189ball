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

Status: claude (no agent available, 2026-12-03 01:13)

Writer notes (2026-12-03, Claude, exit 75): uz 368 / ru 376 words; titles 50 / 52, descriptions 156 / 155.
overlap.mjs: 0.0% shared, longest run 0 words, uz and ru against all 3 sources. Note: gov.uz serves its Uzbek text
with odd letters (ö, ş, ğ) to this client, so the check against the two official pages is weaker; those pages are short lists.
