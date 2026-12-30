#!/usr/bin/env bash
# usage: scripts/claim.sh OPT-12
set -euo pipefail

ticket="${1:-}"
if [[ ! "$ticket" =~ ^OPT-[0-9]+$ ]]; then
  echo "usage: scripts/claim.sh OPT-<number>" >&2
  exit 2
fi

sheet="$(cd "$(dirname "$0")/.." && pwd)/docs/WHO-IS-ON-WHAT.md"
who="${HIRE_NAME:-$(git config user.name || true)}"
who="${who:-${USER:-unknown}}"

if row="$(grep -E "^\| $ticket \|" "$sheet")"; then
  echo "$ticket is already claimed:" >&2
  echo "$row" >&2
  exit 1
fi

printf '| %s | %s | %s | in progress |\n' "$ticket" "$who" "$(date +%F)" >> "$sheet"
echo "$ticket claimed for $who"
