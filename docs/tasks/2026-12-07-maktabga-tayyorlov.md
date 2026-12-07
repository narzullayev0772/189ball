# Task: post — one-year compulsory school preparation becomes the first stage of general secondary education (the "12-year school" bill)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-07-maktabga-tayyorlov-facts.md, content/blog/uz/maktabga-tayyorlov-12-yillik-talim.mdx, content/blog/ru/maktabga-tayyorlov-12-yillik-talim.mdx, content/social/telegram/maktabga-tayyorlov-12-yillik-talim.html
Out of scope: everything else; no new dependencies
Sources to start from: https://daryo.uz/2026/11/24/maktabga-bir-yillik-majburiy-tayyorlovga-oid-qonun-loyihasi-senatga-yuborildi/ (news citing the Legislative Chamber, 2026-11-24), https://talimxabarlari.uz/83468/ (first reading), https://talimxabarlari.uz/84012/ (ministry answers to parents), https://daryo.uz/2026/11/12/ozbekistonda-6-yoshli-bolalar-uchun-bir-yillik-tayyorlov-majburiy-boladi/ (decree of 10 Nov), https://daryo.uz/2026/11/25/ozbekistonda-bir-yillik-maktabga-tayyorlov-kurslari-yagona-dastur-asosida-olib-boriladi/ (ministry: one programme)
Archetypes: blog must differ from the last 2 (Vaziyat, Xato-ro‘yxat) and hook from the last 3 (situation, contrast, question) → blog: Taqqoslash, number hook. Telegram differs from the last 2 (Ro‘yxat, Eslatma) and hook from the last 3 (contrast, question, number) → Mini-vaziyat, situation hook.
Note: the bill is not law yet (Senate + President); the post says so. The Senate's decision was not found as of 2026-12-07.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160
- [ ] Telegram text content/social/telegram/<slug>.html, 300–900 chars, one link
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-07 01:13)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-07).

1. Scope: the 4 files in scope plus this task file.
2. Content: every fact is in Daryo (12, 17, 24, 25 Nov), Ta’lim xabarlari 83468 / 83982 / 84012 (ministry answers) or
   Ta’lim telekanali (Senate → President step). Cut in review: an unsourced "the law has no guarantee today" cell, a
   claim that places are short in small towns, "bu o‘zgarish aynan unga tegishli" (no entry-into-force date is
   known), "o‘z tarbiyachisi" (source says "bog‘cha tarbiyachisi"), and a made-up neighbour quote in the Telegram text.
   uz and ru: same facts; titles 50 / 52, descriptions 146 / 145; ~500 words.
3. Copywriting §5: blog Taqqoslash (last 2: Vaziyat, Xato-ro‘yxat), number hook (last 3: situation, contrast,
   question); Telegram Mini-vaziyat (last 2: Ro‘yxat, Eslatma), situation hook (last 3: contrast, question, number),
   637 chars, one link, allowed tags only.
4. Gates: check-posts (copy check ≤ 0.4%, longest run 8 words, vs all 8 sources), typecheck, lint, pnpm seo
   (26 pages, 0 errors, 0 warnings, Lighthouse passed).
