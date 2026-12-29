# Task: post — biology national certificate 2027

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: biologiya milliy sertifikat 2027 / нацсертификат по биологии 2027 (plan #1, evergreen)
Scope (files it may touch): docs/tasks/notes/2026-12-29-biologiya-facts.md,
content/blog/{uz,ru}/biologiya-milliy-sertifikati-2027.mdx, content/social/telegram/biologiya-milliy-sertifikati-2027.html,
content/blog/{uz,ru}/milliy-sertifikat-2027-jadvali.mdx (January language sign-up is over; link to the new post),
content/blog/{uz,ru}/fizika-milliy-sertifikati-2027.mdx (sign-up is open now)
Out of scope: everything else; no new dependencies
Archetypes: blog Vaziyat, situation hook (last 2: Taqvim, Qadam-baqadam). Telegram Savol, question hook
(last 2: Raqam, Mini-vaziyat; last 3 hooks: number, situation, contrast).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160, 3–5 internal links
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2026-12-29; dispatch exit 75, no external agent)

## Review

Separate reviewer subagent, verdict "fix", all seven points applied: the schedule post forgot the January language exam, two
sentences were over the gate's limit, the medicine example rested on a page nobody could open (cut with its source), a wrong
Russian word for "earlier grades", three wording fixes.
