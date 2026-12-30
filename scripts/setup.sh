#!/bin/bash
# Installs everything a fresh machine needs to voice and render a story.
set -euo pipefail
cd "$(dirname "$0")/.."
K=scripts/.kokoro; B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
mkdir -p $K
npm ci --no-audit --no-fund &
[ -s $K/kokoro.onnx ] || curl -sSfL -o $K/kokoro.onnx $B/kokoro-v1.0.onnx &
[ -s $K/voices.bin ] || curl -sSfL -o $K/voices.bin $B/voices-v1.0.bin &
[ -x $K/venv/bin/python ] || { python3 -m venv $K/venv && $K/venv/bin/pip install -q kokoro-onnx soundfile onnx; } &
fail=0; for j in $(jobs -p); do wait "$j" || fail=1; done; exit $fail
