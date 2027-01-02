# Roblox Stories

Original animated Roblox-style story Shorts (1080×1920, 30 fps) made with Remotion and posted to YouTube through Metricool.

## Making one new story

1. `scripts/setup.sh` (npm packages, narrator model). About a minute.
2. Pick an idea that is not in the "Published" list below. Rotate genres: horror, emotional, comedy, mystery, betrayal, friendship.
3. Add an entry to `scripts/stories.json`: a PascalCase id, 11–13 short lines, 32–42 seconds in total.
   Hook in line one, a twist near the end, and a last line that loops to the first or asks a question.
   `"100|one-hundred"` means shown | spoken (the spoken side must be one word without spaces).
4. `KOKORO_DIR=scripts/.kokoro scripts/.kokoro/venv/bin/python scripts/voice.py <Id>`: writes the audio and `src/timing/<Id>.json`. Copy one existing story's voice settings.
5. Write `src/stories/<Id>.tsx`, modelled on the closest existing story, and register it in `src/Root.tsx`.
   Change the setting, characters and shots; don't reskin an old story. Reuse `src/kit/`, extend it when needed.
6. `npx tsc && npx eslint src`, then `scripts/render.sh <Id> --check` and look at `out/check-<Id>.jpg`. Fix and repeat until it is right.
7. `scripts/render.sh <Id>`: writes `out/<Id>.mp4` in about 5 minutes; run it in the background.
8. Check the finished file with ffprobe: 1080×1920, has audio, under 60 seconds.
9. Add the story to "Published", commit, push to `main`. Then `scripts/publish.sh <Id>` prints the public video URL.

## Picture rules

- Text on top (HookTitle, Bubble, Panel) needs `down={0.08}` to `down={0.14}` on that shot's `<Cam>` so it never covers a face.
- Two avatars side by side: at least 4 studs apart, `fov` 47–52, camera 12+ studs away. No cropped faces.
- Captions sit at y 1210–1450. Keep other text out of there and out of the bottom 400 px.
- `word(id, "the")` returns the first match; pass a third argument for a later one.
- Animate only from `useCurrentFrame` / `useSeconds`, `random(seed)` for randomness.

## Content rules

- Original stories, characters and usernames. No real players, YouTubers, brands, game names or copied plots, and no Roblox logo.
- Suitable for all ages: spooky is fine; no gore, weapons used on people, self-harm, romance, slurs or swearing.
- Never promise or show free Robux, giveaways, codes, links or offers.

## Published

- SecondPlayer: horror. A server with two players, and both are you.
- NoobWhoWaved: emotional. The bullied noob at spawn turns out to own the game.
- ImpossibleObby: comedy. A pro pushes everyone off, then the last door needs two players.
- LighthouseRule: mystery. A lighthouse that must stay on; the "fishing boats" are eyes, and the light keeps them out.
- StolenCastle: betrayal/comedy. A friend puts his name on my castle, then its button turns it into a giant chicken with my name on it.
- MoonRobot: friendship. A shop robot on the Moon says one line; I stay with him as the game closes, and a year later he knows my name.
