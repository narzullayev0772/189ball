# Task: post — primary-school teachers took the national certificate exam for the first time (5–6 Dec): results, levels, ustama

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-08-boshlangich-sertifikat-facts.md, content/blog/uz/boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija.mdx, content/blog/ru/boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija.mdx, content/social/telegram/boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija.html
Out of scope: everything else; no new dependencies
Sources to start from: https://t.me/s/BaholashUz/12434 (BMBA, official, 2026-12-06), https://gov.uz/oz/uzbmb/news/view/255311 (BMBA, permits, 2026-12-02), https://kun.uz/news/2026/07/30/b-darajadagi-milliy-sertifikatga-ega-oqituvchilarga-ustama-beriladi (resolution 411: levels, ustama, appeal), https://talimxabarlari.uz/83432/ (date moved to 5–6 Dec), https://talimxabarlari.uz/82274/ (specification), https://talimxabarlari.uz/82340/ (paper format)
Archetypes: blog differs from the last 2 (Vaziyat, Taqqoslash), hook from the last 3 (number, situation, contrast) → blog: Javob-birinchi, question hook. Telegram differs from the last 2 (Ro‘yxat, Mini-vaziyat), hook from the last 3 (situation, contrast, quote) → Raqam, number hook.
Done when:

- [ ] Fact sheet; each fact with a URL, official vs news marked
- [ ] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience oqituvchi
- [ ] Telegram text, 300–900 chars, one link
- [ ] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-08)

## Review

Verdict: **approved** (researcher, writer and reviewer: Claude, exit 75 for every role, 2026-12-08).

1. Scope: the 4 files in scope plus this task file (and the daily log/digest).
2. Content: exam dates, 45.1k participants, 11 removed, 21 working days, six levels, 3-year validity and resolution 411
   are from BMBA (t.me/BaholashUz/12434, gov.uz/uzbmb 255311). Thresholds, 15% ustama for B+ and up, QR certificate,
   3-day appeal are from Kun.uz citing resolution 411 and attributed as such. The 31 Dec / 6 Jan date is labelled as our
   own calculation (8 Dec and 1 Jan counted as holidays), not a BMBA date. Cut in review: "oylikda sezilarli" (judgment)
   → "15 foizlik farq"; Telegram "oralig‘i" → "eng kechi" (21 working days is a maximum).
   uz and ru: same facts; titles 58 / 54, ~480 / ~500 words.
3. Copywriting §5: blog Javob-birinchi (last 2: Vaziyat, Taqqoslash), question hook (last 3: number, situation,
   contrast); Telegram Raqam (last 2: Ro‘yxat, Mini-vaziyat), number hook (last 3: situation, contrast, quote),
   602 chars, one link, allowed tags only.
4. Gates: check-posts (copy check 0.0%, longest run 0 words, vs all 5 sources), typecheck, lint, pnpm seo
   (28 pages, 0 errors, 0 warnings, Lighthouse passed).
