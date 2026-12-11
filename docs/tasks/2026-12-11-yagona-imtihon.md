# Task: post — unified state exam proposal (10 Dec 2026): 9th-grade basic and 11th-grade unified state exam, pilot 2027/2028

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-11-yagona-imtihon-facts.md, content/blog/uz/yagona-davlat-imtihoni-9-11-sinf.mdx, content/blog/ru/yagona-davlat-imtihoni-9-11-sinf.mdx, content/social/telegram/yagona-davlat-imtihoni-9-11-sinf.html
Out of scope: everything else; no new dependencies
Sources to start from: https://t.me/BaholashUz/12467 (BMBA, 2026-12-10), https://www.gazeta.uz/oz/2026/12/10/exam/, https://kun.uz/news/2026/11/20/ozbekistonda-maktabni-bitirish-va-otmga-kirish-uchun-yagona-imtihon-joriy-etilmoqchi-61498
Archetypes: blog differs from the last 2 (Taqvim, Savol-javob), hook from the last 3 (deadline, contrast, question) → blog: Vaziyat, situation hook. Telegram differs from the last 2 (Eslatma, Muddat), hook from the last 3 (direct instruction, deadline, number) → Savol, question hook.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience oquvchi
- [ ] Telegram text, 300–900 chars, one link
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: done (approved, 2026-12-11)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-11).

1. Scope: the 4 files in scope plus this task file.
2. Content: the proposal (grade 9 basic / grade 11 unified state exam, what each counts for, grade 4 and 7 diagnostics,
   ~1 million graduates, 2.4 million coverage, pilot end of 2027/2028 in Navoiy and Toshkent viloyati) is from BMBA's
   own post restating president.uz (t.me/BaholashUz/12467, 2026-12-10); president.uz is blocked from this session.
   Pilot results not counting for admission, nationwide end of 2028/2029 and grade-9 mark in the certificate are from
   Kun.uz's report of the ministry's November survey, labelled "Kun.uz xabari". September 2025 → 2026/2027 is from
   Gazeta.uz. The per-grade list is our inference, labelled "bizning hisobimiz". Not claimed: subjects, scoring, DTM
   or milliy sertifikat being abolished, a decree number. Kun.uz said "Toshkent shahri"; the post uses the official
   10 Dec wording "Toshkent viloyati". uz and ru: same facts; titles 50 / 52, descriptions in range (check-posts ok).
3. Copywriting §5: blog Vaziyat (last 2: Taqvim, Savol-javob), situation hook (last 3: deadline, contrast, question).
   Telegram Savol (last 2: Eslatma, Muddat), question hook (last 3: direct instruction, deadline, number), 661 chars,
   one link, allowed tags only. Angle only we give: which current grade meets which year.
4. Gates: overlap (BMBA 0.0%, Gazeta.uz 0.0%, Kun.uz 0.2% / 8 words, Daryo 0.0%), check-posts (2 ok), typecheck,
   lint, pnpm seo (36 pages, 0 errors, 0 warnings, Lighthouse passed).
