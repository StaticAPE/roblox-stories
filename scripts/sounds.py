"""Synthesises every sound effect and music bed (no samples, so nothing to license)."""
from pathlib import Path
import numpy as np, soundfile as sf
SR = 44100
OUT = Path(__file__).resolve().parent.parent / "public/audio"
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def lp(x, fc):  # FFT low-pass, gentle
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** 4), len(x))
def hp(x, fc): return x - lp(x, fc)
def save(name, x, peak=0.8):
    n = min(200, len(x) // 4); x = x.copy(); x[-n:] *= np.linspace(1, 0, n)
    sf.write(OUT / f"{name}.wav", (x / np.abs(x).max() * peak).astype(np.float32), SR)
def sweep(f0, f1, d, k=1): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (t / d) ** k) / SR)
def bell(f, d): t = T(d); return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * dd) for a, m, dd in ((1, 1, 5), (.5, 2.01, 8), (.25, 3.9, 14)))
def put(buf, x, at, g=1.):
    i = int(at * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g

t = T(.12); save("pop", sweep(420, 950, .12) * np.exp(-t * 28))
t = T(.45); save("whoosh", lp(hp(rng.normal(size=len(t)), 500), 3000) * np.sin(np.pi * t / .45) ** 2, .5)
t = T(.28); save("jump", sweep(260, 760, .28, .6) * np.exp(-t * 9))
t = T(1.6); save("boom", np.tanh(3 * sweep(110, 34, 1.6, .3) * np.exp(-t * 3)) + .25 * lp(rng.normal(size=len(t)), 400) * np.exp(-t * 12), .9)
b = np.zeros(int(1.6 * SR)); [put(b, bell(f, 1.2), i * .09) for i, f in enumerate((784, 988, 1175, 1568))]; save("badge", b, .6)
t = T(.5); save("laugh", sum(np.where((t > i * .12) & (t < i * .12 + .08), np.sign(np.sin(2 * np.pi * (330 - i * 35) * t)), 0) for i in range(4)), .3)
t = T(1.2); save("lava", lp(rng.normal(size=len(t)), 1800) * np.exp(-t * 3.2) * (1 + .6 * np.sin(2 * np.pi * 23 * t)), .6)
t = T(.5); save("glitch", np.sign(np.sin(2 * np.pi * np.repeat(rng.uniform(60, 1400, 25), len(t) // 25 + 1)[:len(t)] * t)) * (np.repeat(rng.random(25), len(t) // 25 + 1)[:len(t)] > .35), .35)
t = T(.32); save("error", np.sign(np.sin(2 * np.pi * np.where(t < .13, 220, 165) * t)) * (1 - t / .32), .35)
t = T(.05); save("click", rng.normal(size=len(t)) * np.exp(-t * 160), .6)
t = T(2.2); save("riser", (sum(np.sin(2 * np.pi * np.cumsum((180 + 420 * (t / 2.2) ** 2) * d) / SR) for d in (1, 1.06, 1.41)) + lp(rng.normal(size=len(t)), 2500) * .8) * (t / 2.2) ** 2, .55)
b = np.zeros(int(1.8 * SR)); [put(b, bell(f, 1.3), a) for f, a in ((523, 0), (659, .12), (784, .24), (1047, .4), (1319, .4))]; save("win", b, .6)

def horror(d):
    t = T(d); x = sum(np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * r * t)) for f, r in ((55, .11), (58.3, .07), (82.4, .05))) * .25
    x += lp(rng.normal(size=len(t)), 300) * (.5 + .5 * np.sin(2 * np.pi * .13 * t)) * 1.2
    for i in np.arange(0, d, 1.15):  # heartbeat
        for o, g in ((0, .9), (.24, .6)): put(x, sweep(75, 38, .3) * np.exp(-T(.3) * 13), i + o, g)
    for i, f in zip(np.arange(1, d, 2.3), np.tile((311, 293.7, 440, 415.3), 20)): put(x, bell(f, 2), i, .13)
    return x
def chords(d, bpm, prog, lead, drums):
    x = np.zeros(int(d * SR)); beat = 60 / bpm; bar = 4 * beat
    for b in range(int(d / bar) + 1):
        ch = prog[b % len(prog)]; o = b * bar
        for f in ch:
            tt = T(bar); put(x, (np.sin(2 * np.pi * f * tt) + .3 * np.sin(4 * np.pi * f * tt)) * np.minimum(tt * 4, 1) * np.exp(-tt * .5), o, .13)
        tt = T(bar * .9); put(x, np.sin(np.pi * ch[0] * tt) * np.exp(-tt), o, .35)
        for i in range(8): put(x, lead(ch[(i * 5 + b) % len(ch)] * 2), o + i * beat / 2, .16 if i % 3 else .24)
        if drums:
            for i in range(4):
                put(x, sweep(130, 45, .2) * np.exp(-T(.2) * 16), o + i * beat, .5 * drums)
                put(x, hp(rng.normal(size=int(.05 * SR)), 6000) * np.exp(-T(.05) * 70), o + (i + .5) * beat, .13 * drums)
                if i % 2: put(x, hp(rng.normal(size=int(.14 * SR)), 1500) * np.exp(-T(.14) * 28), o + i * beat, .16 * drums)
    return x
N = lambda *m: [440 * 2 ** ((i - 69) / 12) for i in m]
pluck = lambda f: np.sign(np.sin(2 * np.pi * f * T(.16))) * np.exp(-T(.16) * 18) * .5
save("music-horror", horror(60), .6)
save("music-warm", chords(60, 80, [N(60, 64, 67, 71), N(57, 60, 64, 67), N(53, 57, 60, 64), N(55, 59, 62, 64)], lambda f: bell(f, .9), .35), .6)
save("music-hype", chords(60, 132, [N(57, 60, 64), N(53, 57, 60), N(60, 64, 67), N(55, 59, 62)], pluck, 1), .6)
print("ok")
