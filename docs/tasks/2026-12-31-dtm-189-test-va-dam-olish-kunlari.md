# Task: improve two old posts: DTM 189 ball test, and school quarters after the 2027 days-off decree

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: dtm 189 ball test (Search Console, 8 impressions); o‘quv yili choraklari 2026–2027
Why no new page: `dtm-ball-hisoblash-formulasi` already explains the same test, so plan #1 becomes an update of it
(`blog` §1: one query, one page). 3 of 4 posts are used this week.
Scope (files it may touch): docs/tasks/notes/2026-12-31-facts.md,
content/blog/{uz,ru}/dtm-ball-hisoblash-formulasi.mdx, content/blog/{uz,ru}/oquv-yili-choraklari-2026-2027.mdx,
content/social/telegram/oquv-yili-choraklari-2026-2027.html
Out of scope: everything else; no new dependencies
Archetypes: blog Raqamlarda, question hook (last 2: Javob-birinchi, Vaziyat; last 3 hooks: contrast, situation, number).
Telegram: message 28 is edited (stays Raqam), nothing new is sent.
Done when:

- [x] Fact sheet; each fact with a URL
- [x] uz + ru: title answered in the first 2–3 sentences, 3–5 internal links, no body source list
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2026-12-31; dispatch exit 75, no external agent)

## Review

Separate reviewer subagent, verdict "fix". Three must-fix points applied: the exam time is dated to 2025, the BMBA samples are not
called "not for DTM", and the Telegram text no longer counts the extra days off. All optional points applied.
