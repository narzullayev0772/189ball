# 189ball — Agent Guide

Static marketing and content site for the 189 app (`189ball.uz`): Next.js 16 static export, uz at `/`, ru at `/ru/`.
See `README.md` for commands and where things live.

## Read first

1. `docs/content/rules.md`: copyright (we summarise, never copy), truth, download licences, languages. **Mandatory for any content.**
2. The skill for your task, in `.claude/skills/<name>/SKILL.md`. Any agent (Claude, Antigravity, Copilot, Codex, Gemini)
   follows the same skill file:

| Skill           | Use it for                                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| `orchestrate`   | Splitting a big job into tasks, handing them to agents, reviewing their work. Claude is the lead.          |
| `blog`          | Researching education news/topics and writing original uz + ru posts (MDX, LaTeX math)                     |
| `seo`           | Auditing (`node .claude/skills/seo/scripts/audit.mjs out`), fixing, submitting and watching search results |
| `textbooks`     | The textbook catalogue (PDF and other formats) behind subject pages, with licence checks                   |
| `autopilot`     | The scheduled engine: runs every pipeline, publishes behind the gates, writes the owner's digest           |
| `social`        | Telegram and Instagram posts and insights                                                                  |
| `copywriting`   | 189's voice; rotating post archetypes and hooks so blog and Telegram posts never share one template        |
| `browser`       | Claude in Chrome for dashboards no API covers (Search Console, Yandex, Meta)                               |
| `teacher-plans` | Calendar-thematic plans for teachers, published at the start of the school year, "this week" all year      |

## Automation

Everything runs on its own: the `autopilot` skill, controlled by `automation/config.json`. The full architecture and
the owner's setup notes are in the private repo (`189-server/docs/landing/`).

## The team

Six roles (researcher, writer, librarian, frontend-dev, seo-auditor, reviewer) under a lead, connected through task
files in `docs/tasks/`. See `docs/team.md`. Work is dispatched with `scripts/agents/dispatch.sh <role> <task>`:
external agents first, Claude only when they are all out of quota.

## Branches (owner, 2026-12-27)

- `main` holds only tested work. Finished but untested work waits in `version/vX.Y.Z/release` (now `version/v1.1.0/release`), opened from `main`.
- A finished task branch is merged into the version branch and deleted right after. The version branch goes into `main` only after the test and the
  owner's "ok".
- The autopilot's own content pull requests still go to `main` behind their gates (`automation/schedule-prompt.md`).

## Rules for every change

- Stay inside the scope your task file gives (`docs/tasks/…`). No new dependencies unless the task lists them.
- `pnpm typecheck && pnpm lint && pnpm seo` must pass (build + SEO audit + Lighthouse, SEO score 100).
- All page text lives in `locales/` (or `content/` for posts, books and plans), in **both** uz and ru.
- Publishing is automatic behind the gates in `docs/content/rules.md` §5; the owner controls it in `automation/config.json`.
