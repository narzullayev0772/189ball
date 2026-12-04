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

Status: research done (Claude, exit 75)
