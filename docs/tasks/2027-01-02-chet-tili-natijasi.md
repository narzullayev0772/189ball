# Task: update — when the foreign-language certificate results come out

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: chet tili sertifikat natijasi qachon chiqadi / когда результаты сертификата по иностранному языку
Scope (files it may touch): docs/tasks/notes/2027-01-02-chet-tili-facts.md,
content/blog/{uz,ru}/chet-tili-milliy-sertifikat-dekabr-2026.mdx (rewrite: the exam ended on 30 December),
content/social/telegram/chet-tili-milliy-sertifikat-dekabr-2026.html (message 16 is edited after the merge),
content/blog/{uz,ru}/milliy-sertifikat-natijalari-noyabr-2026.mdx (the appeal period is over, sign-up is open),
content/blog/{uz,ru}/qishki-tatil-2026-2027.mdx (sign-up for the January language exam is closed)
Out of scope: everything else; no new dependencies; no new post (4 of 4 used this week)
Archetype: blog Javob-birinchi, telegram Savol (an update, so the rotation is not affected)
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru, title ≤ 60, description 120–160, 3–5 internal links
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2027-01-02; dispatch exit 75, no external agent)

## Review

Separate reviewer subagent, verdict "fix". Applied: one table instead of two, a source for the 93 and 63 points, "state universities" in
the B1 rule. Optional points applied too: one week is the upper limit, and February doesn't have every language.
