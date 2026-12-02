#!/usr/bin/env bash
# Commits the built static site to the `cpanel` branch of REMOTE_URL,
# together with the repository's .cpanel.yml, which copies every file into ~/public_html.
# History is kept (no force push) so cPanel's "Update from Remote" can pull it.
set -euo pipefail

: "${REMOTE_URL:?REMOTE_URL is required}"
BRANCH="${DEPLOY_BRANCH:-cpanel}"
OUT_DIR="$(mktemp -d)"

# The build writes the static site to .output/public outside Lovable (GitHub
# Actions, a local machine) and to dist/client inside Lovable.
BUILD_DIR="${BUILD_DIR:-}"
if [ -z "$BUILD_DIR" ]; then
  for candidate in .output/public dist/client; do
    if [ -f "$candidate/index.html" ]; then
      BUILD_DIR="$candidate"
      break
    fi
  done
fi
if [ -z "$BUILD_DIR" ] || [ ! -f "$BUILD_DIR/index.html" ]; then
  echo "No built site found (looked for index.html in .output/public and dist/client) - run the build first." >&2
  exit 1
fi
echo "Publishing the site from $BUILD_DIR"

if git ls-remote --exit-code --heads "$REMOTE_URL" "$BRANCH" >/dev/null 2>&1; then
  git clone --quiet --depth 1 --branch "$BRANCH" "$REMOTE_URL" "$OUT_DIR"
else
  git init --quiet --initial-branch "$BRANCH" "$OUT_DIR"
  git -C "$OUT_DIR" remote add origin "$REMOTE_URL"
fi

# Replace the previous build with the new one.
find "$OUT_DIR" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a "$BUILD_DIR/." "$OUT_DIR/"
rm -f "$OUT_DIR/_headers" # Cloudflare-only file, unused on cPanel

# cPanel runs the tasks in this file from the repository folder after each pull.
cp .cpanel.yml "$OUT_DIR/.cpanel.yml"

cd "$OUT_DIR"
git add -A
if git diff --cached --quiet; then
  echo "Built site is unchanged - nothing to publish."
  exit 0
fi
git -c user.name="github-actions[bot]" \
    -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
    commit --quiet -m "Build site from ${SOURCE_COMMIT:-local build}"
git push --quiet origin "HEAD:$BRANCH"
echo "Published built site to branch '$BRANCH'."
