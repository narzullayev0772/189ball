# Task: post — 50% bonus for informatics teachers with a national certificate, AI lessons from grade 1 (3 Dec 2026)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-06-informatika-ustama-facts.md, content/blog/uz/informatika-oqituvchilari-ustama-sertifikat.mdx, content/blog/ru/informatika-oqituvchilari-ustama-sertifikat.mdx, content/social/telegram/informatika-oqituvchilari-ustama-sertifikat.html
Out of scope: everything else; no new dependencies
Sources to start from: https://daryo.uz/2026/12/03/ozbekistonda-suniy-intellekt-1-sinfdan-boshlab-orgatiladi/ (news, 2026-12-03), https://talimxabarlari.uz/84678/ (news, 2026-12-03), https://talimtelekanali.uz/uz/informatika-oqituvchilariga-50-foiz-ustama-va-viloyatlarda-350-million-somlik-mukofot-prezident-yangi-tashabbuslarni-elon-qildi-05-12-2026/ (news, 2026-12-05), https://talimtelekanali.uz/uz/18-498-nafar-informatika-oqituvchisi-suniy-intellekt-boyicha-malaka-oshiradi-05-12-2026/ (news citing the ministry)
Archetypes: blog must differ from the last 2 (Xato-ro‘yxat, Savol-javob) and hook from the last 3 (contrast, question, number) → blog: Vaziyat, situation hook. Telegram differs from the last (Eslatma, Mini-vaziyat, Raqam) and hook from question/situation/number → Ro‘yxat, contrast hook.
Note: the official text is on president.uz, which does not resolve from the cloud session → every fact is attributed to the news site that reported it; the ustama order is not published yet and the post says so.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160
- [ ] Telegram text content/social/telegram/<slug>.html, 300–900 chars, one link
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, exit 75 for researcher, writer, reviewer, 2026-12-06)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-06).

1. Scope: the 4 files in scope plus this task file.
2. Content: every fact is in Daryo (2026-12-03) and Ta’lim xabarlari 84678, and the ministry figures (1,400 / 18,498)
   are in Ta’lim telekanali citing the ministry; president.uz is unreachable from the cloud, so each fact names
   its outlet. Cut in review: an unsourced "regions close when seats run out" claim, a guess about what the school
   would ask for, contest-preparation advice that implied criteria, "ish haqining ustiga" (the base isn't announced).
   uz and ru: same facts; titles 58 / 55, descriptions 157 / 156; ~450 words.
3. Copywriting §5: blog Vaziyat (last 2: Xato-ro‘yxat, Savol-javob), situation hook (last 3: contrast, question,
   number); Telegram Ro‘yxat (last 3: Eslatma, Mini-vaziyat, Raqam), contrast hook (last 3: question, situation,
   number), 668 chars, one link, allowed tags only. No AI-tell openers or closers.
4. Gates: check-posts (copy check 0.0% vs all 5 sources, after one 9-word fact sentence was reworded), typecheck,
   lint, pnpm seo (24 pages, 0 errors, 0 warnings, Lighthouse passed).
