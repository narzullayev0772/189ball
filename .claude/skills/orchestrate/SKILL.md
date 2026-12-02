---
name: orchestrate
description: Split a 189 landing/content job into tasks, hand each task to the best available coding agent (Antigravity, GitHub Copilot CLI, Codex, Gemini CLI, Claude subagents), then review and merge their work. Use for any job bigger than one file - "fill the blog", "build subject pages", "do the SEO fixes", "prepare teacher plans for the new school year" - or when the owner says "orchestrate", "delegate", "use agy/copilot".
---

# Orchestrate the agent team

Claude is the **lead**: it plans, writes task files, dispatches, reviews and reports. The team and its roles are in
`docs/team.md` and `.claude/agents/`.

**Default: other agents do the work.** Antigravity, Codex, Gemini and Copilot take tasks while they have quota.
**Claude does a task itself only as the last resort**, when every agent for that role is missing or out of quota.
Claude still reviews every result (`reviewer` role), whoever made it.

## 1. Check the team

```bash
scripts/agents/dispatch.sh --limits      # who is out of quota right now
scripts/agents/dispatch.sh --board       # open tasks and their status
for a in agy codex gemini copilot; do command -v "$a" >/dev/null && echo "$a: $($a --version 2>&1 | head -1)"; done
```

- How each agent is run: `scripts/agents/agents.conf`. Verify a line against `<agent> --help` before its first use;
  flags change between releases. Antigravity's (`agy`) line stays commented out until its non-interactive command is known.
- Which agents work which role, best first: `scripts/agents/team.conf`.
- Never install an agent or sign one in without asking the owner.

## 2. Write one task file per task

`docs/tasks/<yyyy-mm-dd>-<slug>.md`, small enough for one agent in one sitting (one page type, one post, one fix):

```text
# Task: <one line>
Role: <researcher|writer|librarian|frontend-dev|seo-auditor|reviewer>  (.claude/agents/<role>.md)
Skill: <blog|seo|textbooks|teacher-plans|none>  (the agent reads .claude/skills/<skill>/SKILL.md first)
Read first: AGENTS.md, docs/content/rules.md
Scope (files it may touch): <paths>
Out of scope: <paths>; no new dependencies unless listed here
Done when:
- [ ] <observable result>
- [ ] pnpm typecheck && pnpm lint && pnpm build pass
Report back: changed files, commands run with results, open questions
Status: todo
```

## 3. Dispatch: agents first, Claude last

```bash
scripts/agents/dispatch.sh <role> docs/tasks/<task>.md
```

| Exit | Meaning                                             | Lead does                                                                                                   |
| ---- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 0    | An agent finished; status is `review`               | Step 4                                                                                                      |
| 1    | An agent failed for a reason other than quota       | Read the log in `.agents-state/logs/`, fix the task file, dispatch again                                    |
| 75   | Every agent for the role is missing or out of quota | **Last resort:** Claude does it with the role's subagent (Agent tool, `subagent_type: <role>`), then step 4 |

- Out-of-quota agents are skipped for 5 h (`AGENT_LIMIT_HOURS`). The dispatcher moves to the next agent by itself.
- Independent tasks run in parallel (one dispatch per task, each in its own git worktree:
  `git worktree add ../wt-<slug> -b task/<slug>`). Tasks touching the same files run one after another.
- In a session where no external agent is installed (e.g. a cloud session), every dispatch ends in 75. Say so in the
  report, so the owner knows Claude did the work.

## 4. Review, then merge

For every delegate's result:

1. `git diff` against the task's scope. Anything outside scope gets reverted.
2. Content tasks: check against `docs/content/rules.md` (own words, sources, licences, uz + ru, no invented facts).
   Spot-check at least 2 claims per post against the source.
3. Code tasks: `pnpm typecheck && pnpm lint && pnpm build`, then look at the page (Playwright screenshot, phone width 390 px).
4. Fix small issues directly; send bigger ones back to the same agent with a precise note.
5. Merge the task branch into the working branch. **Publishing goes through the `autopilot` skill**
   (PR, gates run in the session, then merge; rules §5).

## 5. Report to the owner

A short table: task → agent → result (done / sent back / blocked: why) → what the owner must decide.
