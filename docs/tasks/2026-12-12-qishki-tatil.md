# Task: post — school winter break 2026/2027 (28 Dec 2026 – 10 Jan 2027)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-12-qishki-tatil-facts.md, content/blog/uz/qishki-tatil-2026-2027.mdx, content/blog/ru/qishki-tatil-2026-2027.mdx, content/social/telegram/qishki-tatil-2026-2027.html
Out of scope: everything else; no new dependencies
Sources to start from: https://talimtelekanali.uz/uz/maktablarda-qishki-tatil-28-dekabrdan-10-yanvargacha-davom-etadi-10-12-2026/ (model/second-hand), uzedu.uz, gov.uz/oz/uzedu, t.me/s/uzedu, kun.uz, gazeta.uz
Archetypes: blog differs from the last 2 (Vaziyat, Taqvim) and hook from the last 3 (situation, deadline, …) → chosen by the writer, recorded in the review. Telegram differs from the last 2 (Savol, Eslatma), hook from the last 3 (question, direct instruction, deadline).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience oquvchi or ota-ona
- [ ] Telegram text, 300–900 chars, one link
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: approved (reviewer: Claude, 2026-12-12)

## Review

Verdict: **approved** (reviewer: Claude, 2026-12-12), after one small fix made in review.

1. Scope: commit 2df05a5 touches only the 4 files in scope plus this task file. The wider `origin/main...HEAD` diff
   is the unmerged 2026-12-11 work (#31, #32, yagona-imtihon), not this task.
2. Content: re-fetched lex.uz/docs/3137130 p.26 (winter 28 Dec, 14 calendar days; spring 21 Mar, 7 days; grade 1
   one extra week in February, no dates; no amendment note on p.26) and p.25 (6-day week, 5-day for grades 1–4 by
   the pedagogical council). Gazeta.uz 2026-12-10 confirms 28 Dec – 10 Jan, 14 days, 3rd quarter Mon 11 Jan,
   Resolution No. 140, same dates last year, ministry will inform if dates change. t.me/BaholashUz/12456: speaking
   part 14–30 Dec excluding weekends, day shown in the ruxsatnoma. Weekdays checked (28 Dec Mon, 10 Jan Sun, 11 Jan
   Mon, 25/26/27 Dec Fri/Sat/Sun). Quarter end 25/26 Dec is our inference, said as such ("taxmin qilish oson").
   Not claimed: university dates, exact grade-1 February dates, the unconfirmed milliy sertifikat days.
   uz and ru carry the same facts; titles 44 / 47, descriptions 156 / 156, 398 / 460 words.
   Fixed in review (uz + ru, same paragraph): "bitiruvchilar uchun ta’til bir necha kun kechroq boshlanadi" overstated
   the source (BMBA says "talabgorlar", and each candidate sits one slot). Now: those registered may have their exam
   at the start of the break; speaking part runs to 30 Dec excluding weekends, so 28–30 Dec are exam days; each
   person's day is on the ruxsatnoma.
3. Copywriting §5: blog Javob-birinchi (last 2: Vaziyat, Taqvim), number hook "28-dekabrdan 14 kun" (last 3:
   situation, deadline, contrast). Telegram Mini-vaziyat (last 2: Savol, Eslatma), situation hook (last 3: question,
   direct instruction, deadline), 778 chars text-only, one link, no tags. Lead answers; prose carries it; 0 tables,
   1 list (Manbalar); 4 content headings + Manbalar; no colon labels, no form skeleton, no colloquial fillers.
   Readability test passes. Angle only we give: last lesson day by week type and the travel window 27 Dec – 10 Jan.
4. Gates: check-posts (26 ok), overlap after the fix (gazeta 0.0%, talimtelekanali 0.0%, lex.uz 0.0%,
   BaholashUz/12456 0.0%), typecheck, lint, pnpm seo (38 pages, 0 errors, 0 warnings, Lighthouse passed).
