// The hand-written Telegram text for a blog post (copywriting skill §3): content/social/telegram/<slug>.html.
// Used by announce.mjs (to send it) and check-posts.mjs (to gate the merge).
import { existsSync, readFileSync } from "node:fs";

const ALLOWED = new Set([
  "b",
  "i",
  "u",
  "s",
  "a",
  "blockquote",
  "code",
  "pre",
  "tg-spoiler",
]);

export const telegramFile = (slug) => `content/social/telegram/${slug}.html`;

export function readTelegramText(slug) {
  const file = telegramFile(slug);
  return existsSync(file) ? readFileSync(file, "utf8").trim() : null;
}

// Problems with a text, as human-readable strings; empty when it is fine to send.
export function checkTelegramText(text, url) {
  const problems = [];
  const visible = text.replace(/<[^>]+>/g, "");
  if (visible.length < 300 || visible.length > 900)
    problems.push(
      `must be 300–900 characters without tags (${visible.length})`,
    );
  const links = text.match(/https?:\/\/\S+?(?=["<\s]|$)/g) ?? [];
  if (!links.includes(url)) problems.push(`must link to ${url}`);
  if (new Set(links).size > 1) problems.push("only one link allowed");
  for (const [, tag] of text.matchAll(/<\/?([a-z-]+)/g))
    if (!ALLOWED.has(tag))
      problems.push(`tag <${tag}> is not allowed in Telegram HTML`);
  return problems;
}
