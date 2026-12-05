# Task: post — national certificate exam day: 5 mistakes that cost the exam (December 2026 round)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-05-imtihon-kuni-facts.md, content/blog/uz/milliy-sertifikat-imtihon-kuni-xatolar.mdx, content/blog/ru/milliy-sertifikat-imtihon-kuni-xatolar.mdx, content/social/telegram/milliy-sertifikat-imtihon-kuni-xatolar.html
Out of scope: everything else; no new dependencies
Sources to start from: https://gov.uz/oz/uzbmb/news/view/248727 (official, 2026-11-17: ruxsatnoma, ID, late arrival, forbidden items), https://gov.uz/oz/uzbmb/news/view/236085 (official, 2026-10-20: October round, geography electronic), https://gov.uz/oz/uzbmb/news/view/254617 (official, 2026-11-30: 171.6k, 106 removed), https://talimxabarlari.uz/83728/ (news: December subjects), https://kun.uz/news/2026/10/24/milliy-sertifikat-imtihonlarida-qaysi-alifbodan-foydalaniladi (news: ona tili written part and essay)
Archetypes: blog must differ from the last 2 (Savol-javob, Javob-birinchi) and hook from the last 3 (question, number, deadline) → blog: Xato-ro‘yxat, contrast hook. Telegram differs from the last (Mini-vaziyat) and hook from situation/number → Eslatma, official-quote hook.
Note: exact December exam days are only in an image on gov.uz (api-portal.gov.uz blocked here) and on non-official sites → not stated; the post points to the ruxsatnoma for the day and time.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160
- [ ] Telegram text content/social/telegram/<slug>.html, 300–900 chars, one link
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-05 01:12)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-05).

1. Scope: the 4 files in scope plus this task file.
2. Content: every rule checked against BMBA 248727 (ruxsatnoma, ID, late arrival, items), 236085 (October dates,
   geography electronic), 254617 (171.6k, 106 removed). December subjects from talimxabarlari.uz, attributed. The
   "3–4 days before" timing is labelled as our observation; exact December days left out (not verifiable from an
   official text here). One speculative sentence and one unsourced transport claim cut during review.
   uz and ru: same facts; titles 55 / 54, descriptions 153 / 147; ~450 words.
3. Copywriting §5: blog Xato-ro‘yxat (last 2: Savol-javob, Javob-birinchi), contrast hook (last 3: question, number,
   deadline); Telegram Eslatma (last: Mini-vaziyat), question hook (earlier: situation, number), ~700 chars, one link,
   allowed tags only. No AI-tell openers or closers.
4. Gates: check-posts (copy check 0.0% vs all 5 sources), typecheck, lint, pnpm seo (22 pages, 0 errors, 1 known
   warning, Lighthouse passed).
