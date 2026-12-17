#!/usr/bin/env bash
# Puts the Resend API key on the BiciWorks Vercel project without printing it.
# Usage: bash scripts/set-resend-key.sh
set -euo pipefail

PROJECT="biciworks-girona-xbh2"
SCOPE="samuelshirleys-projects"
VERCEL="npx --yes vercel@latest"

$VERCEL whoami >/dev/null 2>&1 || $VERCEL login

read -rsp "Paste the Resend API key (input hidden): " KEY
echo
[[ "$KEY" == re_* ]] || { echo "That doesn't look like a Resend key (should start with re_)." >&2; exit 1; }

WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT
cd "$WORKDIR"
$VERCEL link --yes --project "$PROJECT" --scope "$SCOPE" >/dev/null

$VERCEL env rm RESEND_API_KEY production --yes --scope "$SCOPE" >/dev/null 2>&1 || true
printf '%s' "$KEY" | $VERCEL env add RESEND_API_KEY production --sensitive --scope "$SCOPE" >/dev/null
unset KEY

echo "RESEND_API_KEY is set on $PROJECT (production). Tell Claude it's done."
