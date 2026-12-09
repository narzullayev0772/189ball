# Task: post — university transfer (o‘qishni ko‘chirish) before the spring semester: applications 10–20 January 2027

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-09-oqishni-kochirish-facts.md, content/blog/uz/oqishni-kochirish-yanvar-2027.mdx, content/blog/ru/oqishni-kochirish-yanvar-2027.mdx, content/social/telegram/oqishni-kochirish-yanvar-2027.html
Out of scope: everything else; no new dependencies
Sources to start from: https://lex.uz/uz/docs/-7726569 (VM qarori 578, 13.09.2025, 3-ilova: nizom, bandlar 5, 9–11, 11¹, 14–19, 42, 44), https://talimxabarlari.uz/84931/ (news, 2026-12-08), https://www.spot.uz/oz/2026/01/10/transfer-study (last January's window, ministry press service)
Archetypes: blog differs from the last 2 (Qadam-baqadam, Javob-birinchi), hook from the last 3 (direct instruction, question, number) → blog: Savol-javob (FAQ), contrast hook. Telegram differs from the last 2 (Savol, Raqam), hook from the last 3 (question, number, contrast) → Muddat, deadline hook.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience abituriyent
- [ ] Telegram text, 300–900 chars, one link
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-09)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-09).

1. Scope: the 4 files in scope plus this task file (and the daily log/digest).
2. Content: every rule, date and number is from the regulation itself (lex.uz, VM qarori 578, 3-ilova, bands 5, 7, 10,
   11, 11¹, 14–16, 18, 19, 42, 45), cited by band in the text. Only the platform name transfer.edu.uz comes from news
   (Ta’lim xabarlari 2026-12-08, Spot.uz 2026-01-10 citing the ministry press service). Cut in review: an example of
   documents not in the regulation; "qishki ta’til" in January (university break dates not official). Telegram: the
   civil-servant case limited to spouse / minor child, as in band 5. uz and ru: same facts; titles 53 / 54.
3. Copywriting §5: blog Savol-javob (last 2: Qadam-baqadam, Javob-birinchi), contrast hook (last 3: direct
   instruction, question, number); Telegram Muddat (last 2: Savol, Raqam), deadline hook (last 3: question, number,
   contrast), 792 chars, one link, allowed tags only.
4. Gates: overlap (lex.uz 0.5%, longest run 9 words = the decree's title; news 0.0%), check-posts, typecheck, lint,
   pnpm seo (32 pages, 0 errors, 0 warnings, Lighthouse passed).
