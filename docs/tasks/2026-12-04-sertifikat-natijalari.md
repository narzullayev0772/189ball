# Task: post — when the November 2026 national certificate results come out, and what each grade gives at DTM

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-04-sertifikat-natijalari-facts.md, content/blog/uz/milliy-sertifikat-natijalari-noyabr-2026.mdx, content/blog/ru/milliy-sertifikat-natijalari-noyabr-2026.mdx, content/social/telegram/milliy-sertifikat-natijalari-noyabr-2026.html
Out of scope: everything else; no new dependencies
Sources to start from: https://gov.uz/oz/uzbmb/news/view/254617 (official, 2026-11-30), https://gov.uz/oz/uzbmb/news/view/146760 (official: grade scale and DTM credit), https://talimxabarlari.uz/82130/ (news: October round dates), https://talimtelekanali.uz/uz/milliy-sertifikat-imtihonlari-yakunlandi-1716-mingdan-ortiq-talabgor-qatnashdi-01-12-2026/ (model only)
Archetypes: blog must differ from the last 2 (Javob-birinchi, Taqvim) and hook from the last 3 (number, deadline, instruction) → blog: Savol-javob, question hook. Telegram differs from the last (Raqam) → Mini-vaziyat, situation hook.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, links /ball-hisoblash/
- [ ] Telegram text content/social/telegram/<slug>.html, 300–900 chars, one link
- [ ] node scripts/content/overlap.mjs passes against every source; pnpm build passes
      Report back: changed files, commands run with results, open questions

Note (lead, 2026-12-04): first topic (Kimyo + Biologiya grant scores, talimtelekanali analysis) dropped: it conflicts with
oliygoh.uz figures for the Biologiya + Kimyo pair and the official source (mandat.uzbmb.uz) is unreachable from the
cloud session, so the numbers could not be checked (rules §2).

Status: approved (reviewer: Claude, exit 75, 2026-12-04)

## Review

Verdict: **approved** (writer and reviewer: Claude, exit 75 for both roles, 2026-12-04).

1. Scope: only the 4 files in scope plus this task file.
2. Content
   - Facts checked against the sources over curl: 254617 (2026-11-30: four subjects, matematika last, 171.6 thousand,
     106 removed, 21 working days, Rasch); 146760 (grade scale A+ … C, DTM credit rules, March round dates and
     27 March results); 142572 (10/10/10 × 1.1, 30 × 3.1 = 93, 30 × 2.1 = 63, 2026/2027 admission). October dates and
     the 5-day appeal come from talimxabarlari.uz and are attributed to it in the text.
   - The 30 December date is labelled as our own calculation, not an official date. Proportional scores for B/C are
     not invented. The DTM figures are tied to the 2026/2027 criteria.
   - uz and ru state the same facts; titles 56 / 51, descriptions 153 / 155; ~510 words each.
   - Copywriting §5: blog Savol-javob (last 2: Javob-birinchi, Taqvim), question hook (last 3: number, deadline,
     instruction); Telegram Mini-vaziyat (last: Raqam), situation hook, 679 chars, one link, allowed tags only.
     No AI-tell openers or closers.
3. Gates: check-posts (copy check: max 0.2% shared, longest run 8 words, on the official grade table), typecheck,
   lint, pnpm seo (18 pages, 0 errors, old /ru/delete-account/ warning; Lighthouse assertions passed).
