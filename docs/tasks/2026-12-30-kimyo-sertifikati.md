# Task: post — chemistry national certificate 2027

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: kimyo milliy sertifikat 2027 / нацсертификат по химии 2027 (plan #1, evergreen)
Scope (files it may touch): docs/tasks/notes/2026-12-30-kimyo-facts.md,
content/blog/{uz,ru}/kimyo-milliy-sertifikati-2027.mdx, content/social/telegram/kimyo-milliy-sertifikati-2027.html,
content/blog/{uz,ru}/biologiya-milliy-sertifikati-2027.mdx (link to the new post),
content/blog/{uz,ru}/milliy-sertifikat-2027-jadvali.mdx (link; the 29 December payment day is over),
content/blog/{uz,ru}/boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija.mdx and its Telegram text (results expected 6–7 January)
Out of scope: everything else; no new dependencies
Archetypes: blog Javob-birinchi, contrast hook (last 2: Vaziyat, Taqvim; last 3 hooks: situation, number, deadline).
Telegram Eslatma, direct-instruction hook (last 2: Savol, Raqam; last 3 hooks: question, number, situation).
Must differ from the biology post: the angle is time (100 minutes for 40 tasks, 80 for 3) and a worked written solution.
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160, 3–5 internal links
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: claude (no agent available, 2026-12-30 01:14)

## Review

Separate reviewer subagent, verdict "fix". Three must-fix points applied: an unsourced "may shift by a day or two" in the
teachers' post, the removal rule covers books and tables too (not only a calculator), BMBA is named where it first appears.
All optional points applied (worked example explained step by step, link to the voice chat, "curriculum" in the biology post).
