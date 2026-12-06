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
