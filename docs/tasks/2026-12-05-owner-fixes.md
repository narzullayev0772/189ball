# Task: owner requests 2026-12-05 — switch off the tests pipeline; fix /ru/delete-account/ description

Role: frontend-dev → reviewer
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): automation/config.json (pipelines.tests.enabled → false), locales/legal.ts (ru.deleteAccount.description only)
Out of scope: everything else; no new dependencies
Owner (2026-12-05, from the app): tests pipeline "turn off (vaqtincha)"; delete-account description "fix it now".
Done when:

- [ ] tests.enabled is false, nothing else in config changed
- [ ] ru description 70–170 chars, true to the page text (Telegram bot or email, what is deleted, what is kept)
- [ ] pnpm typecheck && pnpm lint && pnpm seo pass with 0 warnings for /ru/delete-account/

Status: claude (no agent available, 2026-12-05 03:16)

## Review

Approved. Diff: config tests.enabled true → false (only change); ru deleteAccount.description now 117 chars, matches the page (bot or email, deleted data, kept payment records). Gates: typecheck, lint, pnpm seo (22 pages, 0 errors, 0 warnings, Lighthouse passed), check-posts (no posts).
