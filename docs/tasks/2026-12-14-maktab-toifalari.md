# Task: post — December national-certificate exams: admission slips and exam days (huquq 23-dek, geografiya 25-dek, ona tili 26–28-dek, tarix 29-dek)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md, content/blog/uz/milliy-sertifikat-dekabr-2026.mdx (don't repeat it; link it)
Scope (files it may touch): docs/tasks/notes/2026-12-14-maktab-toifalari-facts.md, content/blog/uz/maktab-toifalari-yashil-sariq-qizil.mdx, content/blog/ru/maktab-toifalari-yashil-sariq-qizil.mdx, content/social/telegram/maktab-toifalari-yashil-sariq-qizil.html
Out of scope: everything else; no new dependencies
Topic: automation/plan.md #1 (slips: when and where to download) and #2 (huquq electronic exam 23-dek). Write the
post only on facts confirmed this week; if slips are not announced yet, pick the next plan topic that has fresh,
sourced facts, or write nothing.
Sources to start from: uzbmb.uz, gov.uz/uzbmb, t.me/s/uzbmb_uz (official); talimtelekanali.uz, kun.uz, daryo.uz (news)
Archetypes: blog differs from the last 2 (Savol-javob, Javob-birinchi), hook from the last 3 (question, number,
situation). Telegram differs from the last 2 (Raqam, Mini-vaziyat), hook from the last 3 (number, situation, question).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: approved (Claude, 2026-12-14; dispatch exit 75 for researcher, writer, reviewer)

## Research result (2026-12-14)

Slips not announced officially yet; the huquq paper-format report comes only from competitor test sites. Topic switched
to the school quality index (yashil/sariq/qizil, proposal of 10-12, Kun.uz + Gazeta.uz). Facts:
docs/tasks/notes/2026-12-14-maktab-toifalari-facts.md. Writer: blog **Xato-ro'yxat** (misreadings), contrast hook;
Telegram **Ro'yxat**, contrast hook. Audience ota-ona.

## Review

Verdict: **approved** (reviewer: Claude, 2026-12-14; dispatch exit 75 for researcher, writer and reviewer).

1. Scope: the 4 files in scope plus this task file.
2. Facts: every fact in two reports (Kun.uz, Gazeta.uz, 10-12) except open competition/certification and the 8 mln
   parents platform (Kun.uz only). The post says clearly it is a proposal presented to the President, with no decree
   number yet; no thresholds per colour are invented. Left out: the July "share of graduates entering OTM" criterion
   (one unreachable source), Ta’lim telekanali's "30% to schools" wording (the other two say: to the specialists).
3. Copy check: overlap.mjs 0.0% vs all sources (post and Telegram). uz/ru same facts; titles 55 / 51, descriptions
   157 / 152, ~400 words each.
4. Copywriting §5: blog **Xato-ro'yxat** (last 2: Savol-javob, Javob-birinchi), contrast hook (last 3: question, number,
   situation); 4 claim headings, prose, no table, ends on a concrete step, no AppCta this time. Telegram **Ro'yxat**
   (last 2: Raqam, Mini-vaziyat), contrast hook (last 3: number, situation, question), 717 chars, one link.
   Cut in review: a mid-section "Demak, …".
5. Gates: pnpm typecheck, lint, seo (42 pages, 0 errors, 0 warnings, Lighthouse passed), check-posts: all pass.
