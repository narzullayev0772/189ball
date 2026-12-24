---
name: copywriting
description: 189's voice and the craft of making every blog post and Telegram post read as written by a person: clear, readable prose for this reader today, not filled into a template - pick a post archetype and a hook that differ from the last ones, write the Telegram text by hand for each post, cut AI tells. Use whenever the blog or social skill writes anything readers see (post body, title, lead, Telegram text, Instagram caption), when the owner says "creative", "bir xil bo'lmasin", "shablon", "copywriting", "hook", or when reviewing a draft before merge.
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

189 writes **clear, plain, human-readable text**: calm, exact, warm, never preachy. It is written language, not
speech: no chatty or spoken style, no slang, no imitation of a voice message. Owner's verdict (2026-12-11): the first 12 posts read as
written by AI. Everything in §1a and §4 exists to fix that; it outranks the archetype tables below.

| Do                                                                 | Don't                                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------- |
| "siz" in the blog, a warm "siz" on Telegram                        | Officialese: "ma'lum qilamizki", "e'tiboringizga havola" |
| Concrete: a date, a number, a step the reader can do today         | Empty urgency: "SHOSHILING!!!", "muhim xabar!"           |
| Real verbs, sentences of different lengths, paragraphs that flow   | Filler openers: "Bugungi kunda…", "Ma'lumki…"            |
| A small human detail ("imtihon kuni pasportni unutmang")           | Invented people, fake students, made-up quotes           |
| At most 1–2 emoji per Telegram post, only where they carry meaning | Emoji at the start of every line, ✅✅✅ lists           |

ru text is adapted from **our** uz text for a Russian-speaking reader, with its own natural rhythm (not a calque).

## 1a. Readable prose first: explain it, don't fill a form

"Narrative" here means **connected, easy-to-follow prose** (owner, 2026-12-11), not a spoken or conversational
style. Every post explains in order: what happened, why, who it touches, what that reader does next, so that a
9th-grader or a parent understands it on the first read. The archetype decides the angle and the order, not the texture.

- **Prose carries the post.** Paragraphs of 2–5 sentences linked by plain logic ("shuning uchun", "lekin", "bundan
  tashqari"). Explain any term the reader may not know (Rasch modeli, ruxsatnoma) in one simple clause. A news post has at most **one** table or list; an evergreen guide may have
  **two**. Use them only for real data (dates, scores, fees, documents, exam parts). No bold-labelled bullets, no "**Nima qilish kerak:**" blocks repeated under every heading.
- **Open with the news or the reader's situation, plainly.** The first two sentences say what happened and why it
  matters to this reader ("10-dekabrda Prezidentga taklif taqdim etildi: 11-sinf oxiridagi bitta imtihon ham bitiruv,
  ham oliy ta’limga qabul uchun hisobga olinadi."). No invented characters, no dramatic scene-setting.
- **Few, clear headings.** 0–4 `##` headings per news post, up to 6 in a guide, that tell the reader what the section says ("Kimga va qachon
  tegishli", "Sanalar nega o‘zgarishi mumkin"), not all questions, not all with colons. A short news post may have none.
- **Name a source once, where it matters,** in the sentence ("BMBA 9-dekabrda e’lon qildi"), then stop repeating
  "…xabariga ko‘ra" every paragraph; the rest live in `sources:`, which the page shows under the post. Our own estimate is said like a person says it
  ("ish kunlarini sanasak, bu taxminan 31-dekabr"), not stamped "bu bizning hisobimiz".
- **A short, clearly-ours judgement is allowed** when it helps the reader ("bu yangilik ko‘proq hozirgi 10-sinflarga
  tegishli"). Facts stay exactly as sourced.
- **End on the concrete thing,** not a formula. No "maqolani yangilaymiz" + `<AppCta />` + same calculator line every
  time; vary it, and skip what doesn't fit.
- **`<Lead>` is optional.** When used, it states the news and why it matters, in plain sentences, not an abstract.

### Easy on the first read (owner, 2026-12-24)

The owner wants posts that are very easy to understand and close to how people really write Uzbek.

- **Answer first.** The first 2–3 sentences answer the title completely: the date, the sum, the yes or no. Someone who
  reads only them leaves with the answer.
- **One idea per sentence.** Aim for 8–14 words. The gate (`check-posts.mjs`) fails a uz sentence over 22 words and a ru
  sentence over 25: split it, don't squeeze it.
- **The everyday word wins:** "pul", not "mablag‘"; "berish", not "taqdim etish"; "o‘tadi", not "o‘tkazilishi
  rejalashtirilgan" (unless it really is only planned).
- **Talk to the reader about an action:** "Ro‘yxatdan o‘ting", not "ro‘yxatdan o‘tish amalga oshiriladi".
- **Explain a term where it first appears,** in one short sentence, or leave the term out.
- **Models:** `matematika-milliy-sertifikati-2027` (evergreen guide), `189-ball-qanday-olinadi` (rule explained). Read
  one before writing; copy the clarity, not the shape.

### Natural written Uzbek, not translated English

Write correct, simple literary Uzbek (adabiy til) as a good newspaper or textbook writes it, not spoken Tashkent
speech. Cut these on sight:

- Calques and bureaucratic verbs: "amalga oshirmoq", "ega bo‘lmoq" (for "have"), "muhim ahamiyatga ega",
  "ta’kidlab o‘tmoq", "mavjud", "hisoblanadi" in every sentence, "Unda…" opening a sentence, "Bu hali taklif:".
- Colon headlines and colon sentences ("Qisqa javob: …", "Raqamga qarang: …", "X: Y va Z") more than once per post.
- Em-dash chains, semicolons.
- The same sentence opening twice in a paragraph.
- Colloquial fillers and spoken particles: "-ku", "-da", "xullas", "ochig‘i", "gap shundaki", "aytgancha". Write
  abbreviations as written (DTM, BMBA), never spelled out as spoken.
- Prefer short, complete sentences with the verb at the end and one idea each; normal Uzbek word order.

### Before / after (same facts)

Before (form-filled): "**Nima qilish kerak:** ruxsatnoma chiqishi bilan yuklab oling, telefonga ham, qog‘ozga ham
saqlang. Manzilni xaritadan bir kun oldin toping."

After (explained): "Ruxsatnoma chiqqan kuni uni yuklab oling va telefonda ham, qog‘ozda ham saqlang. Imtihon binosini
bir kun oldin xaritadan topib qo‘ying, shunda ertalab manzil qidirib vaqt yo‘qotmaysiz."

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

A Telegram post is clear, readable prose, not a card: 2–4 short paragraphs of prose, the
§1a rules in miniature. No bold headline line in every post (at most every other one), no `<blockquote>` by default,
no "Qisqa javob:" labels, and the link line is a natural sentence ("Qaysi sinfga qachon tegishini shu yerda yozdik:"),
not "Batafsil:".

When a published post is rewritten, update its channel message too (bots can edit their own messages at any age):
`node scripts/social/telegram-edit.mjs <messageId> <slug>`. The message id is in `automation/log/*.jsonl`
(`"pipeline":"telegram"` entries, matched by the first words of the text).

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

Read the draft aloud and remove:

- Openers/closers on autopilot: "Bugungi kunda", "Ushbu maqolada", "Xulosa qilib aytganda", "Muhimi shundaki".
- The skeleton every post used until 2026-12-11: `<Lead>` abstract → table → bold-labelled bullets → "Nega…?" →
  "Hozir nima qilish kerak?" → "maqolani yangilaymiz" → `<AppCta />`. If your draft has that shape, rewrite it.
- The default rule of three; lists where a paragraph would do; bold in every paragraph.
- Stacked adjectives and hype ("eng muhim, juda foydali, ajoyib imkoniyat").
- Every paragraph the same length; every section opening with the same construction.
- Labels instead of sentences: "Qisqa javob:", "Muhim:", "Eslatma:", "Bizning hisobimiz:".
- A stated takeaway at the end of each section ("Demak, …").

Then two tests. **Readability test:** would a 9th-grader or a parent understand every paragraph on the first read,
without it sounding like a press release or a form? **Logo test:** could a competitor paste it under their logo unchanged? If either
fails, rewrite: make it plainer, add the one thing only we say (a calculation, a step, a date for this reader), our voice.

## 5. Self-check (the reviewer runs it too)

- [ ] Archetype differs from the last 2 posts; hook type differs from the last 3 (blog and Telegram separately)
- [ ] Title has the search phrase first and a specific hook; ≤ 60 chars
- [ ] Lead answers, doesn't repeat the title
- [ ] `content/social/telegram/<slug>.html` exists, 300–900 chars, one link, allowed tags only, not the title+description
- [ ] No fact, number or quote added for effect; every one is in `sources:`
- [ ] Readable prose (§1a): prose carries it, tables/lists and headings within the limits, first 2–3 sentences answer the title, ends concrete
- [ ] Natural written Uzbek (§1a): no calques, colon labels, colloquial fillers or repeated attribution; passes the readability test
- [ ] No AI tells from §4

Write the archetype names into the PR body ("blog: Taqqoslash · telegram: Raqam") so the next run can rotate.
