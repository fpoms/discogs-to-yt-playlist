#!/usr/bin/env bash
# Build the site and upload it to the DigitalOcean Droplet that serves faited.systems.
#
# Usage:
#   npm run deploy            # test, build, back up the live site, upload
#   DRY_RUN=1 npm run deploy  # test and build, then show what would change without uploading
#
# Override the target with DEPLOY_HOST, DEPLOY_PATH, or SITE_URL if the server changes.
set -euo pipefail

DEPLOY_HOST="${DEPLOY_HOST:-root@164.92.70.71}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/faited.systems}"
SITE_URL="${SITE_URL:-https://faited.systems}"
KEEP_BACKUPS="${KEEP_BACKUPS:-5}"
DRY_RUN="${DRY_RUN:-}"

cd "$(dirname "$0")/.."

if [[ -n "$(git status --porcelain)" ]]; then
  echo "warning: you have uncommitted changes; they will be included in this deploy." >&2
fi

echo "==> Running tests"
npm test

echo "==> Building"
npm run build

if [[ -n "$DRY_RUN" ]]; then
  echo "==> Dry run: files that would change on $DEPLOY_HOST:$DEPLOY_PATH"
  rsync -rlptz --delete --dry-run --itemize-changes dist/ "$DEPLOY_HOST:$DEPLOY_PATH/"
  exit 0
fi

backup="$DEPLOY_PATH.bak-$(date +%Y%m%d-%H%M%S)"
echo "==> Backing up the live site to $backup"
# Copy the current site, then delete all but the newest $KEEP_BACKUPS backups.
ssh "$DEPLOY_HOST" "cp -a '$DEPLOY_PATH' '$backup' &&
  ls -1d '$DEPLOY_PATH'.bak-* | sort -r | tail -n +$((KEEP_BACKUPS + 1)) | xargs -r rm -rf"

echo "==> Uploading dist/ to $DEPLOY_HOST:$DEPLOY_PATH"
# -rlpt rather than -a: don't copy local file ownership to the server.
rsync -rlptz --delete dist/ "$DEPLOY_HOST:$DEPLOY_PATH/"

echo "==> Checking $SITE_URL"
failed=0
for path in / /about /contact /sitemap.xml; do
  status="$(curl -s -o /dev/null -w '%{http_code}' "$SITE_URL$path")"
  echo "  $path $status"
  [[ "$status" == "200" ]] || failed=1
done

if [[ "$failed" -ne 0 ]]; then
  echo "error: some pages did not return 200. To roll back, run:" >&2
  echo "  ssh $DEPLOY_HOST \"rm -rf '$DEPLOY_PATH' && cp -a '$backup' '$DEPLOY_PATH'\"" >&2
  exit 1
fi

echo "==> Deployed. Previous version saved at $backup"
