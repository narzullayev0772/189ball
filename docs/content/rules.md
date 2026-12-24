# Content rules — every skill and every agent follows these

Applies to blog posts, textbook pages, teacher plans and SEO copy on 189ball.uz.
A skill may add rules; it may never relax these.

## 1. Copyright: we summarise, we never copy

- **Write in our own words.** Read the source, close it, write the summary. No sentence longer than
  ~8 words may match the source. Quotes are allowed only when the exact wording matters (an official
  decree, a date, a score rule), at most 1–2 short sentences, in quotation marks, with the source named.
- **Facts are free, wording is not.** Dates, numbers, rules and names can be restated. Paragraphs, structure,
  headlines and images cannot be copied.
- **Every piece names its sources** with a link (`sources:` in frontmatter; the page shows them as "Manbalar / Источники").
- **No images from sources.** Use our own OG image, our own diagrams (SVG/MDX), or nothing.
- Official documents of state bodies (decrees, orders, official schedules) may be restated in full meaning,
  still with a link. **Textbooks are authored works**, even when the state hands them out for free; see §3.

## 2. Truth

- No invented numbers, quotes, people or reviews. Anything not confirmed by a source gets cut.
- Prefer official sources: uzbmb.uz / gov.uz/uzbmb (exams), uzedu.uz and eduportal.uz (schools, textbooks),
  lex.uz (laws). News sites (kun.uz, daryo.uz, gazeta.uz, talimtelekanali.uz) are second-hand; check the official source
  when it exists.
- Write a date on every time-bound claim ("2026-yil 14–23-iyul").
- Do not link to or promote direct competitors (sites selling DTM tests).

## 3. Files we offer for download (textbooks, plans)

Every file has a `license` field in its catalogue entry:

| `license`       | Meaning                                                                     | What the page does                                                                                                                                                    |
| --------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `official-free` | Published free for download by the ministry/portal (eduportal.uz, uzedu.uz) | Show the book, **download button = the official URL**. We may mirror it only after the owner confirms in writing that redistribution is allowed; then `mirror: true`. |
| `open`          | An open licence (CC BY, CC BY-SA, public domain)                            | We may host the file; credit the author and licence on the page.                                                                                                      |
| `unknown`       | Licence not found                                                           | **Link only**, never host.                                                                                                                                            |
| `restricted`    | Paid or "all rights reserved"                                               | Do not list.                                                                                                                                                          |

Never strip a file's original title page, author or publisher.

## 4. Languages and formats

- Every page exists in **uz (Latin) and ru**. uz is written first; ru is a translation of _our_ text, not of the source.
- Uzbek letters: `o‘ g‘` with U+2018 (‘), tutuq belgisi with U+2019 (’), as in `locales/uz.ts`.
- Formats: **MDX** by default (`.mdx`), plain Markdown when no components are needed,
  **LaTeX math inside MDX** (`$...$`, `$$...$$`, rendered by KaTeX) for formulas. A standalone `.tex`
  file is made only when a printable PDF is wanted (e.g. a teacher plan), and its PDF is built from it.

## 5. Publishing is automatic, the owner stays in control

- Content publishes **automatically** when it passes the gates: the reviewer role, the copy check
  (`scripts/content/overlap.mjs`), and the gates the autopilot runs before merging (typecheck, lint, uz+ru pairs, SEO audit, Lighthouse), repeated by
  the Netlify build (`scripts/content/netlify-gate.sh`). GitHub Actions can't run on this account.
  Nothing reaches `main` any other way.
- The owner controls everything from `automation/config.json` (pause all, pause one pipeline, `draft` mode = prepare
  but don't publish) and sees every action in the daily digest.
- Still needing the owner's explicit yes: hosting third-party files (§3), publishing **paid** tests, deleting
  published content, anything that changes an account (see the `browser` skill).
