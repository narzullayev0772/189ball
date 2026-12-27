# Plan (owner can edit from the Claude app)

Topics the autopilot writes next, top first. One line each; add "!" to force today.

Week of 2026-12-28 (weekly run 2026-12-27). Exam dates below were read again on talimxabarlari.uz/85456 on 27 December; check
BMBA's channel (t.me/BaholashUz) for changes before writing.

Topic mix since 24 December: about 7 in 10 evergreen, 3 in 10 news (`blog` skill §1), 3–4 posts a week. The query in brackets
is the one the post must answer. "SC" = seen in Search Console, `docs/seo/log.md` 2026-12-24.

Written 23–25 December: milliy-sertifikat-2027-jadvali, 10-sinfdan-texnikumga-kochirish, matematika-milliy-sertifikati-2027 (the
model for the subject posts), fizika-milliy-sertifikati-2027.

1. O‘quv yili choraklari va ta’tillar 2026–2027 [qishki dam olish kunlari; когда закончится третья четверть; весенние каникулы 2027] SC:
   one page for the whole year, uz + ru; link it from qishki-tatil-2026-2027. The spring dates need an official source: search
   shows only a second-hand 21–27 March, and the longer winter break may move the quarters
2. Biologiya milliy sertifikati 2027 [biologiya milliy sertifikat 2027]: ro‘yxat 28-dekabr – 23-yanvar, imtihon 13-fevral – 7-mart
3. Kimyo milliy sertifikati 2027 [kimyo milliy sertifikat 2027]: same dates; publish both well before 23 January
4. DTM 189 ball test: test qanday tuzilgan, qayerda mashq qilish mumkin [dtm 189 ball test] SC
5. Rash modeli: milliy sertifikat bali qanday hisoblanadi [milliy sertifikat ball qanday hisoblanadi]: BMBA says the method did not
   change, only how scores from 75 up are shown (talimxabarlari.uz/86104, 27 December); link it from the subject posts
6. Milliy sertifikat ball → DTM ball: sertifikat qabulda qanday hisoblanadi [milliy sertifikat necha ball beradi] (links to /ball-hisoblash/)
7. Majburiy fanlar bloki: 3 × 10 savol × 1,1 ball = 33 — qayerda ball yo‘qotiladi [majburiy fanlar dtm]
8. Ona tili milliy sertifikati 2027 [ona tili milliy sertifikat 2027]: ro‘yxat 5–20-fevral, so late January is early enough

Updates to old posts (for days without a new post):

- boshlangich-sinf-oqituvchilari-milliy-sertifikat-natija: results are now expected 6–7 January (talimxabarlari.uz/86078,
  27 December); the post says 31 December or 6 January at the latest, by our own count. Update again when they are out
- milliy-sertifikat-2027-jadvali: from 29 December the January language sign-up is over; the title description and first lines
  still lead with it. First check whether BMBA extended it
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
