#!/usr/bin/env bash
# Run a task file with the best available agent for a role, falling back when an agent is out of quota.
#
#   scripts/agents/dispatch.sh <role> docs/tasks/<task>.md   run the task
#   scripts/agents/dispatch.sh --board                       list tasks and their status
#   scripts/agents/dispatch.sh --limits                      show agents currently marked out of quota
#
# Exit codes: 0 done by an agent · 1 an agent failed for a reason other than quota (the lead reviews the log)
#             75 no external agent available: Claude does the task itself (last resort)
set -uo pipefail

ROOT=$(git rev-parse --show-toplevel)
DIR="$ROOT/scripts/agents"
STATE="$ROOT/.agents-state"         # git-ignored: quota marks and logs
LIMIT_HOURS=${AGENT_LIMIT_HOURS:-5} # how long an agent stays skipped after a quota error
TIMEOUT=${AGENT_TIMEOUT:-3600}      # seconds per attempt
LIMIT_RE='rate.?limit|quota|usage limit|limit reached|too many requests|\b429\b|out of credits|insufficient credits|resource.?exhausted'
mkdir -p "$STATE/limited" "$STATE/logs"

now() { date +%s; }

board() {
  for f in "$ROOT"/docs/tasks/*.md; do
    [ -e "$f" ] || { echo "no tasks"; return; }
    [ "$(basename "$f")" = README.md ] && continue
    printf '%-50s %s\n' "$(basename "$f")" "$(grep -m1 '^Status:' "$f" | cut -d' ' -f2- || echo '?')"
  done
}

limits() {
  for f in "$STATE"/limited/*; do
    [ -e "$f" ] || { echo "none"; return; }
    echo "$(basename "$f") skipped until $(date -d "@$(cat "$f")" '+%F %H:%M')"
  done
}

set_status() { # file text
  if grep -q '^Status:' "$1"; then sed -i "s|^Status:.*|Status: $2|" "$1"; else printf '\nStatus: %s\n' "$2" >>"$1"; fi
}

case "${1:-}" in
--board) board; exit 0 ;;
--limits) limits; exit 0 ;;
"" | -h | --help) sed -n '2,10p' "$0"; exit 0 ;;
esac

ROLE=$1
export TASK_FILE=$(realpath "$2")
[ -f "$TASK_FILE" ] || { echo "no task file: $2" >&2; exit 2; }
ORDER=$(awk -v r="$ROLE" '$1==r {$1=""; print}' "$DIR/team.conf")
[ -n "$ORDER" ] || { echo "unknown role: $ROLE (see team.conf)" >&2; exit 2; }
TASK=$(basename "$TASK_FILE" .md)
cd "$ROOT"

for AGENT in $ORDER; do
  CMD=$(awk -v a="$AGENT" '$1==a && $0 !~ /^#/ {$1=""; sub(/^ +/, ""); print}' "$DIR/agents.conf")
  if [ -z "$CMD" ]; then echo "· $AGENT: not configured"; continue; fi
  BIN=${CMD%% *}
  if ! command -v "$BIN" >/dev/null; then echo "· $AGENT: not installed"; continue; fi
  if [ -f "$STATE/limited/$AGENT" ] && [ "$(cat "$STATE/limited/$AGENT")" -gt "$(now)" ]; then
    echo "· $AGENT: out of quota until $(date -d "@$(cat "$STATE/limited/$AGENT")" '+%H:%M')"; continue
  fi

  LOG="$STATE/logs/$TASK-$AGENT-$(date +%Y%m%d-%H%M%S)-$$.log"
  echo "→ $AGENT is working on $TASK (log: ${LOG#$ROOT/})"
  set_status "$TASK_FILE" "in progress ($AGENT, $(date '+%F %H:%M'))"
  timeout "$TIMEOUT" bash -c "$CMD" >"$LOG" 2>&1
  CODE=$?

  if [ $CODE -eq 0 ] && ! tail -n 20 "$LOG" | grep -qiE "$LIMIT_RE"; then
    set_status "$TASK_FILE" "review ($AGENT done, $(date '+%F %H:%M'))"
    echo "✓ $AGENT finished. The lead reviews it next (orchestrate skill, step 4)."
    exit 0
  fi
  if grep -qiE "$LIMIT_RE" "$LOG"; then
    echo $(($(now) + LIMIT_HOURS * 3600)) >"$STATE/limited/$AGENT"
    echo "⚠ $AGENT is out of quota; skipping it for ${LIMIT_HOURS}h and trying the next agent"
    continue
  fi
  set_status "$TASK_FILE" "failed ($AGENT, exit $CODE, $(date '+%F %H:%M'))"
  echo "✗ $AGENT failed (exit $CODE), not a quota problem. Read ${LOG#$ROOT/} before retrying." >&2
  exit 1
done

set_status "$TASK_FILE" "claude (no agent available, $(date '+%F %H:%M'))"
echo "No external agent available for $ROLE: Claude does this task itself (last resort)."
exit 75
