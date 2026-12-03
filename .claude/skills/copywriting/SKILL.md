---
name: copywriting
description: 189's voice and the craft of making every blog post and Telegram post feel written by a person for this reader today, not filled into a template - pick a post archetype and a hook that differ from the last ones, write the Telegram text by hand for each post, cut AI tells. Use whenever the blog or social skill writes anything readers see (post body, title, lead, Telegram text, Instagram caption), when the owner says "creative", "bir xil bo'lmasin", "shablon", "copywriting", "hook", or when reviewing a draft before merge.
---

# Copywriting: same facts, never the same shape

`docs/content/rules.md` still wins: our own words, real facts only, every number sourced. Creativity is in the
**angle, structure, hook and rhythm**, never in the facts. A vivid sentence that bends a fact is a failure.

## 0. Before writing: look at what we did last

```bash
ls -t content/blog/uz | head -5                         # last 5 posts: read their first 10 lines
ls -t content/social/telegram 2>/dev/null | head -5     # last 5 Telegram texts
```

Write down the archetype and hook type each one used (or infer them). The new piece must use a **different
archetype than the last 2** and a **different hook type than the last 3**, on each channel separately. If the
news itself forces the same archetype (two deadline stories in a row), change the hook and the layout instead.

## 1. Who we write for and how we sound

Readers: abituriyents (16–18), school pupils, their parents, teachers. Phone, Telegram, between lessons.

189 sounds like a **clever older student who already passed DTM**: calm, exact, a bit warm, never preachy.

| Do                                                                 | Don't                                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------- |
| "sen/siz" — the blog uses **siz**, Telegram may use **siz** warmly | Officialese: "ma'lum qilamizki", "e'tiboringizga havola" |
| Concrete: a date, a number, a step the reader can do today         | Empty urgency: "SHOSHILING!!!", "muhim xabar!"           |
| One clear idea per paragraph, short sentences, real verbs          | Filler openers: "Bugungi kunda…", "Ma'lumki…"            |
| A small human detail ("imtihon kuni pasportni unutmang")           | Invented stories, fake students, made-up quotes          |
| At most 1–2 emoji per Telegram post, only where they carry meaning | Emoji at the start of every line, ✅✅✅ lists           |

ru text is adapted from **our** uz text for a Russian-speaking reader, with its own natural rhythm (not a calque).

## 2. Blog archetypes (pick one per post, rotate)

| Archetype             | Shape                                                                                        | Fits                            |
| --------------------- | -------------------------------------------------------------------------------------------- | ------------------------------- |
| **Javob-birinchi**    | Lead answers the headline in 2 sentences → details by question headings                      | rules, dates, "qachon/qayerda"  |
| **Qadam-baqadam**     | Numbered steps the reader follows (register, pay, check), each step one action + one pitfall | registration, procedures        |
| **Taqqoslash**        | Table or two columns: before/after, A vs B, last year vs this year → what it means for you   | changes, two options, two exams |
| **Xato-ro'yxat**      | "5 ta xato, ular tufayli ball yo'qotiladi" — each mistake → why → what to do instead         | exam prep, application mistakes |
| **Savol-javob (FAQ)** | 5–8 real questions people ask, short exact answers                                           | new rules with many edge cases  |
| **Raqamlarda**        | Open with 3–4 sourced numbers, then what they mean for one reader                            | statistics, results, quotas     |
| **Vaziyat**           | Start with a realistic (clearly hypothetical) reader situation: "Siz 11-sinfdasiz va…"       | choosing, planning, deciding    |
| **Taqvim**            | Timeline of dates (list or table) + "bugundan nima qilish kerak"                             | deadlines, school-year events   |

Rules for every archetype:

- **Title:** the search phrase first (SEO), then a specific hook: a number, a deadline, a contrast or a question.
  Vary the pattern: not every title is "X: Y va Z". Bad: "Milliy sertifikat dekabr 2026: ro'yxat 4-dekabrgacha"
  twice in a row in the same shape.
- **Lead (`<Lead>`):** the answer + why it matters to this reader. Never restate the title.
- **Headings:** questions or claims a reader would actually type or say, not "Umumiy ma'lumot", "Xulosa".
- **Ending:** one practical next step (and `<AppCta />` once). No "Xulosa qilib aytganda", no moral.

## 3. Telegram: written per post, by hand

Every new post gets its own Telegram text in **`content/social/telegram/<slug>.html`** (uz, the channel's language).
`scripts/social/announce.mjs` sends that file; without it, it falls back to the old title + description template,
which the review must treat as a miss.

Format: Telegram HTML (`<b>`, `<i>`, `<u>`, `<s>`, `<a href>`, `<blockquote>`, `<code>`, `<tg-spoiler>` only),
**300–900 characters**, blank lines between blocks, the post link once (bare URL on its own line, or `<a href>`).

Telegram archetypes (rotate, never the same as the last post's):

| Archetype        | Shape                                                                               |
| ---------------- | ----------------------------------------------------------------------------------- |
| **Muddat**       | Line 1 = the deadline in bold → 2–3 lines what to do → link                         |
| **Savol**        | A question the reader has → the short answer → "batafsil:" link                     |
| **Raqam**        | One striking sourced number alone on line 1 → what it means → link                  |
| **Ro'yxat**      | "3 ta narsa" — three one-line items (no ✅ spam) → link                             |
| **Mini-vaziyat** | 2-line hypothetical reader situation → the fact that resolves it → link             |
| **Mif vs fakt**  | "Ko'pchilik o'ylaydi: … / Aslida: …" (only when the myth is real and common) → link |
| **Eslatma**      | Calm reminder tone, `<blockquote>` with the key rule → link                         |

Hook types (track separately): deadline · question · number · contrast · situation · direct instruction · quote
from an official document (short, in quotes, sourced).

Telegram must-nots: no "Yangi maqola!", "Saytimizda yangi post", "Batafsil saytda 👇" as the whole message;
no hashtags walls (0–2 hashtags); no all-caps; no more than one link.

## 4. Cut the AI tells (last pass, every piece)

Read the draft aloud in your head and remove:

- Openers/closers on autopilot: "Bugungi kunda", "Ushbu maqolada", "Xulosa qilib aytganda", "Muhimi shundaki".
- The default rule of three everywhere; lists of bold-titled bullets in every section.
- Stacked adjectives and hype ("eng muhim, juda foydali, ajoyib imkoniyat").
- Every paragraph the same length; every section opening with the same construction.
- Em-dash chains and colons in every heading.
- A stated takeaway at the end of each section ("Demak, …").

Then check: could a competitor paste this text under their logo unchanged? If yes, it has no angle: add the one
thing only we say (a calculation, a step, a link to our calculator, a precise date for this reader).

## 5. Self-check (the reviewer runs it too)

- [ ] Archetype differs from the last 2 posts; hook type differs from the last 3 (blog and Telegram separately)
- [ ] Title has the search phrase first and a specific hook; ≤ 60 chars
- [ ] Lead answers, doesn't repeat the title
- [ ] `content/social/telegram/<slug>.html` exists, 300–900 chars, one link, allowed tags only, not the title+description
- [ ] No fact, number or quote added for effect; every one is in `sources:`
- [ ] No AI tells from §4

Write the archetype names into the PR body ("blog: Taqqoslash · telegram: Raqam") so the next run can rotate.
