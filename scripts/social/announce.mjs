#!/usr/bin/env node
// After a deploy: announce posts added between two commits.
//   node scripts/social/announce.mjs <fromSha> <toSha> [--dry-run]
// For each new uz post: wait until its page is live (Netlify deploys after the push), post it to Telegram,
// then submit the uz + ru URLs to IndexNow (Bing, Yandex). Google picks them up from the sitemap.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

import { config, flag } from "./lib.mjs";
import { checkTelegramText, readTelegramText } from "./telegram-text.mjs";

const SITE = "https://189ball.uz";
const [from, to] = process.argv.slice(2);
const dry = flag("dry-run");

const added = execFileSync(
  "git",
  ["diff", "--name-only", "--diff-filter=A", `${from}..${to}`],
  { encoding: "utf8" },
)
  .split("\n")
  .filter((f) => /^content\/blog\/uz\/[^/]+\.mdx?$/.test(f));
if (!added.length) {
  console.log("announce: no new posts");
  process.exit(0);
}

const field = (fm, name) =>
  fm.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1] ?? "";
const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function waitLive(url, minutes = 15) {
  for (let i = 0; i < minutes * 2; i++) {
    const res = await fetch(url, { method: "HEAD" }).catch(() => null);
    if (res?.ok) return true;
    await new Promise((r) => setTimeout(r, 30_000));
  }
  return false;
}

const urls = [];
for (const file of added) {
  const slug = file
    .split("/")
    .pop()
    .replace(/\.mdx?$/, "");
  const fm =
    readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const url = `${SITE}/blog/${slug}/`;
  if (!dry && !(await waitLive(url))) {
    console.error(`announce: ${url} is not live after 15 min, skipped`);
    continue;
  }
  urls.push(url, `${SITE}/ru/blog/${slug}/`);
  // The copywriting skill writes a Telegram text per post; the title + description template is only a fallback.
  const custom = readTelegramText(slug);
  const problems = custom
    ? checkTelegramText(custom, url)
    : ["no content/social/telegram file"];
  if (custom && problems.length)
    console.error(`announce: ${slug} Telegram text: ${problems.join("; ")}`);
  const text =
    custom && !problems.length
      ? custom
      : `<b>${escape(field(fm, "title"))}</b>\n\n${escape(field(fm, "description"))}\n\n${url}`;
  execFileSync(
    "node",
    [
      "scripts/social/telegram.mjs",
      "--text",
      text,
      ...(dry ? ["--dry-run"] : []),
    ],
    {
      stdio: "inherit",
    },
  );
}

if (urls.length && config.pipelines.seo.enabled && !config.paused) {
  const key = readdirSync("public")
    .find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
    ?.replace(".txt", "");
  const body = {
    host: "189ball.uz",
    key,
    keyLocation: `${SITE}/${key}.txt`,
    urlList: urls,
  };
  if (dry) console.log("indexnow (dry run):", JSON.stringify(body));
  else {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
    });
    console.log(`indexnow: HTTP ${res.status} for ${urls.length} URLs`);
  }
}
