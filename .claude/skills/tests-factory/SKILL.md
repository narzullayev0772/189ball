---
name: tests-factory
description: Build a DTM practice test automatically - write original questions, have two independent solvers check every answer key, then upload the free test and publish it. Use when the tests scheduled task runs, or the owner says "make a test", "add questions for <subject>".
---

# Tests factory

A wrong answer key costs students points and costs 189 trust. **The accuracy gate is not optional.**
Switch and limits: `automation/config.json` → `pipelines.tests`. The robot token (`SERVICE_TOKEN_189`) can create
questions and free tests and edit only its own; it never sets a price.
**Free tests publish by themselves once the gate passes (owner, 2026-12-24)**, so nobody checks after you: when in doubt, drop
the question. `mode: "draft"` brings back drafts for the owner.

**This repo is public.** Questions, keys and solver answers stay in `/tmp/tests-factory` and in the admin panel. Never
put one in git, a pull request, a log or a digest: there, name only the test's title, id and numbers.

## 1. Start

`node scripts/tests/pack.mjs status`. Paused, off, or limit reached → say so in the report and stop.
Pick one subject and one topic, not in the status list:

- rotate the subject: matematika, fizika, kimyo, biologiya, ona_tili, tarix, geografiya, informatika, ingliz_tili
  (the one used longest ago goes first; the owner's request goes before everything);
- the topic is one chapter of the school programme for grades 7–11, narrow enough for 25 questions;
- prefer topics whose answers can be proven (calculation, rule, definition). For history, literature and geography use
  only facts that two sources agree on, and note the sources in `solution`.

## 2. Write the pack

Write 28 questions to `/tmp/tests-factory/pack.json` (some will be dropped):

```json
{
  "subject": "matematika",
  "topicUz": "Arifmetik progressiya",
  "topicRu": "Арифметическая прогрессия",
  "source": "189 jamoasi",
  "questions": [
    {
      "text": "…",
      "options": ["…", "…", "…", "…"],
      "answer": "B",
      "difficulty": "STANDARD",
      "solution": "…"
    }
  ]
}
```

- **Original questions only.** Never copy or paraphrase a book's or a site's question (`docs/content/rules.md` §1).
- Exactly 4 options, one right. Each wrong option is a mistake a real student makes, not filler. No "all / none of the above".
- About 7 `LOW`, 12 `STANDARD`, 7 `HIGH`, 2 `EXPERT`; vary the question type, not only the numbers.
- Text questions only: nothing that needs a picture. Maths and chemistry in LaTeX `$…$`; units outside the italics.
- Clear literary Uzbek (Latin, `o‘ g‘` U+2018, tutuq `’` U+2019). Solve each one yourself before writing its key.

Then `node scripts/tests/pack.mjs prepare /tmp/tests-factory/pack.json` checks the form, drops duplicates of the bank,
shuffles the options, and splits `blind.json` from the key.

## 3. The gate: two independent solvers

Start two `solver` agents in parallel, one on `opus` and one on `sonnet`. Give each only: the path of `blind.json`, its own output
path outside that folder (`/tmp/tests-factory/solver-opus.json`, `/tmp/tests-factory/solver-sonnet.json`) and its name.
Never tell them the key, your doubts, or the other's answers.

`node scripts/tests/pack.mjs verify <dir> <a.json> <b.json>` keeps a question only when both solvers match the key.

- Never edit a solver's file, and never change a key to match the solvers. A rejected question is gone.
- Fewer than 15 left → write new questions for the gap and repeat §2–3 with the whole pack, once. Still short → stop and report.
- More than a third rejected → something is wrong with the writing: say so in the report.

Then read the verified questions once as a student: unclear wording or two defensible answers → remove that
question from the pack and repeat from `prepare`.

## 4. Upload

`node scripts/tests/pack.mjs upload <dir>` creates the questions and a free DRAFT test, reads it back and compares it with
the verified pack. If it stops half-way, run the same command again: it continues. Never call the API by hand
to get around an error.

Then `node scripts/tests/pack.mjs publish <dir>`. It publishes only this verified, free test and only in `auto` mode. If it is
refused (the token may lack `tests:publish-free`), leave the DRAFT and put the exact error in the report.

## 5. Report

Change nothing in git: no commit, branch or pull request (the weekly count comes from the API). End with a phone-sized report in Uzbek:

```text
189 testlar · 2026-12-28 · 1 ta test chiqdi
Matematika: Arifmetik progressiya — 24 savol (28 yozildi, 4 tasi rad etildi)
Tekshiruv: opus va sonnet, 24/24 mos
Holati: PUBLISHED (yoki: DRAFT, sababi …) · id …
```
