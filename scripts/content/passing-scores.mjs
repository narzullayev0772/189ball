#!/usr/bin/env node
// Rebuilds public/data/passing-scores.json, the data behind /ballim-bilan-qayerga-kiraman/.
//   node scripts/content/passing-scores.mjs
// Source: BMBA's open dataset 4-007-0006 (passing scores of the last admission, state universities). The portal's terms
// (https://data.egov.uz/copyrights) allow copying, publishing and commercial use.
// BMBA replaces it once a year, in autumn: rerun then, and set YEAR to the admission the new file describes.
import { writeFileSync } from "node:fs";

const YEAR = 2026;
const ID = "611122b5db32b99538e08274";
const URL = `https://data.egov.uz/apiData/MainData/GetByFile?id=${ID}&fileType=1&lang=1`;
const FORMS = ["Kunduzgi", "Kechki", "Masofaviy", "Dual"];
const LANGS = [
  "O`zbek",
  "Rus",
  "Qoraqalpoq",
  "Qozoq",
  "Tadjik",
  "Turkman",
  "Qirgiz",
];

// One apostrophe style across the site (rules §4): o‘ g‘ with U+2018, tutuq belgisi with U+2019.
const clean = (s) =>
  s
    .replace(/(?<=[OoGg])['ʻ]/g, "‘")
    .replace(/['ʼʻ]/g, "’")
    .replace("univeristeti", "universiteti") // typo in the source
    .replace(/\s+/g, " ")
    .trim();

const indexOf = (list, value) => {
  const i = list.indexOf(value);
  if (i < 0) throw new Error(`unknown value "${value}"`);
  return i;
};
const intern = (list, map, key, value) => {
  if (!map.has(key)) map.set(key, list.push(value) - 1);
  return map.get(key);
};

const res = await fetch(URL);
if (!res.ok) throw new Error(`data.egov.uz: HTTP ${res.status}`);
const source = await res.json();

const universities = [];
const programmes = [];
const uniIndex = new Map();
const programmeIndex = new Map();
const rows = [];
for (const r of source) {
  const grant = Number(r.ballgr);
  const contract = Number(r.ballk);
  if (![grant, contract].every((n) => n >= 0 && n <= 189))
    throw new Error(`bad score: ${JSON.stringify(r)}`);
  if (!grant && !contract) continue; // nobody was admitted, so there is no passing score
  const uni = clean(r.OTM);
  const name = clean(r.dirnm);
  rows.push([
    intern(universities, uniIndex, uni, uni),
    intern(programmes, programmeIndex, `${r.dirid}|${name}`, [r.dirid, name]),
    indexOf(FORMS, r.emnm),
    indexOf(LANGS, r.langnm),
    Number(r.grantnm),
    Number(r.contractnm),
    grant,
    contract,
  ]);
}
if (rows.length < 4000) throw new Error(`only ${rows.length} rows, not saved`);

writeFileSync(
  "public/data/passing-scores.json",
  JSON.stringify({ year: YEAR, universities, programmes, rows }) + "\n",
);
console.log(
  `${rows.length} rows, ${universities.length} universities, ${programmes.length} programmes`,
);
