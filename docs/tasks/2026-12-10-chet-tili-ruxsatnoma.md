# Task: post — December foreign-language national certificate exam: admission slips out, written part 12–14 Dec, speaking 14–30 Dec

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-10-chet-tili-facts.md, content/blog/uz/chet-tili-milliy-sertifikat-dekabr-2026.mdx, content/blog/ru/chet-tili-milliy-sertifikat-dekabr-2026.mdx, content/social/telegram/chet-tili-milliy-sertifikat-dekabr-2026.html
Out of scope: everything else; no new dependencies
Sources to start from: https://t.me/BaholashUz/12456 (BMBA, 2026-12-09), https://www.gazeta.uz/oz/2026/01/29/sertifikat/ (B2/B1 rule, VM qarori №32)
Archetypes: blog differs from the last 2 (Savol-javob, Qadam-baqadam), hook from the last 3 (contrast, direct instruction, question) → blog: Taqvim, deadline hook. Telegram differs from the last 2 (Muddat, Savol), hook from the last 3 (deadline, question, number) → Eslatma, direct-instruction hook.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience abituriyent
- [ ] Telegram text, 300–900 chars, one link
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-10 01:11)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-10).

1. Scope: the 4 files in scope plus this task file.
2. Content: dates, the my.gov.uz section, the ID rule and "don't be late" are from BMBA's own post (t.me/BaholashUz/12456,
   2026-12-09). The B2/B1 rule is from Gazeta.uz citing VM qarori №32 (checked against the article text); 93 / 69,75 /
   63 / 47,25 are our calculation, labelled as such, same as post 189-ball-qanday-olinadi. Not claimed: results date,
   per-candidate speaking day, the weekend dates (the source only says "dam olish kunlaridan tashqari").
   uz and ru: same facts; titles 50 / 54, descriptions 153 / 150.
3. Copywriting §5: blog Taqvim (last 2: Savol-javob, Qadam-baqadam), deadline hook (last 3: contrast, direct
   instruction, question); angle only we give: 14 December belongs to both parts. Telegram Eslatma (last 2: Muddat,
   Savol), direct-instruction hook (last 3: deadline, question, number), 667 chars, one link, allowed tags only.
4. Gates: overlap (BMBA 0.0%, Gazeta.uz 0.0%), check-posts (2 ok), typecheck, lint, pnpm seo (34 pages, 0 errors,
   0 warnings, Lighthouse passed).
