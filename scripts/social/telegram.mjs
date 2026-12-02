#!/usr/bin/env node
// Post to the 189 Telegram channel through the Bot API (the bot must be an admin of the channel).
//   node scripts/social/telegram.mjs --text "<html>" [--photo <public url>] [--dry-run]
// Secrets: TELEGRAM_BOT_TOKEN. Channel: automation/config.json pipelines.telegram.channel (e.g. "@channel_189").
import { flag, need, opt, pipeline, record, sentToday } from "./lib.mjs";

const p = pipeline("telegram");
const text = opt("text");
const photo = opt("photo");
if (!text) {
  console.error("--text is required");
  process.exit(2);
}
if (sentToday("telegram") >= p.maxPerDay) {
  console.log(`telegram: daily limit ${p.maxPerDay} reached, not sent`);
  process.exit(0);
}
const body = photo
  ? { chat_id: p.channel, photo, caption: text, parse_mode: "HTML" }
  : {
      chat_id: p.channel,
      text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: false },
    };

if (flag("dry-run") || p.mode === "draft") {
  console.log(
    `telegram (${flag("dry-run") ? "dry run" : "draft mode"}) would send:`,
    JSON.stringify(body, null, 2),
  );
  process.exit(0);
}
if (!p.channel) {
  console.error("telegram: no channel in automation/config.json");
  process.exit(2);
}
const token = need("TELEGRAM_BOT_TOKEN");
const res = await fetch(
  `https://api.telegram.org/bot${token}/${photo ? "sendPhoto" : "sendMessage"}`,
  {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  },
);
const json = await res.json();
if (!json.ok) {
  console.error("telegram: failed:", json.description);
  process.exit(1);
}
record({
  pipeline: "telegram",
  messageId: json.result.message_id,
  text: text.slice(0, 80),
});
console.log(`telegram: sent, message ${json.result.message_id}`);
