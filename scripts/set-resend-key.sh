#!/usr/bin/env bash
# Puts the Resend API key on the BiciWorks Vercel project without printing it.
# Usage: bash scripts/set-resend-key.sh
set -euo pipefail

PROJECT="biciworks-girona-xbh2"
SCOPE="samuelshirleys-projects"
VERCEL="npx --yes vercel@latest"

echo "Checking Vercel login..."
$VERCEL whoami || $VERCEL login

read -rsp "Paste the Resend API key (input hidden): " KEY </dev/tty
echo
[[ "$KEY" == re_* ]] || { echo "That doesn't look like a Resend key (should start with re_)." >&2; exit 1; }

WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT
cd "$WORKDIR"
echo "Linking to $PROJECT..."
$VERCEL link --yes --project "$PROJECT" --scope "$SCOPE"

$VERCEL env rm RESEND_API_KEY production --yes 2>/dev/null || true
printf '%s' "$KEY" | $VERCEL env add RESEND_API_KEY production
unset KEY

echo "Done: RESEND_API_KEY is set on $PROJECT (production). Tell Claude it's done."
