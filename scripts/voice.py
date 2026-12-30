"""Narration + word timings for every story in stories.json.

  python scripts/voice.py [StoryId ...]

Needs: pip install kokoro-onnx soundfile onnx
Model files (kokoro.onnx, voices.bin) are looked up in $KOKORO_DIR (default scripts/.kokoro).
Writes public/audio/<id>.wav and src/timing/<id>.json.
Word syntax "100|one-hundred" = shown on screen | spoken.
"""
import json, os, re, sys
from pathlib import Path
import numpy as np, onnx, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
MODEL = Path(os.environ.get("KOKORO_DIR", ROOT / "scripts/.kokoro"))


def model_with_durations():
    out = MODEL / "kokoro-timed.onnx"
    if not out.exists():
        m = onnx.load(str(MODEL / "kokoro.onnx"))
        clip = next(n for n in m.graph.node if n.name == "/encoder/Clip")
        m.graph.node.append(onnx.helper.make_node("Cast", [clip.output[0]], ["duration"], to=onnx.TensorProto.INT64))
        m.graph.output.append(onnx.helper.make_tensor_value_info("duration", onnx.TensorProto.INT64, None))
        onnx.save(m, str(out))
    return str(out)


def speak(k, text, voice, speed):
    words = text.split()
    shown = [w.split("|")[0] for w in words]
    said = [(w.split("|")[1] + (re.search(r"[.,!?]*$", w.split("|")[0]).group())) if "|" in w else w for w in words]
    ph = k.tokenizer.phonemize(" ".join(said), "en-us")
    if len(ph.split()) != len(words):  # espeak merged words ("at the") -> go word by word
        ph = " ".join(re.sub(r"\s+", "", k.tokenizer.phonemize(w, "en-us")) for w in said)
    assert len(ph.split()) == len(words), (text, ph)
    audio, sr, tm = k.create_timed(ph, voice, speed=speed, is_phonemes=True, trim=False, sentence_pause=0.12, clause_pause=0.04)
    spans, cur = [], None
    for t in tm:
        if t.phoneme.isspace():
            if cur: spans.append(cur)
            cur = None
        elif t.phoneme not in ".,!?…—;:":
            cur = [cur[0] if cur else t.start, t.end]
    if cur: spans.append(cur)
    assert len(spans) == len(words), (text, len(spans), ph)
    # trim silence at both ends ourselves so the timings stay exact
    loud = np.where(np.abs(audio) > 0.01)[0]
    a, b = max(0, loud[0] - 480), min(len(audio), loud[-1] + 1200)
    off = a / sr
    return audio[a:b], sr, [{"t": w, "s": round(max(0, s - off), 3), "e": round(e - off, 3)} for w, (s, e) in zip(shown, spans)]


def main():
    k = Kokoro(model_with_durations(), str(MODEL / "voices.bin"))
    stories = json.loads((ROOT / "scripts/stories.json").read_text())
    for sid in sys.argv[1:] or stories:
        st = stories[sid]
        parts, lines, t = [], [], 0.1
        parts.append(np.zeros(int(0.1 * 24000), np.float32))
        for ln in st["lines"]:
            a, sr, ws = speak(k, ln["text"], ln.get("voice", st["voice"]), ln.get("speed", st["speed"]))
            a = a * (0.89 / np.abs(a).max())
            dur = len(a) / sr
            lines.append({"id": ln["id"], "start": round(t, 3), "end": round(t + dur, 3), "quote": "voice" in ln,
                          "words": [{**w, "s": round(w["s"] + t, 3), "e": round(w["e"] + t, 3)} for w in ws]})
            gap = np.zeros(int(ln.get("after", st["gap"]) * sr), np.float32)
            parts += [a, gap]
            t += dur + len(gap) / sr
        sf.write(ROOT / f"public/audio/{sid}.wav", np.concatenate(parts), 24000)
        (ROOT / f"src/timing/{sid}.json").write_text(json.dumps({"duration": round(t, 3), "lines": lines}, indent=1))
        print(sid, round(t, 2), "s", [(l["id"], l["start"]) for l in lines])


main()
