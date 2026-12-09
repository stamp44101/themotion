"""Phichit soundtrack: a central-Thai river palette (ranat ek runs, the khlui's breathy line, a pi reed for the barge, a
klong and ching) under a small sound for everything that appears or moves: the mallet on the chisel and the chips for every
bite of the cover's crocodile, then a low croak and a splash as it comes alive; spades and baskets at the old city's moat,
a bell as the chedi tops out; the barge's drums, oars and the walkers on the bank; adzes and a monastery bell at Tha Luang;
the Nan's water rushing into its new channel, the old Nan going quiet; carts, boats, the palanquin's feet; the train's
chuff, whistle and brakes; the town's pops and traffic; the crowd at Bueng Si Fai and fireworks at the end.
All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/phichit/timeline.ts out/timeline_phichit.json
      python3 scripts/soundtrack_phichit.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import math  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_phichit.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_phichit.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, oldcity, raft, thaluang, shift, move, rail, grow, statue, today = (
    B("hero"), B("oldcity"), B("raft"), B("thaluang"), B("shift"), B("move"), B("rail"), B("grow"), B("statue"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81]
Dm, F, C, Gm, Am = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [55, 62, 67, 70], [57, 64, 69, 72]
sections = (
    (0.0, oldcity[0], Dm, 1.0),
    (oldcity[0], raft[0], Dm, 1.0),
    (raft[0], thaluang[0], F, 1.0),
    (thaluang[0], shift[0], C, 0.9),
    (shift[0], move[0], Gm, 0.95),
    (move[0], rail[0], Dm, 0.95),
    (rail[0], grow[0], F, 1.0),
    (grow[0], statue[0], C, 1.0),
    (statue[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.05 * lvl)


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.5), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def khlui_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i] - 12, d * 0.95), "low", 2000), t, pan=0.25, gain=amp)
        t += d


def klong(t0, t1, gain):
    pat = [1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(100, 120), 56, 0.22, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


khlui_line(0.4, hero[1], 0.06)
ranat_line(oldcity[0], oldcity[1], 0.07, prob=0.5)
klong(raft[0], raft[1], 0.11)
t = raft[0] + 0.3
while t < raft[1] - 0.6:  # the barge's pi reed
    d = BEAT * rng.choice([1, 2])
    add(music, filt(pi_reed(rng.choice(PENTA[2:7]) - 12, d * 0.9), "low", 1900), t, pan=-0.15, gain=0.05)
    t += d
khlui_line(thaluang[0], thaluang[1], 0.07)
ranat_line(shift[0], shift[1], 0.06, prob=0.45)
ranat_line(move[0], move[1], 0.08, prob=0.6)
klong(move[0] + 0.4, move[1], 0.07)
ranat_line(rail[0], rail[1], 0.08, prob=0.65)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(statue[0], DUR - 3.0, 0.13, prob=0.85)
khlui_line(statue[0], DUR - 3.0, 0.05)
klong(statue[0] + 0.2, DUR - 3.0, 0.11)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
# the plain's wind at the cover; the old Nan's water by the old city; the Nan by the town from the shift; the town bed
wind_on = 1 - np.clip((TT - oldcity[0]) / 2.0, 0, 1) + np.clip((TT - grow[0]) / 1.5, 0, 1) * (1 - np.clip((TT - statue[0]) / 1.5, 0, 1)) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
old_on = np.clip((TT - oldcity[0]) / 1.5, 0, 1) * (1 - np.clip((TT - thaluang[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (120, 600)) * old_on * 0.09, 0)
nan_on = np.clip((TT - thaluang[0]) / 1.5, 0, 1) * (0.5 + 0.5 * np.clip((TT - shift[0]) / 2.0, 0, 1)) * (1 - np.clip((TT - grow[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (150, 900)) * nan_on * 0.1, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)


def frogs(dur, gain=1.0):
    """frogs in the paddy ditches: soft low croaks"""
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.2 * SR):
        L = int(0.12 * SR)
        t = np.arange(L) / SR
        f = rng.uniform(260, 420)
        out[k : k + L] += np.sin(2 * np.pi * f * t) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))) * env_ar(L, 0.01, 0.08) * 0.05
        k += int(rng.uniform(0.15, 0.6) * SR)
    return filt(out, "low", 1600) * gain


add(amb, frogs(oldcity[1] + 1.0), 0.0, pan=-0.3)
add(amb, frogs(shift[1] - thaluang[0]), thaluang[0], pan=0.3, gain=0.7)


# ---------------------------------------------------------------- the small sounds
def blip(f=None, gain=1.0):
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    f0 = f or rng.uniform(320, 620)
    tone = np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t * 9)) / SR) * np.exp(-t * 26)
    knock_ = filt(noise(n), "band", (600, 2200)) * np.exp(-t * 90) * 0.25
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


def chisel(gain=1.0):
    """the mallet on the chisel's handle: a hard wooden clack with a short ring"""
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (700, 2000)) * np.exp(-t * 80) * 0.5 + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) * 0.3
            + np.sin(2 * np.pi * 1150 * t) * np.exp(-t * 40) * 0.08) * gain


def croak(dur=1.1, gain=1.0):
    """the crocodile's low bellow: a growl under 200 Hz with a slow throb"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 62 + 10 * np.sin(2 * np.pi * 1.3 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR)
    s *= 0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)
    return filt(s + filt(pink(n), "low", 200) * 0.6, "low", 420) * env_ar(n, 0.12, 0.4) * 0.6 * gain


def rush(dur, gain=1.0):
    """water pushing through a new channel"""
    n = int(dur * SR)
    return filt(pink(n), "band", (120, 1200)) * env_ar(n, 0.4, 0.8) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * np.arange(n) / SR)) * 0.4 * gain


# the cover: a mallet strike on the chisel for every bite (actors: sin(10 t) peaks) until the tail is cut at 2.0 s
k = 0
while True:
    s = (math.pi / 2 + 2 * math.pi * k) / 10
    if s > 2.0:
        break
    add(sfx, chisel(1.0), s, pan=rng.uniform(-0.2, 0.2))
    add(sfx, tick(0.5), s + 0.04, pan=rng.uniform(-0.4, 0.4))
    k += 1
add(sfx, chisel(0.8), 0.0, pan=0.0)
add(sfx, croak(1.4, 1.0), 2.15, pan=0.0)
add(sfx, filt(whoosh(0.5, 0.4), "low", 1400), 2.4, pan=0.2, gain=0.4)  # the tail's sweep
add(sfx, splash() * 0.5, 3.6, pan=-0.1)  # it slides down
add(sfx, gong(78, 2.6, 0.2), 2.05, pan=0.0)
# the old city: spades, baskets tipped, voices; a bell as the chedi tops out
t = oldcity[0] + 0.4
while t < oldcity[1] - 0.3:
    add(sfx, thud(0.3, rng.uniform(80, 120)), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.5:
        add(sfx, tick(0.4), t + 0.08, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.22, 0.34)
add(sfx, babble(oldcity[1] - oldcity[0] - 0.6, 0.9), oldcity[0] + 0.4, pan=-0.1, gain=0.25)
add(sfx, filt(bell(392, 2.4, decay=1.8), "low", 2300), at(oldcity, 0.85), pan=0.1, gain=0.15)
# the barge: oars, the walkers' feet, a gong as it lands
t = raft[0] + 0.3
while t < at(raft, 0.85):
    add(sfx, splash() * 0.12, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.3), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += 0.45
add(sfx, babble(at(raft, 0.85) - raft[0], 0.8), raft[0] + 0.3, pan=0.15, gain=0.2)
add(sfx, gong(92, 3.0, 0.28), at(raft, 0.85), pan=0.0)
# Tha Luang: adzes and posts as the huts go up, a monastery bell
t = at(thaluang, 0.05)
while t < at(thaluang, 0.8):
    add(sfx, thud(0.28, rng.uniform(100, 140)), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.5), t + 0.05, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.25, 0.35)
add(sfx, filt(bell(330, 3.0, decay=1.4), "low", 2200), at(thaluang, 0.55), pan=0.0, gain=0.2)
# the shift: the Nan rushes into its new channel; then the old Nan goes quiet
add(sfx, rush(at(shift, 0.5) - shift[0] + 0.3), shift[0] + 0.1, pan=0.2)
add(sfx, filt(pink(int(1.4 * SR)), "low", 260) * env_ar(int(1.4 * SR), 0.3, 0.8) * 0.3, shift[0] + 0.3, pan=0.0)
for k in range(3):
    add(sfx, splash() * 0.35, at(shift, 0.15 + 0.1 * k), pan=0.3 - 0.2 * k)
add(sfx, filt(whoosh(1.6, 0.5), "low", 900), at(shift, 0.55), pan=-0.3, gain=0.3)
# the move: carts creaking, oars, the palanquin's feet, posts as the houses go up
t = move[0] + 0.3
while t < move[1] - 0.3:
    add(sfx, creak(0.4) * 0.35, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.4), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.45, 0.65)
add(sfx, babble(move[1] - move[0] - 0.4, 1.0), move[0] + 0.3, pan=-0.1, gain=0.25)
for k in range(8):
    add(sfx, thud(0.3, rng.uniform(90, 130)), at(move, 0.3 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, gong(98, 2.6, 0.22), at(move, 0.9), pan=0.0)
# the train: chuffs slowing to the platform, the whistle, brakes; a crowd at the station
d0 = rail[0] - 0.1
t = d0
step = 0.22
while t < at(rail, 0.72):
    add(sfx, chuff(), t, pan=0.2, gain=0.4)
    t += step
    step = min(0.6, step * 1.05)
add(sfx, filt(steam_whistle(1.2), "low", 1800), at(rail, 0.15), pan=0.2, gain=0.3)
add(sfx, filt(whoosh(0.8, 0.5), "band", (300, 1500)), at(rail, 0.7), pan=0.2, gain=0.3)
add(sfx, crowd(1.8), at(rail, 0.72), pan=-0.1, gain=0.22)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the statue: it rises with a low croak (the cover's sound back), the crowd on the park, feet
add(sfx, croak(1.2, 0.7), statue[0] + 0.4, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1200), statue[0] + 0.2, pan=0.0, gain=0.4)
add(sfx, babble(today[1] - statue[0], 1.2), statue[0], pan=0.2, gain=0.3)
add(sfx, crowd(today[1] - statue[0]), statue[0] + 0.3, pan=-0.2, gain=0.18)
t = statue[0] + 0.5
while t < today[1]:
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.18, t0, pan=0.1)
    t, step = t0, 0.24
    while t < t1 - 0.05:
        add(sfx, drum(96, 58, 0.25, 0.6), t, pan=-0.1, gain=0.07 + 0.13 * (t - t0) / (t1 - t0))
        t += step
        step = max(0.09, step * 0.85)


order = [oldcity, raft, thaluang, shift, move, rail, grow, statue]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_phichit.wav", music, amb, sfx)
print("wrote public/soundtrack_phichit.wav", {"hero": round(hero[0], 2), "statue": round(statue[0], 2)})
