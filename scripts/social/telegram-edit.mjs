#!/usr/bin/env node
// Replace the text of a channel message the bot already sent with a post's current Telegram text
// (content/social/telegram/<slug>.html). Used when a published post is rewritten; it doesn't send anything new.
//   node scripts/social/telegram-edit.mjs <messageId> <slug> [--dry-run]
// Secrets: TELEGRAM_BOT_TOKEN. Channel: automation/config.json pipelines.telegram.channel.
import { flag, need, pipeline, record } from "./lib.mjs";
import { checkTelegramText, readTelegramText } from "./telegram-text.mjs";

const [messageId, slug] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!messageId || !slug) {
  console.error("usage: telegram-edit.mjs <messageId> <slug> [--dry-run]");
  process.exit(2);
}
const p = pipeline("telegram");
const text = readTelegramText(slug);
if (!text) {
  console.error(`telegram-edit: no Telegram text for ${slug}`);
  process.exit(2);
}
const problems = checkTelegramText(text, `https://189ball.uz/blog/${slug}/`);
if (problems.length) {
  console.error(`telegram-edit: ${slug}: ${problems.join("; ")}`);
  process.exit(1);
}
const body = {
  chat_id: p.channel,
  message_id: Number(messageId),
  text,
  parse_mode: "HTML",
  link_preview_options: { is_disabled: false },
};
if (flag("dry-run") || p.mode === "draft") {
  console.log(`telegram-edit (${flag("dry-run") ? "dry run" : "draft mode"}): would edit ${messageId} → ${slug}`);
  process.exit(0);
}
const token = need("TELEGRAM_BOT_TOKEN");
const res = await fetch(`https://api.telegram.org/bot${token}/editMessageText`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});
const json = await res.json();
if (!json.ok) {
  console.error(`telegram-edit: ${messageId} failed: ${json.description}`);
  process.exit(1);
}
record({ pipeline: "telegram-edit", messageId: Number(messageId), slug });
console.log(`telegram-edit: message ${messageId} updated (${slug})`);
