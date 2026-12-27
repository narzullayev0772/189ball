# Plan (owner can edit from the Claude app)

Topics the autopilot writes next, top first. One line each; add "!" to force today.

Week of 2026-12-23 (from news and search demand, weekly run 2026-12-23). Dates below are from talimxabarlari.uz
(16 December); check them against BMBA before writing.

Written 23–24 December: the January language session and the whole first-half schedule are in
milliy-sertifikat-2027-jadvali; November results (with the appeal deadline) in milliy-sertifikat-natijalari-noyabr-2026;
grade 10 → technical college in 10-sinfdan-texnikumga-kochirish.

Topic mix since 24 December: about 7 in 10 evergreen, 3 in 10 news (`blog` skill §1). The query in brackets is the one the
post must answer. "SC" = seen in Search Console, `docs/seo/log.md` 2026-12-24.

Written 25 December: fizika-milliy-sertifikati-2027 [fizika milliy sertifikat 2027].
Written 24 December: matematika-milliy-sertifikati-2027 [matematika milliy sertifikat 2027], the model for the subject posts.

1. O‘quv yili choraklari va ta’tillar 2026–2027 [qishki dam olish kunlari; когда закончится третья четверть; весенние каникулы 2027] SC:
   one page for the whole year, uz + ru; link it from qishki-tatil-2026-2027
2. DTM 189 ball test: test qanday tuzilgan, qayerda mashq qilish mumkin [dtm 189 ball test] SC
3. Biologiya va kimyo milliy sertifikati 2027 [biologiya / kimyo milliy sertifikat 2027]: ro‘yxat 28-dekabr – 23-yanvar; two posts
4. Milliy sertifikat ball → DTM ball: sertifikat qabulda qanday hisoblanadi [milliy sertifikat necha ball beradi] (links to /ball-hisoblash/)
5. Majburiy fanlar bloki: 3 × 10 savol × 1,1 ball = 33 — qayerda ball yo‘qotiladi [majburiy fanlar dtm]
6. Ona tili milliy sertifikati 2027 [ona tili milliy sertifikat 2027]: ro‘yxat 5–20-fevral

News, only if it changes something for our reader:

- Going on to study without extra exams (address of 25 December, in yagona-davlat-imtihoni-9-11-sinf since 26 December):
  update that post when a decree or rules come out
- O‘qishni ko‘chirish, 10–20-yanvar: post refreshed 27 December, no change of dates announced by then. Check once more
  around 8 January
- Chet tili dekabr natijalari: when BMBA announces, update the existing post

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
