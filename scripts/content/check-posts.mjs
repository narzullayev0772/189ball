#!/usr/bin/env node
// Gate for automated publishing: every changed post must pass the copy check against its own sources.
//   node scripts/content/check-posts.mjs [baseRef=origin/main]
// Also checks the rules a machine can check: uz + ru pair, title/description length, at least one source,
// no over-long sentences (copywriting §1a), and for a new uz post its hand-written Telegram text (copywriting skill §3).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

import {
  checkTelegramText,
  readTelegramText,
  telegramFile,
} from "../social/telegram-text.mjs";

const base = process.argv[2] ?? "origin/main";
let changed = [];
try {
  changed = execFileSync(
    "git",
    ["diff", "--name-only", "--diff-filter=AM", `${base}...HEAD`],
    { encoding: "utf8" },
  )
    .split("\n")
    .filter((f) => /^content\/blog\/(uz|ru)\/[^/]+\.mdx?$/.test(f));
} catch {
  console.error(`cannot diff against ${base}`);
  process.exit(2);
}
if (!changed.length) {
  console.log("no changed posts");
  process.exit(0);
}

const field = (fm, name) =>
  fm.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1];
let failed = false;
const fail = (file, msg) => {
  failed = true;
  console.log(`✗ ${file}: ${msg}`);
};

// Longest sentence a phone reader follows on the first read. Russian needs a few more words for the same thought.
const MAX_WORDS = { uz: 22, ru: 25 };
const longSentences = (text, max) =>
  text
    .replace(/^---[\s\S]*?\n---/, "") // frontmatter
    .replace(/^## (?:Manbalar|Источники)[\s\S]*$/m, "") // the source list
    .replace(/\$\$[\s\S]*?\$\$/g, "") // math blocks
    .replace(/\]\([^)]*\)/g, "]") // link targets
    .split("\n")
    .filter((line) => !/^\s*(\||#)/.test(line)) // tables and headings
    .flatMap((line) => line.split(/(?<=[.!?…])\s+(?=[\p{Lu}\p{N}«"“[])/u))
    .filter((s) => (s.match(/[\p{L}\p{N}‘’'-]+/gu) ?? []).length > max);

for (const file of changed) {
  const text = readFileSync(file, "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const title = field(fm, "title") ?? "";
  const description = field(fm, "description") ?? "";
  const sources = [...fm.matchAll(/url:\s*"?(https?:\/\/[^"\s}]+)/g)].map(
    (m) => m[1],
  );

  if (!title || title.length > 60)
    fail(file, `title must be 1–60 characters (${title.length})`);
  if (description.length < 120 || description.length > 160)
    fail(
      file,
      `description must be 120–160 characters (${description.length})`,
    );
  if (!sources.length) fail(file, "no sources in frontmatter");
  const max = MAX_WORDS[file.includes("/uz/") ? "uz" : "ru"];
  for (const s of longSentences(text, max))
    fail(file, `sentence over ${max} words, split it: "${s.slice(0, 90)}…"`);
  const twin = file.replace(
    /\/(uz|ru)\//,
    (_, l) => `/${l === "uz" ? "ru" : "uz"}/`,
  );
  if (!existsSync(twin)) fail(file, `missing its pair ${twin}`);

  const isNew = (() => {
    try {
      execFileSync("git", ["cat-file", "-e", `${base}:${file}`], {
        stdio: "ignore",
      });
      return false;
    } catch {
      return true;
    }
  })();
  if (file.includes("/uz/") && isNew) {
    const slug = file
      .split("/")
      .pop()
      .replace(/\.mdx?$/, "");
    const tg = readTelegramText(slug);
    if (!tg) fail(file, `missing its Telegram text ${telegramFile(slug)}`);
    else
      for (const p of checkTelegramText(tg, `https://189ball.uz/blog/${slug}/`))
        fail(telegramFile(slug), p);
  }

  // Only the uz original is compared with sources; ru is a translation of our own text.
  if (file.includes("/uz/") && sources.length) {
    try {
      execFileSync("node", ["scripts/content/overlap.mjs", file, ...sources], {
        stdio: "inherit",
      });
    } catch {
      fail(file, "copies its source (rules §1)");
    }
  }
}
console.log(failed ? "posts: FAILED" : `posts: ${changed.length} ok`);
process.exit(failed ? 1 : 0);
