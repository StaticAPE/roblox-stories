# Roblox Stories – YouTube Shorts (1080×1920, 30 fps)

Three original narrated stories built with Remotion:

| Composition | Genre |
| --- | --- |
| `SecondPlayer` | Horror, loops back to its first line |
| `NoobWhoWaved` | Emotional twist |
| `ImpossibleObby` | Comedy, ends on a comment question |

## Preview and export

```bash
npm install
npm run dev
npx remotion render SecondPlayer out/SecondPlayer.mp4
```

## Change or add a story

1. Edit the lines in `scripts/stories.json`. `"100|one-hundred"` means *shown | spoken*.
2. Regenerate the voice and word timings: `python scripts/voice.py SecondPlayer`
   (`pip install kokoro-onnx soundfile onnx`; download `kokoro-v1.0.onnx` as `kokoro.onnx` and
   `voices-v1.0.bin` as `voices.bin` from the kokoro-onnx GitHub release `model-files-v1.0`
   into `scripts/.kokoro/`).
3. Shots, captions and sounds follow the timings by line `id` and spoken word. Edit the
   shots in `src/stories/`; avatars, sets and overlays live in `src/kit/`.

`scripts/sounds.py` synthesises all music and sound effects, so no samples are used.
