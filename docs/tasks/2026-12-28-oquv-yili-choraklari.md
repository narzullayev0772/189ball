# Task: school-year calendar 2026–2027 (quarters and breaks)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: o‘quv yili choraklari 2026-2027 / когда закончится третья четверть, весенние каникулы 2027 (plan #1, evergreen)
Scope (files it may touch): docs/tasks/notes/2026-12-28-choraklar-facts.md,
content/blog/{uz,ru}/oquv-yili-choraklari-2026-2027.mdx, content/social/telegram/oquv-yili-choraklari-2026-2027.html,
content/blog/{uz,ru}/qishki-tatil-2026-2027.mdx (one link to the new post, body source list out)
Out of scope: everything else; no new dependencies
Archetypes: blog Taqvim, number hook (last 2: Qadam-baqadam, Javob-birinchi; last 3 hooks: deadline, question, contrast).
Telegram Raqam, number hook (last 2: Mini-vaziyat, Mif vs fakt; last 3 hooks: situation, contrast, contrast).
Done when:

- [ ] Fact sheet; each fact with a URL
- [ ] uz + ru: title answered in the first 2–3 sentences, 3–5 internal links, spring dates marked as the standing rule
- [ ] Telegram text written
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: claude (no agent available, 2026-12-28 01:13)
