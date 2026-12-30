#!/bin/bash
# render.sh StoryId            -> out/StoryId.mp4 at YouTube loudness
# render.sh StoryId --check    -> out/check-StoryId.jpg, a contact sheet with 2 frames per line
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p out
OPT=(--gl=swangle --concurrency=4)
B=$(find -L /opt/pw-browsers -name "*headless*shell" -type f 2>/dev/null | head -1 || true)
[ -n "$B" ] && OPT+=("--browser-executable=$B")
if [ "${2:-}" = "--check" ]; then
  T=$(mktemp -d)
  F=$(python3 -c "import json,sys;print(','.join(str(int((l['start']+(l['end']-l['start'])*k)*30)) for l in json.load(open('src/timing/$1.json'))['lines'] for k in (.3,.85)))")
  npx remotion render "$1" "$T/f" --frames="$F" --image-format=jpeg --scale=0.4 "${OPT[@]}"
  cat "$T"/f/*.jpeg | ffmpeg -loglevel error -y -f image2pipe -c:v mjpeg -i - -vf "scale=230:-1,tile=9x4:padding=4" -frames:v 1 "out/check-$1.jpg"
else
  npx remotion render "$1" "out/raw-$1.mp4" --crf=17 "${OPT[@]}"
  ffmpeg -loglevel error -y -i "out/raw-$1.mp4" -c:v copy -af "loudnorm=I=-14:TP=-1.2:LRA=11" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$1.mp4"
  rm "out/raw-$1.mp4"
fi
