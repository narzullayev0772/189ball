# Task: update the single state exam post after the President's address (25 December)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Query: DTM bekor bo‘ladimi / yagona davlat imtihoni (existing post, no new page: weekly limit of 4 posts is used)
Scope (files it may touch): docs/tasks/notes/2026-12-26-murojaatnoma-facts.md,
content/blog/{uz,ru}/yagona-davlat-imtihoni-9-11-sinf.mdx, content/social/telegram/yagona-davlat-imtihoni-9-11-sinf.html
Out of scope: everything else; no new dependencies
Why now: on 25 December the President announced moving on without extra exams, with a trial in the same two regions.
Done when:

- [x] Fact sheet; each fact with a URL
- [x] uz + ru: the title question answered in the first 2–3 sentences, the announcement added, 3–5 internal links
- [x] What is a decree and what is only an announcement is clear to the reader
- [x] Telegram text updated (message 17 is edited, nothing new is sent)
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm seo passes

Status: approved (Claude, 2026-12-26; dispatch exit 75 for researcher, writer, reviewer)

## Review

Separate reviewer subagent, verdict "fix": three wording fixes (an announcement worded as settled in ru, "not said" narrowed to
"not said in the reports", "moved by a year" corrected) and three optional ones. All applied.
