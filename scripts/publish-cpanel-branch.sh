#!/usr/bin/env bash
# Commits the built static site (dist/client) to the `cpanel` branch of REMOTE_URL,
# together with a .cpanel.yml that copies every file into ~/public_html on cPanel.
# History is kept (no force push) so cPanel's "Update from Remote" can pull it.
set -euo pipefail

: "${REMOTE_URL:?REMOTE_URL is required}"
BRANCH="${DEPLOY_BRANCH:-cpanel}"
BUILD_DIR="${BUILD_DIR:-dist/client}"
OUT_DIR="$(mktemp -d)"

if [ ! -f "$BUILD_DIR/index.html" ]; then
  echo "No index.html in $BUILD_DIR - run the build first." >&2
  exit 1
fi

if git ls-remote --exit-code --heads "$REMOTE_URL" "$BRANCH" >/dev/null 2>&1; then
  git clone --quiet --depth 1 --branch "$BRANCH" "$REMOTE_URL" "$OUT_DIR"
else
  git init --quiet --initial-branch "$BRANCH" "$OUT_DIR"
  git -C "$OUT_DIR" remote add origin "$REMOTE_URL"
fi

# Replace the previous build with the new one.
find "$OUT_DIR" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a "$BUILD_DIR/." "$OUT_DIR/"

# cPanel runs these tasks from the repository folder after each pull.
{
  echo "---"
  echo "deployment:"
  echo "  tasks:"
  echo "    - export DEPLOYPATH=\$HOME/public_html/"
  for entry in "$OUT_DIR"/* "$OUT_DIR"/.[!.]*; do
    name="$(basename "$entry")"
    [ -e "$entry" ] || continue
    case "$name" in .git | .cpanel.yml) continue ;; esac
    echo "    - /bin/cp -R $name \$DEPLOYPATH"
  done
} > "$OUT_DIR/.cpanel.yml"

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
