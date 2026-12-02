#!/usr/bin/env node
// Instagram through the official Graph API (needs a Business/Creator account linked to a Meta app).
//   node scripts/social/instagram.mjs post --image <public https url> --caption "<text>" [--dry-run]
//   node scripts/social/instagram.mjs insights [--days 7]      → JSON on stdout, for the weekly digest
// Secrets: INSTAGRAM_TOKEN (long-lived). Account id: automation/config.json pipelines.instagram.userId.
// API version: IG_GRAPH_VERSION (default v23.0). Metric names change between versions: check Meta's docs if one fails.
import { flag, need, opt, pipeline, record, sentToday } from "./lib.mjs";

const VERSION = process.env.IG_GRAPH_VERSION ?? "v23.0";
const cmd = process.argv[2];
const p = pipeline("instagram");
const base = `https://graph.facebook.com/${VERSION}`;

async function call(path, params, method = "GET") {
  const url = new URL(`${base}/${path}`);
  const token = need("INSTAGRAM_TOKEN");
  const body = new URLSearchParams({ ...params, access_token: token });
  const res =
    method === "GET"
      ? await fetch(`${url}?${body}`)
      : await fetch(url, { method, body });
  const json = await res.json();
  if (json.error) throw new Error(`${path}: ${json.error.message}`);
  return json;
}

if (cmd === "post") {
  const image = opt("image");
  const caption = opt("caption");
  if (!image || !caption) {
    console.error("post needs --image <public url> and --caption");
    process.exit(2);
  }
  if (sentToday("instagram") >= p.maxPerDay) {
    console.log(`instagram: daily limit ${p.maxPerDay} reached`);
    process.exit(0);
  }
  if (flag("dry-run") || p.mode === "draft") {
    console.log(
      `instagram (${flag("dry-run") ? "dry run" : "draft mode"}) would post`,
      { image, caption },
    );
    process.exit(0);
  }
  // Two steps: create a media container, then publish it.
  const container = await call(
    `${p.userId}/media`,
    { image_url: image, caption },
    "POST",
  );
  const published = await call(
    `${p.userId}/media_publish`,
    { creation_id: container.id },
    "POST",
  );
  record({
    pipeline: "instagram",
    mediaId: published.id,
    caption: caption.slice(0, 80),
  });
  console.log(`instagram: published ${published.id}`);
} else if (cmd === "insights") {
  const days = Number(opt("days") ?? 7);
  const since = Math.floor(Date.now() / 1000) - days * 86400;
  const until = Math.floor(Date.now() / 1000);
  if (flag("dry-run")) {
    console.log(
      `instagram insights (dry run): account ${p.userId || "<unset>"}, last ${days} days`,
    );
    process.exit(0);
  }
  const account = await call(`${p.userId}/insights`, {
    metric: "reach,views,profile_views,accounts_engaged,follows_and_unfollows",
    period: "day",
    metric_type: "total_value",
    since,
    until,
  });
  const media = await call(`${p.userId}/media`, {
    fields: "id,caption,timestamp,permalink,like_count,comments_count",
    limit: 10,
  });
  console.log(
    JSON.stringify(
      { days, account: account.data, recentPosts: media.data },
      null,
      2,
    ),
  );
} else {
  console.error("usage: instagram.mjs post|insights …");
  process.exit(2);
}
