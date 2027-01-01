# Task: post — how the national certificate score is counted (Rasch model)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: milliy sertifikat ball qanday hisoblanadi / как считают баллы нацсертификата (plan #1, evergreen)
Scope (files it may touch): docs/tasks/notes/2027-01-01-rash-facts.md,
content/blog/{uz,ru}/milliy-sertifikat-ball-qanday-hisoblanadi.mdx,
content/social/telegram/milliy-sertifikat-ball-qanday-hisoblanadi.html,
content/blog/{uz,ru}/matematika-milliy-sertifikati-2027.mdx and fizika-milliy-sertifikati-2027.mdx (link to the new post),
content/blog/{uz,ru}/qishki-tatil-2026-2027.mdx (ministry, 28 December: no further extension is being discussed)
Out of scope: everything else; no new dependencies
Archetypes: blog Savol-javob, number hook (last 2: Raqamlarda, Javob-birinchi; last 3 hooks: question, contrast, situation).
Telegram Mif vs fakt, contrast hook (last 2: Eslatma, Savol; last 3 hooks: instruction, question, number).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160, 3–5 internal links
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2027-01-01; dispatch exit 75, no external agent)

## Review

Separate reviewer subagent, verdict "fix". Four must-fix points applied: no claim that other candidates can't affect a score, the appeal
periods start where BMBA counts them from, A+ is "more than 70" everywhere, the agency's Russian name. Optional points applied, except
replacing the chemistry source (already used in the chemistry post).
