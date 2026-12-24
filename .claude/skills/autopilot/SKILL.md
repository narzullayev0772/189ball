---
name: autopilot
description: The scheduled engine that runs 189's content and marketing on its own - blog posts, SEO, textbooks, teacher plans, Telegram and Instagram posts, DTM tests - publishes what passes the automatic gates, and sends the owner a daily and weekly digest. Use when a scheduled task fires ("autopilot daily", "autopilot weekly"), when the owner asks "what did the autopilot do", or to pause/resume/change a pipeline ("pause Instagram", "blog to draft mode").
---

# Autopilot

The owner plans and checks from the Claude mobile app; everything else runs here. Architecture, schedule and
secrets: `189-server/docs/landing/automation.md` (private repo). Rules: `docs/content/rules.md`. The team: `docs/team.md`.

## 0. Always first

1. Read `automation/config.json`. `paused: true` → write "paused" in the digest and stop. A pipeline with
   `enabled: false` is skipped. `mode: "draft"` → do the work, open the pull request, but **do not enable auto-merge**
   and do not post to social networks.
2. Read the last digest (`automation/digests/`) for unfinished work and owner notes.
   **Missed runs:** compare the date of the last digest with today. If a day is missing, put it first in the digest
   ("⚠ 15–22 dekabr: ishlamadi") with the cause if you can see it. A run that never started can't report itself.
3. Respect limits (`maxPerDay`, `maxPerWeek`), counted in `automation/log/`.

## Schedule (Asia/Tashkent)

| When             | Job                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------- |
| Daily 06:10      | Daily run (§1)                                                                         |
| Monday           | Also: textbooks link check; teacher plans "this week" check                            |
| Sunday 18:40     | Weekly run (§3)                                                                        |
| Tue, Fri 13:10   | Tests: its own scheduled task, `tests-factory` skill. The daily run never builds tests |
| 15 August        | Teacher plans and textbooks for the new school year                                    |
| After each merge | IndexNow (+ Telegram) via `scripts/social/announce.mjs`, run by this session (§2)      |

## 1. Daily run

| Order | Pipeline                 | Steps                                                                                                                                                                         |
| ----- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | blog                     | `blog` + `copywriting` skills: topic from the plan (about 7 in 10 evergreen, 3 in 10 news; `blog` §1) → researcher → writer (rotated archetype, Telegram text) → reviewer. Run `node scripts/content/overlap.mjs` against every source. |
| 2     | textbooks / teacherPlans | Only on the days in the schedule below; `textbooks` / `teacher-plans` skills; link checks.                                                                                    |
| 3     | seo                      | `pnpm seo`; errors become frontend-dev fixes in the same run.                                                                                                                 |
| 4     | publish                  | One branch `auto/<date>`, one pull request to `main`, then merge only after the gates pass in this session (§2)                                                               |
| 5     | digest                   | Write `automation/digests/<date>.md` and end the session with its summary (the owner reads it in the app).                                                                    |

**Pace:** 3–4 good posts a week (`maxPerWeek`), not two every day. On a day without a new post, improve one old post:
answer the title faster, split long sentences, add internal links, correct stale facts. If neither is worth doing,
publish nothing and say so in the digest.

**Voice (owner, 2026-12-11):** posts must read as written by a person: clear, readable prose in natural written Uzbek, per
`copywriting` §1a. The reviewer sends back anything with the old form-filled shape. The scheduled prompt that starts
this run is kept in `automation/schedule-prompt.md` (the owner pastes it into the app when it changes).

Work is dispatched through `scripts/agents/dispatch.sh` (other agents first). In a cloud session no external agent is
installed, so Claude does the work itself (exit 75) and says so in the digest.

## 2. Publishing = gates here, then merge, then Netlify

GitHub Actions can't run on the owner's account (billing lock, can't be fixed), so **this session is the CI**:

```bash
git checkout -b auto/$(date +%F) && git add -A && git commit -m "auto: <what>" && git push -u origin HEAD
gh api repos/narzullayev0772/189ball/pulls -f title="auto: <what>" -f head="auto/$(date +%F)" -f base=main -f body="<digest summary>"
# The gates: every one must pass, on the PR branch
pnpm typecheck && pnpm lint && pnpm seo && node scripts/content/check-posts.mjs origin/main
# Only when they all pass AND the pipeline's mode is "auto":
gh api -X PUT repos/narzullayev0772/189ball/pulls/<n>/merge -f merge_method=squash
```

- If a gate fails: fix it on the same branch (at most 2 tries), otherwise leave the PR open and put it at the top of
  the digest. In `draft` mode, never merge. Never push to `main` directly, never skip or weaken a gate.
- Netlify then builds `main` with the same checks (`scripts/content/netlify-gate.sh`). If that build fails, the site
  stays as it was: report it in the digest.
- After the merge, wait until the new pages answer HTTP 200, then run `node scripts/social/announce.mjs <before> <after>`
  (IndexNow; Telegram once a token is set up for this session, see the `social` skill).

## 3. Weekly run (Sunday)

- `seo` skill §5: indexing, rankings, broken links → `docs/seo/log.md`.
- `social` skill: Instagram insights + Telegram stats → what worked, what to post more of.
- Plan next week: 5–10 topics from search demand (Search Console queries in the log first) and news, each with its
  target query → `automation/plan.md`. The owner can edit it from the app.

## 4. The digest (what the owner sees)

Short, phone-sized, changes only:

```text
189 · 2026-12-02 · ✅ 2 posts live · ⚠ 1 needs you
Published: DTM 2027 sanalari (uz/ru) → Telegram ✓ · IndexNow ✓
Waiting for you: PR #12 failed copy check twice (source: kun.uz) → rewrite or drop?
SEO: 14 pages, 0 errors · new: "dtm ball hisoblash" #7 (was #12)
Agents: Claude did all work (no external agent in cloud)
Tomorrow: 2 posts planned (automation/plan.md)
```

## 5. Owner commands (from the app)

| Owner says                         | Do                                                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| "pause everything" / "resume"      | `paused` true/false in `automation/config.json`, commit through a PR with auto-merge                                     |
| "pause Instagram", "blog to draft" | that pipeline's `enabled` / `mode`                                                                                       |
| "post about X today"               | add X to the top of `automation/plan.md`                                                                                 |
| "what happened this week"          | summarise `automation/digests/` and `automation/log/`                                                                    |
| "undo <post>"                      | PR that removes the post; ask the owner to delete the Telegram message if needed (bots can delete their own within 48 h) |
