# Task: post — physics national certificate 2027

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: fizika milliy sertifikat 2027 (plan #1, evergreen)
Scope (files it may touch): docs/tasks/notes/2026-12-25-fizika-facts.md,
content/blog/{uz,ru}/fizika-milliy-sertifikati-2027.mdx, content/social/telegram/fizika-milliy-sertifikati-2027.html,
one link in content/blog/{uz,ru}/matematika-milliy-sertifikati-2027.mdx
Out of scope: everything else; no new dependencies
Why now: sign-up opens 28 December and closes 11 January.
Archetypes: blog Taqqoslash (computer or paper), contrast hook (last 2: Javob-birinchi, Qadam-baqadam).
Telegram Eslatma, contrast hook (last 3: Muddat, Savol, Muddat; hooks: number, question, deadline).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes

Status: approved (Claude, 2026-12-25; dispatch exit 75 for researcher, writer, reviewer)

## Review

Separate reviewer subagent, verdict "fix", all nine points applied: discount wording (family members, employment contract),
last payment day, maths link dates, missing admission source, heading, latest result date, one unexplained term, one
closing takeaway. The mock-test page was replaced by the official specification page as the format source.
