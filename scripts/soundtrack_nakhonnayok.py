"""Nakhon Nayok soundtrack: a central-plains palette at the foot of Khao Yai (the khlui and a soft pad for the forest, the
sueng-like pluck for the farms, the ranat for the town's growth, a klong and ching for the marches) under a small sound for
everything that appears or moves: the giant wild elephant's footfalls, its trumpet and its sinking; the diggers' hoes at the
Dvaravati moat; the families' feet, the buffalo and the huts going up; Phraya Tak's column (feet, hooves, a drum); the town's
pops and traffic; the academy's blocks and its bugle-like khlui; the cadets' foot march in step; the dam's concrete lifts,
rollers and the reservoir filling; the rafts' paddles and white water; the lit dam at dusk with the elephant back, frogs and
cicadas. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:nakhonnayok
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_nakhonnayok.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_nakhonnayok.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, dvara, nayok, taksin, grow, crma, cadets, dam, raft, dusk, today = (
    B("hero"), B("dvaravati"), B("nayok"), B("taksin"), B("grow"), B("crma"), B("cadets"), B("dam"), B("raft"), B("dusk"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [57, 60, 62, 65, 67, 69, 72, 74, 77]
Dm, F, C, Am, Bb, G = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [45, 52, 57, 60], [46, 53, 58, 62], [43, 50, 55, 59]
sections = (
    (0.0, dvara[0], Dm, 1.0),
    (dvara[0], nayok[0], Am, 0.95),
    (nayok[0], taksin[0], F, 1.0),
    (taksin[0], grow[0], Dm, 1.05),
    (grow[0], crma[0], C, 1.0),
    (crma[0], cadets[0], G, 1.0),
    (cadets[0], dam[0], C, 1.05),
    (dam[0], raft[0], Bb, 1.0),
    (raft[0], dusk[0], F, 1.05),
    (dusk[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.04 * lvl)


def line(fn, t0, t1, amp, step=BEAT / 2, prob=0.75, pan=0.35):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(fn(PENTA[i]), "low", 2200), t, pan=rng.uniform(-pan, pan), gain=amp)
        t += step


sueng = lambda m: pluck(m, 1.0, bright=0.7)
ranat_ = lambda m: ranat(m, 0.5)


def khlui_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i] - 12, d * 0.95), "low", 2000), t, pan=0.25, gain=amp)
        t += d


def klong(t0, t1, gain, pat=(1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0)):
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


khlui_line(0.3, dvara[1], 0.06)
klong(dvara[0] + 0.5, dvara[1], 0.06, pat=(1.0, 0, 0, 0, 0.6, 0, 0, 0))
line(sueng, nayok[0], nayok[1], 0.09, prob=0.65)
khlui_line(nayok[0] + 1.0, nayok[1], 0.04)
klong(taksin[0], taksin[1], 0.12, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
khlui_line(taksin[0] + 0.3, taksin[1], 0.05)
line(ranat_, grow[0], grow[1], 0.11, prob=0.78)
klong(grow[0] + 1.0, grow[1], 0.08)
line(ranat_, crma[0], crma[1], 0.08, prob=0.55)
khlui_line(crma[0] + 0.4, crma[1], 0.05)
klong(cadets[0], cadets[1], 0.12, pat=(1.0, 0, 0.8, 0, 1.0, 0, 0.8, 0))
line(ranat_, cadets[0] + 0.5, cadets[1], 0.07, prob=0.5)
line(ranat_, dam[0], dam[1], 0.08, prob=0.55)
klong(dam[0], dam[1], 0.08, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
line(ranat_, raft[0], raft[1], 0.11, prob=0.82)
klong(raft[0], raft[1], 0.1)
line(sueng, dusk[0], DUR - 3.0, 0.1, prob=0.7)
khlui_line(dusk[0] + 0.5, DUR - 3.0, 0.055)
klong(dusk[0] + 2.0, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.5)
    t += rng.exponential(0.9)
# the forest at the foot of Khao Yai (cover, Taksin, the academy, the dam, the rafts); the plain's breeze; the town bed
forest_on = (1 - ramp_(dvara[0], dvara[0] + 1.5)) + ramp_(taksin[0], taksin[0] + 1) * (1 - ramp_(grow[0], grow[0] + 1.5)) \
    + ramp_(crma[0], crma[0] + 1.5) * 0.8
add(amb, filt(pink(N), "band", (90, 500)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * TT)) * np.clip(forest_on, 0, 1) * 0.1, 0)
plain_on = ramp_(dvara[0], dvara[0] + 1.5) * (1 - ramp_(taksin[0], taksin[0] + 1.5))
add(amb, filt(pink(N), "band", (120, 700)) * plain_on * 0.08, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * (1 - ramp_(dam[0], dam[0] + 1.5)) * 0.14, 0)
# the river below the dam at the rafts
add(amb, filt(pink(N), "band", (150, 1100)) * ramp_(raft[0] - 0.5, raft[0] + 1) * (1 - ramp_(dusk[0], dusk[0] + 1.5)) * 0.14, 0)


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


def cicadas(dur, gain=1.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    buzz = filt(noise(n), "band", (1500, 2300)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.4 * t_)) * env_ar(n, 1.2, 1.2)
    return buzz * 0.05 * gain


add(amb, frogs(nayok[1] - nayok[0] + 0.6), nayok[0], pan=-0.3, gain=0.7)
add(amb, frogs(DUR - dusk[0] - 4), dusk[0] + 0.5, pan=0.3, gain=0.9)
add(amb, cicadas(DUR - dusk[0] - 4), dusk[0], pan=-0.2, gain=0.8)


# ---------------------------------------------------------------- the small sounds
def heavy_foot(gain=1.0):
    """an elephant's footfall: a deep thump with a little dust"""
    n = int(0.3 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 52 * t_) * np.exp(-t_ * 14) * 0.9 + filt(noise(n), "band", (120, 700)) * np.exp(-t_ * 30) * 0.35) * gain


def hoof(gain=1.0):
    n = int(0.12 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 110 * t_) * np.exp(-t_ * 40) * 0.6 + filt(noise(n), "band", (200, 1300)) * np.exp(-t_ * 70) * 0.5) * gain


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


def hoe(gain=1.0):
    """a hoe into wet earth: a dull chock and a little mud"""
    n = int(0.18 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (180, 900)) * np.exp(-t_ * 35) * 0.7 + np.sin(2 * np.pi * 95 * t_) * np.exp(-t_ * 30) * 0.4) * gain


def moo(dur=1.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 120 - 25 * t_ / dur
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 10))
    return filt(saw, "band", (150, 800)) * env_ar(n, 0.15, 0.4) * 0.25


def hum(dur, f=100, gain=1.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t_) + 0.3 * np.sin(2 * np.pi * 2 * f * t_)) * env_ar(n, 0.6, 0.8) * 0.05 * gain


# the cover: the giant elephant's footfalls (first sound), the trunk lifts and it trumpets, a gong, it sinks into the land
t = 0.02
while t < 2.8:
    add(sfx, heavy_foot(1.0), t, pan=-0.15 + 0.3 * t / 2.8)
    add(sfx, filt(rumble(0.5), "low", 300), t + 0.05, pan=0.0, gain=0.2)
    t += 0.62
add(sfx, filt(trumpet(1.4), "low", 2300), 1.6, pan=0.0, gain=0.85)
add(sfx, gong(73, 2.8, 0.22), 2.4, pan=0.0)
add(sfx, filt(pink(int(1.2 * SR)), "low", 280) * env_ar(int(1.2 * SR), 0.2, 0.7) * 0.32, 2.8, pan=0.0)  # it sinks
# Dong Lakhon: hoes into the earth along the oval, baskets of earth thrown onto the bank, voices
t = dvara[0] + 0.4
while t < dvara[1] - 0.3:
    add(sfx, hoe(0.55), t, pan=rng.uniform(-0.6, 0.6))
    if rng.random() < 0.35:
        add(sfx, thud(0.22, 110), t + 0.18, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.16, 0.3)
add(sfx, babble(dvara[1] - dvara[0] - 0.6, 0.6), dvara[0] + 0.4, pan=0.1, gain=0.14)
# the "nayok" legend: families walk back in, the buffalo, the huts go up (knocks), the fields
t = nayok[0] + 0.5
while t < at(nayok, 0.7):
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, moo(1.0), at(nayok, 0.35), pan=-0.3, gain=0.7)
add(sfx, moo(0.8), at(nayok, 0.7), pan=0.3, gain=0.5)
t = at(nayok, 0.5)
while t < nayok[1] - 0.2:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.35)
add(sfx, babble(nayok[1] - at(nayok, 0.3), 0.8), at(nayok, 0.3), pan=0.0, gain=0.18)
# Phraya Tak's column: feet in step, the leader's hooves, a drum
t = taksin[0] + 0.3
k = 0
while t < taksin[1] - 0.2:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    if k % 2 == 0:
        add(sfx, hoof(0.55), t + 0.15, pan=0.1)
    t += BEAT / 2
    k += 1
add(sfx, babble(taksin[1] - taksin[0] - 0.4, 0.5), taksin[0] + 0.2, pan=-0.2, gain=0.1)
# the grow shot: a pop per block, then traffic on the new roads
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.17)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# the academy at Khao Cha-ngok: each block set down (a low thud and ticks), the flags (a flap), a gong
t = crma[0] + 0.5
for j in range(5):
    add(sfx, thud(0.4, 85), at(crma, 0.12 + j * 0.13), pan=-0.4 + j * 0.2)
    add(sfx, tick(0.6), at(crma, 0.12 + j * 0.13) + 0.1, pan=-0.4 + j * 0.2)
add(sfx, filt(whoosh(0.6, 0.4), "low", 1400), at(crma, 0.8), pan=0.2, gain=0.3)
add(sfx, gong(82, 2.4, 0.2), at(crma, 0.82), pan=0.0)
# the cadets' foot march: boots in step (two files), a cheer as they arrive
t = cadets[0] + 0.2
k = 0
while t < cadets[1] - 0.3:
    add(sfx, footstep(0.34), t, pan=-0.25)
    add(sfx, footstep(0.3), t + 0.02, pan=0.25)
    t += BEAT / 2
    k += 1
add(sfx, crowd(1.6), cadets[1] - 1.7, pan=0.0, gain=0.25)
# the dam: concrete lifts (low rumbles), rollers, steel ticks; the reservoir filling (a rising wash)
t = dam[0] + 0.3
while t < dam[1] - 0.3:
    add(sfx, thud(0.4, rng.uniform(60, 80)), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, tick(0.55), t + 0.15, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.3, 0.45)
n = int((dam[1] - dam[0]) * SR)
add(sfx, hum(dam[1] - dam[0] - 0.4, 78, 1.1), dam[0] + 0.2, pan=0.2)  # the rollers' engines
add(sfx, filt(pink(n), "low", 220) * env_ar(n, 1.0, 0.8) * 0.28, dam[0], pan=-0.1)
n = int(2.0 * SR)
add(sfx, filt(pink(n), "band", (200, 1200)) * np.linspace(0, 1, n) ** 1.5 * 0.3, dam[1] - 2.0, pan=-0.2)
# the rafts: paddles, white water, the riders' shouts
t = raft[0] + 0.3
while t < raft[1] - 0.2:
    add(sfx, splash() * 0.16, t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.4)
add(sfx, crowd(raft[1] - raft[0] - 0.6), raft[0] + 0.3, pan=0.1, gain=0.22)
# dusk: the spillway's water, the crest lights (a soft pluck each), the elephant comes back (feet, a low trumpet)
n = int((DUR - dusk[0] - 3.5) * SR)
add(sfx, filt(pink(n), "band", (120, 1000)) * env_ar(n, 1.0, 1.5) * 0.2, dusk[0], pan=0.2)
t = dusk[0] + 1.6
for j in range(8):
    add(sfx, filt(pluck(PENTA[3 + j % 5], 0.6, bright=0.5), "low", 2000) * 0.5, t + j * 0.35, pan=-0.5 + j * 0.13, gain=0.3)
t = dusk[0] + 1.0
while t < dusk[1] - 1.0:
    add(sfx, heavy_foot(0.45), t, pan=-0.2)
    t += 0.75
add(sfx, filt(trumpet(1.1), "low", 2000), at(dusk, 0.85), pan=-0.1, gain=0.5)
add(sfx, filt(rumble(1.4), "low", 380), at(dusk, 0.55), pan=-0.1, gain=0.4)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    if n <= 0:
        return
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.16, t0, pan=0.1)
    t_, step = t0, 0.24
    while t_ < t1 - 0.05:
        add(sfx, drum(96, 58, 0.25, 0.6), t_, pan=-0.1, gain=0.07 + 0.12 * (t_ - t0) / (t1 - t0))
        t_ += step
        step = max(0.09, step * 0.85)


order = [dvara, nayok, taksin, grow, crma, cadets, dam, raft, dusk]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.8, b_[0] + 0.05)
    add(sfx, gong(74, 2.4, 0.18), b_[0], pan=0.05)
for i in range(5):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.25)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_nakhonnayok.wav", music, amb, sfx)
print("wrote public/soundtrack_nakhonnayok.wav", {"hero": round(hero[0], 2), "dusk": round(dusk[0], 2)})
