#!/usr/bin/env bash
# Netlify build = the publish gate (GitHub Actions can't run on this account).
# A commit that fails any check is not deployed; the live site stays as it was.
set -euo pipefail

pnpm typecheck
pnpm lint

# Copy check for posts changed since the last successful deploy (Netlify sets CACHED_COMMIT_REF).
base="${CACHED_COMMIT_REF:-}"
if [ -n "$base" ] && [ "$base" != "${COMMIT_REF:-}" ] && git cat-file -e "$base^{commit}" 2>/dev/null; then
  node scripts/content/check-posts.mjs "$base"
else
  echo "content gate: no earlier deploy to compare with, post copy check skipped (the autopilot runs it before merging)"
fi

pnpm build
node .claude/skills/seo/scripts/audit.mjs out
