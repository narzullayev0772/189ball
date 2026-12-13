# Task: post — national university ranking 2026 (Ta’lim sifatini ta’minlash milliy agentligi, 11–12 Dec 2026)

Role: researcher → writer → reviewer
Skill: blog + copywriting (the agent reads .claude/skills/blog/SKILL.md and .claude/skills/copywriting/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): docs/tasks/notes/2026-12-13-otm-reyting-facts.md, content/blog/uz/otm-milliy-reytingi-2026.mdx, content/blog/ru/otm-milliy-reytingi-2026.mdx, content/social/telegram/otm-milliy-reytingi-2026.html
Out of scope: everything else; no new dependencies
Sources to start from: talimtelekanali.uz (12-12-2026, model/second-hand), anhor.uz, daryo.uz, uza.uz; official: nqaae.uz ranking PDF, lex.uz PF-58 (not reachable from the cloud session)
Archetypes: blog differs from the last 2 (Javob-birinchi, Vaziyat), hook from the last 3 (number, situation, deadline). Telegram differs from the last 2 (Mini-vaziyat, Savol), hook from the last 3 (situation, question, direct instruction).
Done when:

- [x] Fact sheet; each fact with a URL, official vs news marked
- [x] uz + ru post, 300–900 words, title ≤ 60, description 120–160, audience abituriyent
- [x] Telegram text, 300–900 chars, one link
- [x] node scripts/content/check-posts.mjs origin/main passes; pnpm build passes
      Report back: changed files, commands run with results, open questions

Status: claude (no agent available, 2026-12-13 01:16)

## Review

Verdict: **approved** (reviewer: Claude, 2026-12-13; dispatch exit 75 for researcher, writer and reviewer).

1. Scope: only the 4 files in scope plus this task file.
2. Facts: every number in the post is in at least two reports (Ta’lim telekanali 12-12, Anhor.uz) except the
   corrective-notice → extraordinary-accreditation step (Ta’lim telekanali only, stated as the agency's procedure).
   Official nqaae.uz PDF and lex.uz PF-58 are blocked from the cloud session; the PDF was dropped from `sources:` (the copy gate could not fetch it, try 1); the post points readers to it through Anhor.uz, which links it.
   Left out on purpose: funding percentages (sources disagree), 83% employment / 4.9 mln (national figure, not per vuz),
   the 1-/3-daraja state/non-state/foreign split (one source).
3. Copy check: overlap.mjs 0.0% vs both sources (post and Telegram). uz/ru same facts; titles 50 / 56, descriptions
   152 / 146, ~420 words each.
4. Copywriting §5: blog **Savol-javob** (last 2: Javob-birinchi, Vaziyat), question hook (last 3: number, situation,
   deadline); 4 question headings, prose, no table/list, ends on a concrete step. Telegram **Raqam** (last 2:
   Mini-vaziyat, Savol), number hook (last 3: situation, question, direct instruction), 770 chars, one link.
   Cut in review: "Muhim jihati shundaki", a closing "Demak, …", a repeated "Ular orasida" opening.
