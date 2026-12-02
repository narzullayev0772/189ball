---
name: browser
description: Use Claude in Chrome (the owner's logged-in browser) for the jobs no API covers - Google Search Console, Yandex Webmaster and Bing Webmaster checks and "request indexing", Telegram channel view counts, Instagram/Meta dashboards, checking the live site as a visitor. Use when the owner says "check in Chrome", "Search Console", "Yandex Webmaster", or when another skill says an API cannot do it.
---

# Browser (Claude in Chrome)

Claude in Chrome acts in the owner's own browser, with the owner's logins. That makes it powerful and risky, so:

## Rules

1. **API first.** If a script or MCP server can do it (`scripts/social/*`, a Search Console MCP), use that. The browser is
   for what is left.
2. **Read freely, change carefully.** Reading dashboards and copying numbers is fine. Clicking anything that changes
   an account (settings, deleting, ads, payments, adding users, removing URLs) needs the owner's yes in the chat first,
   unless the owner wrote it into `automation/plan.md` as a standing instruction.
3. Never type passwords or 2FA codes, never solve captchas, never change account security. If a login is needed,
   stop and ask the owner to sign in.
4. No like/follow/comment automation on social networks.
5. Write what you saw into the right log (`docs/seo/log.md`, the digest), with the date. Numbers only, no screenshots
   of personal data.

## Jobs

| Job              | Where                                           | Steps                                                               |
| ---------------- | ----------------------------------------------- | ------------------------------------------------------------------- |
| Indexing check   | search.google.com/search-console → Pages        | Indexed / not indexed counts, top reasons, new errors               |
| Request indexing | Search Console → URL inspection                 | For each new URL from the last publish (max 10/day, Google's limit) |
| Queries          | Search Console → Performance (last 7 days)      | Top 20 queries: clicks, impressions, position → seo log             |
| Yandex           | webmaster.yandex.com → Indexing, Search queries | Same as above; re-crawl new URLs                                    |
| Bing             | bing.com/webmasters                             | Indexing and IndexNow status                                        |
| Telegram views   | `https://t.me/s/<channel>`                      | Views per post for the weekly report                                |
| Live check       | 189ball.uz on phone width                       | New pages load, look right, links work                              |

The owner must install Claude in Chrome and be signed in to these sites. This only works from a session that can reach
the owner's browser (desktop app / Chrome extension), not from a scheduled cloud session.
