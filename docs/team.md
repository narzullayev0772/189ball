# The 189 agent team

One team, six roles, one lead. Every role can be worked by any agent (Antigravity, Codex, Gemini, Copilot, Claude);
the role file says _what_ to do, `scripts/agents/team.conf` says _who_ does it first.

## Roles

| Role         | Definition                       | Does                                                     | Hands to                                 |
| ------------ | -------------------------------- | -------------------------------------------------------- | ---------------------------------------- |
| **lead**     | Claude + `orchestrate` skill     | Plans, writes task files, dispatches, merges, reports    | everyone                                 |
| researcher   | `.claude/agents/researcher.md`   | Fact sheets with a URL per fact                          | writer / librarian / seo-auditor         |
| writer       | `.claude/agents/writer.md`       | Original uz + ru posts and page copy (MDX, LaTeX)        | reviewer                                 |
| librarian    | `.claude/agents/librarian.md`    | Textbook catalogue, teacher plans, licences, link checks | reviewer, frontend-dev                   |
| frontend-dev | `.claude/agents/frontend-dev.md` | Pages and components                                     | reviewer → seo-auditor                   |
| seo-auditor  | `.claude/agents/seo-auditor.md`  | Audits, rankings, page ideas, `docs/seo/log.md`          | frontend-dev (fixes), researcher (ideas) |
| reviewer     | `.claude/agents/reviewer.md`     | Approves or sends back every piece of work               | lead → owner                             |

## Who works a role: agents first, Claude last

1. The lead runs `scripts/agents/dispatch.sh <role> docs/tasks/<task>.md`.
2. The dispatcher tries the agents listed for that role in `scripts/agents/team.conf`, in order. An agent that is not
   installed is skipped. An agent whose output shows a usage limit (rate limit, quota, 429, out of credits) is
   marked in `.agents-state/limited/` and skipped for 5 hours (`AGENT_LIMIT_HOURS`); the next agent gets the task.
3. Only when every listed agent is missing or out of quota (exit code 75) does **Claude** do the task itself, using the
   role file as its subagent (`.claude/agents/<role>.md`). This is the last resort, never the default.
4. An agent that fails for any other reason stops the chain (exit 1): the lead reads the log instead of burning
   another agent's quota on a broken task.

Add or change an agent in `scripts/agents/agents.conf` (how to run it) and `team.conf` (which roles, which order).

## How they are connected: the task board

Everything passes through files, so any agent can pick up where another left off:

- `docs/tasks/<date>-<slug>.md`: one task (template in the `orchestrate` skill). Its `Status:` line is the board:
  `todo` → `in progress (agent)` → `review (agent done)` → `approved` / `changes requested` → `done`.
- `docs/tasks/notes/<task>-facts.md`: the researcher's output, the writer's input.
- `content/`: blog posts, textbook catalogue, teacher plans: the team's shared product.
- `.agents-state/logs/`: every agent run (git-ignored).
- `scripts/agents/dispatch.sh --board` shows all tasks and their status; `--limits` shows who is out of quota.

## Pipelines

| Job          | Flow                                                                                          |
| ------------ | --------------------------------------------------------------------------------------------- |
| Blog post    | researcher → writer → reviewer → gates (session) → merge → Netlify gate → IndexNow + Telegram |
| Subject page | researcher → librarian (books) → frontend-dev (page, once) → reviewer → seo-auditor           |
| Teacher plan | researcher (official plan + calendar) → librarian → reviewer → owner                          |
| SEO fix      | seo-auditor → frontend-dev → reviewer → seo-auditor re-checks                                 |
| Weekly       | seo-auditor (rankings, links) + librarian (broken links) → lead reports changes to owner      |

## Ready-made open-source tools the team uses

| Tool                                                         | Licence       | Status                                    | Used for                                                |
| ------------------------------------------------------------ | ------------- | ----------------------------------------- | ------------------------------------------------------- |
| `scripts/audit.mjs` (ours)                                   | -             | in repo, `pnpm seo:audit`                 | Meta, canonical, hreflang, OG, JSON-LD, sitemap checks  |
| Lighthouse CI (`@lhci/cli`)                                  | Apache-2.0    | in repo, `pnpm seo:lighthouse`            | SEO/perf/a11y scores per page; SEO must be 100          |
| claude-seo (AgriciDaniel)                                    | MIT           | owner installs: `/plugin install`         | Extra SEO skills/agents (schema, GEO, content audits)   |
| Unlighthouse                                                 | MIT           | optional, `npx unlighthouse --site <url>` | Lighthouse over the whole live site                     |
| Search Console MCP (e.g. `gsc-mcp-tools`, read-only servers) | open source   | owner sets up with own Google login       | Real queries, clicks, indexing data for the seo-auditor |
| IndexNow                                                     | open protocol | key file in `public/`                     | Instant submit to Bing and Yandex                       |
| SerpBear                                                     | MIT           | later, needs a scraping API               | Daily rank tracking                                     |
