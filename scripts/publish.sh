#!/bin/bash
# publish.sh StoryId [...] -> puts out/StoryId.mp4 on the `videos` branch and prints its public URL
set -euo pipefail
cd "$(dirname "$0")/.."; ROOT=$PWD
W=$(mktemp -d)/videos
if git fetch -q --depth=1 origin videos 2>/dev/null; then
  git worktree add -q --detach "$W" FETCH_HEAD
else
  git worktree add -q --detach "$W" HEAD
  (cd "$W" && git checkout -q --orphan videos-new && git rm -rqf .)
fi
trap 'cd "$ROOT"; git worktree remove --force "$W"; git branch -qD videos-new 2>/dev/null || true' EXIT
for s in "$@"; do cp "out/$s.mp4" "$W/"; done
cd "$W"; git add -A
git diff --cached --quiet || git commit -qm "Add video: $*"
git push -q origin HEAD:refs/heads/videos
for s in "$@"; do
  U="https://raw.githubusercontent.com/StaticAPE/roblox-stories/videos/$s.mp4"
  curl -sSfIL "$U" | grep -iE "^(HTTP|content-type|content-length)" >&2
  echo "$U"
done
