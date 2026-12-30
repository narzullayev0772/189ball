# Plan (owner can edit from the Claude app)

Topics the autopilot writes next, top first. One line each; add "!" to force today.

Week of 2026-12-28 (weekly run 2026-12-27). Exam dates below were read again on talimxabarlari.uz/85456 on 27 December; check
BMBA's channel (t.me/BaholashUz) for changes before writing.

Topic mix since 24 December: about 7 in 10 evergreen, 3 in 10 news (`blog` skill §1), 3–4 posts a week. The query in brackets
is the one the post must answer. "SC" = seen in Search Console, `docs/seo/log.md` 2026-12-24.

Written 23–25 December: milliy-sertifikat-2027-jadvali, 10-sinfdan-texnikumga-kochirish, matematika-milliy-sertifikati-2027 (the
model for the subject posts), fizika-milliy-sertifikati-2027.
Written 28–30 December: oquv-yili-choraklari-2026-2027, biologiya-milliy-sertifikati-2027, kimyo-milliy-sertifikati-2027
(3 of 4 posts this week).

1. DTM 189 ball test: test qanday tuzilgan, qayerda mashq qilish mumkin [dtm 189 ball test] SC
2. Rash modeli: milliy sertifikat bali qanday hisoblanadi [milliy sertifikat ball qanday hisoblanadi]: BMBA says the method did not
   change, only how scores from 75 up are shown (talimxabarlari.uz/86104, 27 December); link it from the subject posts
3. Milliy sertifikat ball → DTM ball: sertifikat qabulda qanday hisoblanadi [milliy sertifikat necha ball beradi] (links to /ball-hisoblash/)
4. Majburiy fanlar bloki: 3 × 10 savol × 1,1 ball = 33 — qayerda ball yo‘qotiladi [majburiy fanlar dtm]
5. Ona tili milliy sertifikati 2027 [ona tili milliy sertifikat 2027]: ro‘yxat 5–20-fevral, so late January is early enough

Updates to old posts (for days without a new post):

- FIRST on 31 December: PR #63 was merged but not live at 01:36 UTC. If the site is up to date, run the two commands in
  automation/log/2026-12-30.md (Telegram, IndexNow), then delete this line
- oquv-yili-choraklari-2026-2027: the spring dates (21–27 March) are the standing rule. Look for a ministry notice in early and
  mid-March (in 2026 it came two days ahead) and update the post and Telegram message 28
- boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija: says 6–7 January since 30 December. Update again when results are out
- BMBA voice chat of 29 December (t.me/BaholashUz/12678, 1 h 26 min): only the list of questions is readable here, no written
  answers yet. Look for a recap in the news. Minutes that matter: 31:31 and 51:14 (chemistry, biology: format, number of tasks),
  50:38 (alphabet), 1:10:51 (physics: paper or computer), 53:05 (Rasch). Correct the subject posts if anything changed, then
  drop the voice-chat paragraph from the chemistry post
- milliy-sertifikat-2027-jadvali: from 12 January the first lines
  must lead with biology and chemistry (physics sign-up closes 11 January)
- O‘qishni ko‘chirish, 10–20-yanvar: check once more around 8 January for a change of dates
- Chet tili dekabr natijalari: the speaking part runs to about 30 December; when BMBA announces, update the existing post
- Going on to study without extra exams (address of 25 December, in yagona-davlat-imtihoni-9-11-sinf): update when a decree or
  rules come out

Rewritten 25 December: milliy-sertifikat-natijalari-noyabr-2026 (title and first lines; ru had 125 impressions, 0 clicks).
Check its clicks in Search Console in mid-January.

## When the app is live in the stores (owner approved 25 December; do not start before)

- [ ] `config/site.ts`: fill `appStoreUrl` and `googlePlayUrl`; check the buttons on home, the calculator and `/install/`
- [ ] JSON-LD: add `MobileApplication` (name, operatingSystem, store URLs, free offer) to home and `/install/`. Add
      `aggregateRating` only from real store ratings
- [ ] Texts that say "Tez orada" / "Скоро" in `locales/uz.ts` and `ru.ts` (`hero.comingSoon`, `store.soon`)
- [ ] Request indexing of `/`, `/ru/` and `/install/` in Search Console

## Once a year

- [ ] Autumn 2027, when BMBA updates dataset 4-007-0006: rerun `scripts/content/passing-scores.mjs` with the new `YEAR`, then
      update the year, dates and minimum scores in `admission` (`locales/`) and `lib/passing-scores.ts`
