# Task: post — moving from grade 10 to a technical college, plus the November certificate results update

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-24-texnikum-facts.md,
content/blog/{uz,ru}/10-sinfdan-texnikumga-kochirish.mdx, content/social/telegram/10-sinfdan-texnikumga-kochirish.html,
and the uz + ru post and Telegram text of milliy-sertifikat-natijalari-noyabr-2026
Out of scope: everything else; no new dependencies
Why now: applications open 28 December; BMBA published the November results on the night of 24 December.
Archetypes: blog Qadam-baqadam, situation hook (last 2: Taqvim, Xato-ro'yxat; last 3 hooks: deadline, contrast, question).
Telegram Savol, question hook (last 2: Muddat, Ro'yxat; last 3 hooks: deadline, contrast, number).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160; results post updated in both languages
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes

Status: approved (Claude, 2026-12-24; dispatch exit 75 for researcher, writer, reviewer)

## Review

Verdict: **approved** (reviewer: Claude, 2026-12-24; same session as the writer, no independent agent available).

1. Facts checked against the decree text on lex.uz (sections 6–8, 11–19, 23, annexes 2 and 7). The news article says 10
   working days for the answer; the decree says 10 days, and the post follows the decree. Gaps in the decree (free places,
   year of entry, subject differences) are named as gaps.
2. Our own calculations are marked as such: about 27 January for the answer, 28 December for the appeal.
3. Copy check: overlap.mjs also run on the news text without its invisible characters and on the decree in Latin script.
4. Copywriting §5: blog **Qadam-baqadam**, situation hook, one list, 4 headings. Telegram **Savol**, question hook, one link.
5. Gates: typecheck, lint, build, SEO audit, Lighthouse assertions, check-posts: all pass.
