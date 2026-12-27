# Task: refresh the university transfer post before the window opens (10–20 January)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: o‘qishni ko‘chirish 2027 (existing post, no new page: weekly limit of 4 posts is used)
Scope (files it may touch): docs/tasks/notes/2026-12-27-oqishni-kochirish-facts.md,
content/blog/{uz,ru}/oqishni-kochirish-yanvar-2027.mdx, content/social/telegram/oqishni-kochirish-yanvar-2027.html
Out of scope: everything else; no new dependencies
Why now: applications open on 10 January; the winter break moved to 17 January after the post was written. The old text
never said that the January window is for state universities only, and called four refusal reasons "the most common"
without a source.
Archetypes: blog Qadam-baqadam, deadline hook (last 2: Taqqoslash, Javob-birinchi). Telegram Mini-vaziyat, situation hook
(last 2: Eslatma, Mif vs fakt).
Done when:

- [x] Fact sheet; each fact with a URL
- [x] uz + ru: title answered in the first 2–3 sentences, 3–5 internal links, no body source list
- [x] Telegram text rewritten (message 15 is edited, nothing new is sent)
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2026-12-27; dispatch exit 75, no external agent)

## Review

Separate reviewer subagent, verdict "fix": the second transfer reason was too wide (spouse or minor child only, not any
relative), and dispatch had overwritten yesterday's task status. Both fixed, and all ten optional points applied.
