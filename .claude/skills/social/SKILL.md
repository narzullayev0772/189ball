---
name: social
description: Post 189's content to Telegram and Instagram and read their statistics (Instagram insights, Telegram views) - captions in uz and ru, images from our own Open Graph cards, limits and switches from automation/config.json. Use for "post to Telegram", "Instagram post", "Instagram insights", "how did our posts do", and in the autopilot's daily and weekly runs.
---

# Social: Telegram and Instagram

Read `docs/content/rules.md`: social posts follow the same rules as the site (own words, real facts, a link back).

## Channels and how we reach them

| Channel                      | Post                                                                                                                                          | Read stats                                                                                       | Secret                                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------- |
| Telegram channel             | `node scripts/social/telegram.mjs --text "<html>" [--photo <url>]`, run for new blog posts by the autopilot after each merge (`announce.mjs`) | View counts are not in the Bot API: use the `browser` skill on `t.me/s/<channel>` (public views) | `TELEGRAM_BOT_TOKEN`                   |
| Instagram (Business/Creator) | `node scripts/social/instagram.mjs post --image <public url> --caption "…"`                                                                   | `node scripts/social/instagram.mjs insights --days 7`                                            | `INSTAGRAM_TOKEN` + `userId` in config |

- Always try `--dry-run` first in a new session. Switches, modes and daily limits live in `automation/config.json`; the
  scripts obey them by themselves.
- Use the official APIs. Use the `browser` skill (Claude in Chrome) only for what an API cannot do, and never to
  automate likes, follows or comments (against Instagram's terms; it gets accounts banned).

## Writing posts

Every word follows the `copywriting` skill (voice, archetypes, rotation, AI-tell pass).

- Telegram: the text for a blog post lives in `content/social/telegram/<slug>.html`, written with the post and sent by
  `announce.mjs`. A Telegram-only post (no blog page) uses the same rules and goes through `telegram.mjs --text`.
  uz in the main channel; ru only if there is a ru channel.
- Instagram: needs an image. Use the page's Open Graph card (1200×630) or a 1080×1080 card made the same way
  (`lib/og-image.tsx`). Caption: hook line, 3–5 short lines, "Havola profilda" (links in captions aren't clickable),
  5–10 relevant hashtags (#dtm #abituriyent #189ball).
- Never post personal data, other people's photos, or results of named students without their consent.

## Weekly report (for the autopilot digest)

Instagram: reach, views, profile views, follows; top 3 posts by engagement. Telegram: views per post from `t.me/s/`.
Say what to repeat and what to drop, in 3 lines.
