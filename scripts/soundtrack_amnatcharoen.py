"""Amnat Charoen soundtrack: an Isan palette (the khaen's drone and chords, a phin-like pluck, the pong lang's wooden
bars, a klong and ching) under a small sound for everything that appears or moves: the giant gilt Buddha rising out of
the paddies (a deep gong, a shimmer, a breath as it sinks); the carvers' chisels on red sandstone; the settlers' carts
(wheels creaking, a cowbell, feet) and the houses of Ban Kho going up (hammers); the new governor's procession (a drum,
the crowd, a gong); the officials' carts up the road to Ban Bung and the office's hammers; the town's pops and traffic;
the statue's bamboo scaffold, the concrete, the gold mosaic (soft glints); the province's flags and cheer; the candle
procession up the hill (feet, a temple bell, voices). All code (no generated audio); kept under ~2.4 kHz (the owner
dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/amnatcharoen/timeline.ts out/timeline_amnatcharoen.json
      python3 scripts/soundtrack_amnatcharoen.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_amnatcharoen.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_amnatcharoen.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, sandstone, settle, amnat, bung, grow, buddha, province, payoff, today = (
    B("hero"), B("sandstone"), B("settle"), B("amnat"), B("bung"), B("grow"), B("buddha"), B("province"), B("payoff"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.7  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (G major pentatonic, lam-style, 108 bpm)
BEAT = 60 / 108
PENTA = [55, 57, 59, 62, 64, 67, 69, 71, 74]
G, Em, C, D, Am = [43, 50, 55, 59], [40, 47, 52, 55], [48, 55, 60, 64], [50, 57, 62, 66], [45, 52, 57, 60]
sections = (
    (0.0, sandstone[0], G, 1.05),
    (sandstone[0], settle[0], Em, 0.95),
    (settle[0], amnat[0], G, 1.0),
    (amnat[0], bung[0], C, 1.05),
    (bung[0], grow[0], Am, 0.95),
    (grow[0], buddha[0], G, 1.0),
    (buddha[0], province[0], Em, 1.0),
    (province[0], payoff[0], C, 1.05),
    (payoff[0], DUR, [43, 50, 55, 59, 62], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.09 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1700), "low", 2100), t0, gain=0.07 * lvl)


def phin_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    """a plucked Isan lute line (phin-like): pentatonic steps, a little drone on the low string"""
    i = 4
    t = t0
    k = 0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 0.9, bright=0.7), "low", 2200), t, pan=rng.uniform(-0.35, 0.35), gain=amp)
        if k % 4 == 0:
            add(music, filt(pluck(43, 1.2, bright=0.4), "low", 1200), t, pan=-0.1, gain=amp * 0.5)
        t += step
        k += 1


def ponglang_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """wooden bars (pong lang): the ranat voice, a fifth lower and drier"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i] - 5, 0.4), "low", 2000), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def klong(t0, t1, gain, pat=(1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0)):
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(95, 115), 54, 0.22, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


phin_line(sandstone[0], sandstone[1], 0.07, prob=0.55)
phin_line(settle[0], settle[1], 0.08, prob=0.7)
klong(settle[0] + 1.0, settle[1], 0.06, pat=(1.0, 0, 0.6, 0, 0.8, 0, 0.6, 0))
ponglang_line(amnat[0], amnat[1], 0.1, prob=0.8)
klong(amnat[0], amnat[1], 0.11, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
phin_line(bung[0], bung[1], 0.08, prob=0.6)
klong(bung[0] + 1.0, bung[1], 0.06)
ponglang_line(grow[0], grow[1], 0.1, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
phin_line(buddha[0], buddha[1], 0.07, prob=0.5)
ponglang_line(at(buddha, 0.55), buddha[1], 0.08, prob=0.6)
ponglang_line(province[0], province[1], 0.11, prob=0.8)
klong(province[0], province[1], 0.1)
phin_line(payoff[0], DUR - 3.0, 0.08, prob=0.65)
klong(payoff[0] + 2.0, DUR - 3.0, 0.06, pat=(1.0, 0, 0.5, 0, 0.7, 0, 0.5, 0))

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.1)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the wind over the paddies and the hill (cover, sandstone, the statue on its crown); the town bed from the 1950s
wind_on = 1 - ramp_(settle[0], settle[0] + 2) + ramp_(buddha[0], buddha[0] + 1.5) * (1 - ramp_(province[0], province[0] + 1.5)) * 0.7
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.14, 0)


def frogs(dur, gain=1.0):
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.2 * SR):
        L = int(0.12 * SR)
        t_ = np.arange(L) / SR
        f = rng.uniform(260, 420)
        out[k : k + L] += np.sin(2 * np.pi * f * t_) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t_))) * env_ar(L, 0.01, 0.08) * 0.05
        k += int(rng.uniform(0.15, 0.6) * SR)
    return filt(out, "low", 1600) * gain




# ---------------------------------------------------------------- the small sounds
def blip(f=None, gain=1.0):
    n = int(0.16 * SR)
    t_ = np.arange(n) / SR
    f0 = f or rng.uniform(320, 620)
    tone = np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t_ * 9)) / SR) * np.exp(-t_ * 26)
    knock_ = filt(noise(n), "band", (600, 2200)) * np.exp(-t_ * 90) * 0.25
    return (tone + knock_) * 0.55 * gain


def babble(dur, density=1.0):
    n = int(dur * SR)
    syl = np.zeros(n)
    k = 0
    while k < n:
        L = int(rng.uniform(0.08, 0.22) * SR)
        syl[k : k + L] = rng.uniform(0.3, 1.0) * np.hanning(min(L, n - k))
        k += L + int(rng.exponential(0.06 / density) * SR)
    v = filt(noise(n), "band", (250, 1100)) + 0.5 * filt(noise(n), "band", (1200, 2400))
    return v * filt(syl, "low", 30) * env_ar(n, 0.3, 0.5) * 0.6


def tick(gain=1.0):
    n = int(0.05 * SR)
    return filt(noise(n), "band", (900, 2200)) * np.exp(-np.arange(n) / SR * 120) * 0.35 * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def knock(gain=1.0):
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t_ * 60) * 0.6 + np.sin(2 * np.pi * 140 * t_) * np.exp(-t_ * 35) * 0.4) * gain


def shimmer(dur, f0=392, gain=1.0):
    """the gold catching light: soft bell partials, slow, kept low"""
    n = int(dur * SR)
    out = np.zeros(n)
    for j, f in enumerate((f0, f0 * 1.5, f0 * 2, f0 * 2.5)):
        k = int(j * 0.12 * SR)
        b = bell(f, dur - j * 0.12, decay=1.4)
        out[k : k + len(b)] += b[: n - k] * (0.5 / (j + 1))
    return filt(out, "low", 2300) * gain


def cowbell(gain=1.0):
    """a wooden buffalo bell (kalo): a hollow knock"""
    n = int(0.25 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 420 * t_) + 0.5 * np.sin(2 * np.pi * 640 * t_)) * np.exp(-t_ * 18) * 0.25 * gain


def chisel(gain=1.0):
    n = int(0.07 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (700, 2200)) * np.exp(-t_ * 110) * 0.5 + np.sin(2 * np.pi * 620 * t_) * np.exp(-t_ * 70) * 0.2) * gain


def flap(gain=1.0):
    n = int(0.3 * SR)
    t_ = np.arange(n) / SR
    return filt(noise(n), "band", (200, 1200)) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * t_)) * env_ar(n, 0.05, 0.2) * 0.35 * gain


# the cover: a deep gong under a rising shimmer as the giant comes up (in the first 0.5 s), a breath as it sinks
add(sfx, gong(55, 3.4, 0.36), 0.0, pan=0.0)
add(sfx, filt(whoosh(1.4, 0.6), "low", 1200), 0.05, pan=0.0, gain=0.4)
add(sfx, shimmer(2.6, 392, 0.55), 0.25, pan=0.1)
add(sfx, filt(bell(196, 3.0, decay=1.8), "low", 2000), 1.5, pan=-0.1, gain=0.25)
add(sfx, filt(pink(int(1.2 * SR)), "low", 300) * env_ar(int(1.2 * SR), 0.3, 0.7) * 0.3, 2.6, pan=0.0)  # it sinks
add(sfx, thud(0.4, 70), 3.6, pan=0.0)
# the sandstone images: chisels in a working rhythm, a stone set down, the two images come up (a small bell each)
t = sandstone[0] + 0.6
while t < sandstone[1] - 0.4:
    add(sfx, chisel(0.7), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.34)
add(sfx, thud(0.45, 75), at(sandstone, 0.3), pan=-0.2)
add(sfx, filt(bell(330, 2.0, decay=1.4), "low", 2200), at(sandstone, 0.45), pan=-0.2, gain=0.16)
add(sfx, filt(bell(392, 2.0, decay=1.4), "low", 2200), at(sandstone, 0.65), pan=0.2, gain=0.16)
# the settlers: carts creak, a buffalo bell, feet; the houses of Ban Kho go up (hammers), voices
t = settle[0] + 0.3
while t < at(settle, 0.75):
    add(sfx, creak(0.5) * 0.28, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.22), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.5:
        add(sfx, cowbell(0.8), t + 0.1, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.35, 0.5)
t = at(settle, 0.55)
while t < settle[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.3)
add(sfx, babble(settle[1] - at(settle, 0.5), 0.8), at(settle, 0.5), pan=0.1, gain=0.18)
# the new town named: the procession's drum and feet, the crowd, a gong at the naming
t = amnat[0] + 0.3
while t < amnat[1] - 0.3:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, crowd(amnat[1] - amnat[0] - 0.5), amnat[0] + 0.3, pan=0.0, gain=0.26)
add(sfx, babble(amnat[1] - amnat[0] - 0.4, 1.0), amnat[0] + 0.2, pan=-0.2, gain=0.16)
add(sfx, gong(68, 3.0, 0.28), at(amnat, 0.35), pan=0.0)
# Ban Bung: the officials' carts up the road, the office's hammers, a bell as it opens
t = bung[0] + 1.6
while t < at(bung, 0.85):
    add(sfx, creak(0.4) * 0.22, t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, footstep(0.18), t + 0.18, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
t = at(bung, 0.2)
while t < at(bung, 0.75):
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.4)
add(sfx, filt(bell(349, 2.4, decay=1.5), "low", 2200), at(bung, 0.78), pan=0.1, gain=0.18)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the statue: bamboo knocks as the scaffold goes up, concrete (low rumbles), then the gold: a soft glint per tile
t = buddha[0] + 0.3
while t < at(buddha, 0.5):
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.4:
        add(sfx, thud(0.35, rng.uniform(60, 80)), t + 0.12, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.2, 0.32)
n = int((at(buddha, 0.55) - buddha[0]) * SR)
add(sfx, filt(pink(n), "low", 220) * env_ar(n, 0.8, 0.6) * 0.25, buddha[0] + 0.2, pan=-0.1)
t = at(buddha, 0.5)
while t < buddha[1] - 0.2:
    add(sfx, filt(bell(rng.choice([523, 587, 659, 784]), 0.6, decay=0.5), "low", 2300), t, pan=rng.uniform(-0.5, 0.5), gain=0.06)
    t += rng.uniform(0.12, 0.25)
add(sfx, shimmer(2.6, 392, 0.4), at(buddha, 0.7), pan=0.0)
add(sfx, gong(62, 3.2, 0.26), at(buddha, 0.85), pan=0.0)
# the province: the flags go up (flaps), a gong, the cheer
for j in range(7):
    add(sfx, flap(0.8), province[0] + 1.2 + j * 0.35, pan=-0.5 + j * 0.16)
add(sfx, gong(66, 3.6, 0.32), at(province, 0.3), pan=0.0)
add(sfx, crowd(province[1] - at(province, 0.3)), at(province, 0.3), pan=0.1, gain=0.3)
add(sfx, babble(province[1] - province[0] - 0.4, 1.1), province[0] + 0.2, pan=-0.2, gain=0.16)
# the payoff: the candle procession up the hill (soft feet), the temple bell, voices low
t = payoff[0] + 0.6
while t < today[1] - 0.5:
    add(sfx, footstep(0.14), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
add(sfx, babble(today[1] - payoff[0], 0.7), payoff[0], pan=0.2, gain=0.14)
for k in range(3):
    add(sfx, filt(bell(262, 3.4, decay=1.8), "low", 2200), at(payoff, 0.2 + k * 0.3), pan=0.0, gain=0.2)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.18, t0, pan=0.1)
    t_, step = t0, 0.24
    while t_ < t1 - 0.05:
        add(sfx, drum(96, 58, 0.25, 0.6), t_, pan=-0.1, gain=0.07 + 0.13 * (t_ - t0) / (t1 - t0))
        t_ += step
        step = max(0.09, step * 0.85)


order = [sandstone, settle, amnat, bung, grow, buddha, province, payoff]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.18), b_[0], pan=0.05)
# the close: the statue lit at night; slow bells instead of fireworks (the engine finale is off)
for i in range(4):
    add(music, filt(bell(rng.choice([196, 247, 294]), 3.0, decay=1.8), "low", 2000), DUR - 4.2 + i * 0.9, pan=rng.uniform(-0.4, 0.4), gain=0.14)
add(music, gong(55, 4.0, 0.2), DUR - 4.0, pan=0.0)
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_amnatcharoen.wav", music, amb, sfx)
print("wrote public/soundtrack_amnatcharoen.wav", {"hero": round(hero[0], 2), "payoff": round(payoff[0], 2)})
