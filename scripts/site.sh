#!/bin/bash
# Publishes main's public/ folder to the gh-pages branch. GitHub Pages serves that branch at
# https://thfremont09-oss.github.io/portland-3d-sim/ and the site is public.
# It doesn't update on its own: run this after merging into main. It changes nothing else.
set -euo pipefail
git fetch -q origin main
git fetch -q origin gh-pages 2>/dev/null || true
main=$(git rev-parse origin/main)
idx="$(mktemp -d)/index"; trap 'rm -rf "$(dirname "$idx")"' EXIT
GIT_INDEX_FILE=$idx git read-tree "$main:public"
GIT_INDEX_FILE=$idx git update-index --add --cacheinfo "100644,$(git hash-object -w /dev/null),.nojekyll"   # serve the files as they are
tree=$(GIT_INDEX_FILE=$idx git write-tree)
parent=$(git rev-parse -q --verify origin/gh-pages || true)
if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then echo "The site already matches main $(git rev-parse --short "$main")."; exit 0; fi
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Site from main $(git rev-parse --short "$main")" ${SITE_TRAILER:+-m "$SITE_TRAILER"})
git push -q origin "$commit:refs/heads/gh-pages"
echo "The site now shows main $(git rev-parse --short "$main"). GitHub takes a minute or two to put it live."
