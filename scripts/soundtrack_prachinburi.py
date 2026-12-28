"""Prachin Buri soundtrack: a central-eastern palette (the ranat and khlui, a soft klong and ching, a sueng-like pluck at the
herb garden, bells at the Bodhi tree) under a small sound for everything that appears or moves: the giant Bodhi tree growing
(a rising leaf rustle, a gong, its leaves falling); the Dvaravati diggers (spade thuds, earth thrown, the moat filling);
the pilgrims and the sick carried to the healing hall (feet, a ching, a bell); the families moving to the river (feet,
cart creaks, hammers as houses go up); the mansion going up (hammers, a saw, a gong when it stands); the first train (chuffs,
the whistle, the rails); the town's pops and traffic; the herb garden (a mortar and pestle, voices); the wild elephants and
hornbills of Dong Phaya Yen-Khao Yai; candles and a temple bell round the lit tree at dusk. All code (no generated audio);
kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:prachinburi
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_prachinburi.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_prachinburi.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, moat, khmer, bangkhang, mansion, train, grow, herbs, forest, bodhi, today = (
    B("hero"), B("moat"), B("khmer"), B("bangkhang"), B("mansion"), B("train"), B("grow"), B("herbs"), B("forest"), B("bodhi"),
    B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [50, 53, 55, 57, 60, 62, 65, 67, 69]
Dm, F, C, G, Am = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60]
sections = (
    (0.0, moat[0], Dm, 1.0),
    (moat[0], khmer[0], Dm, 1.0),
    (khmer[0], bangkhang[0], Am, 1.0),
    (bangkhang[0], mansion[0], F, 0.95),
    (mansion[0], train[0], C, 1.0),
    (train[0], grow[0], G, 1.0),
    (grow[0], herbs[0], C, 1.05),
    (herbs[0], forest[0], F, 0.95),
    (forest[0], bodhi[0], Dm, 1.0),
    (bodhi[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1500), "low", 2000), t0, gain=0.035 * lvl)


def walk(t0, t1, amp, inst, step=BEAT / 2, prob=0.75, lo=0, hi=len(PENTA) - 1):
    i = (lo + hi) // 2
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), lo, hi))
            add(music, filt(inst(PENTA[i]), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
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


khlui_line(0.3, hero[1], 0.06)
walk(moat[0], moat[1], 0.07, sueng, prob=0.55)
klong(moat[0] + 0.5, moat[1], 0.07, pat=(1.0, 0, 0, 0, 0.8, 0, 0, 0))
khlui_line(khmer[0], khmer[1], 0.055)
klong(khmer[0], khmer[1], 0.1, pat=(1.0, 0, 0.6, 0, 1.0, 0, 0.6, 0.4))
walk(bangkhang[0], bangkhang[1], 0.08, sueng, prob=0.65)
khlui_line(bangkhang[0] + 1.0, bangkhang[1], 0.04)
walk(mansion[0], mansion[1], 0.09, ranat_, prob=0.6)
klong(mansion[0] + 0.5, mansion[1], 0.07)
walk(train[0], train[1], 0.1, ranat_, prob=0.7)
klong(train[0], train[1], 0.09, pat=(1.0, 0.5, 0.8, 0.5, 1.0, 0.5, 0.8, 0.5))
walk(grow[0], grow[1], 0.11, ranat_, prob=0.8)
klong(grow[0] + 1.0, grow[1], 0.08)
walk(herbs[0], herbs[1], 0.09, sueng, prob=0.7)
khlui_line(herbs[0] + 0.5, herbs[1], 0.045)
khlui_line(forest[0], forest[1], 0.055)
walk(forest[0] + 1.0, forest[1], 0.06, sueng, prob=0.45)
walk(bodhi[0], DUR - 3.0, 0.09, sueng, prob=0.7, lo=3)
khlui_line(bodhi[0] + 0.5, DUR - 3.0, 0.05)
klong(bodhi[0] + 1.5, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.5)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at Si Mahosot; the river from the move to the grow; the town bed; the forest's insects; dusk at the tree
wind_on = (1 - ramp_(bangkhang[0], bangkhang[0] + 1.5)) + ramp_(bodhi[0], bodhi[0] + 1.5) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.09, 0)
river_on = ramp_(bangkhang[0], bangkhang[0] + 1.5) * (1 - ramp_(grow[0], grow[0] + 1.5)) + ramp_(herbs[0], herbs[0] + 1) * (1 - ramp_(forest[0], forest[0] + 1)) * 0.6
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.08, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * (1 - ramp_(forest[0], forest[0] + 1.0)) * 0.13, 0)
n = int((forest[1] - forest[0] + 1.0) * SR)
cic = filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * np.arange(n) / SR)) * env_ar(n, 0.8, 1.0) * 0.05
add(amb, cic, forest[0], pan=0.2)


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


add(amb, frogs(bangkhang[1] - bangkhang[0] + 1.0), bangkhang[0], pan=-0.3, gain=0.7)
add(amb, frogs(DUR - bodhi[0] - 4), bodhi[0], pan=0.3, gain=0.9)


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


def rustle(dur, gain=1.0):
    """leaves in the wind: band noise with a slow flutter"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    fl = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * 3.1 * t_) * np.sin(2 * np.pi * 0.7 * t_ + 1))
    return filt(noise(n), "band", (500, 2200)) * fl * env_ar(n, 0.3, 0.4) * 0.22 * gain


def spade(gain=1.0):
    """a spade into earth and the earth thrown: a dull bite, then a dry scatter"""
    n = int(0.32 * SR)
    t_ = np.arange(n) / SR
    bite = np.sin(2 * np.pi * 95 * t_) * np.exp(-t_ * 30) * 0.5 + filt(noise(n), "band", (180, 900)) * np.exp(-t_ * 40) * 0.5
    throw = filt(noise(n), "band", (400, 1800)) * np.exp(-np.maximum(0, t_ - 0.14) * 22) * (t_ > 0.14) * 0.3
    return (bite + throw) * gain


def saw_stroke(gain=1.0):
    n = int(0.3 * SR)
    t_ = np.arange(n) / SR
    rasp = filt(noise(n), "band", (700, 2000)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 38 * t_)))
    return rasp * np.sin(np.pi * t_ / 0.3) * 0.22 * gain


def pestle(gain=1.0):
    """a stone pestle in a mortar: a low, round knock"""
    n = int(0.16 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 180 * t_) * np.exp(-t_ * 28) * 0.6 + filt(noise(n), "band", (200, 900)) * np.exp(-t_ * 70) * 0.3) * gain


def hornbill(gain=1.0):
    """a hornbill: a loud, hoarse double bark"""
    out = np.zeros(int(0.7 * SR))
    for k0 in (0.0, 0.26):
        L = int(0.2 * SR)
        t_ = np.arange(L) / SR
        f = 420 - 160 * t_ / 0.2
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = sum(np.sin(k * ph) / k for k in range(1, 8))
        i0 = int(k0 * SR)
        out[i0 : i0 + L] += filt(v, "band", (350, 1600)) * env_ar(L, 0.02, 0.12) * 0.25
    return out * gain


def wingbeat(gain=1.0):
    n = int(0.9 * SR)
    t_ = np.arange(n) / SR
    beats = np.maximum(0, np.sin(2 * np.pi * 3.2 * t_)) ** 3
    return filt(noise(n), "band", (150, 700)) * beats * env_ar(n, 0.1, 0.3) * 0.35 * gain


# the cover: the tree grows up out of the ground (a low rise into a rustle), a gong, the wind in it, it sinks, leaves fall
n = int(1.6 * SR)
add(sfx, filt(pink(n), "low", 350) * np.linspace(0, 1, n) ** 1.4 * 0.35, 0.05, pan=0.0)
add(sfx, filt(whoosh(1.2, 0.6), "low", 1400), 0.3, pan=0.0, gain=0.45)
add(sfx, rustle(2.6, 1.2), 0.9, pan=-0.1)
add(sfx, gong(73, 2.8, 0.22), 1.5, pan=0.0)
add(sfx, filt(bell(587, 2.0, decay=2.0), "low", 2300), 1.55, pan=0.2, gain=0.12)
add(sfx, filt(pink(int(1.2 * SR)), "low", 300) * env_ar(int(1.2 * SR), 0.2, 0.7) * 0.3, 2.4, pan=0.0)  # it sinks
for i in range(6):
    add(sfx, filt(whoosh(0.5, 0.3), "band", (300, 1200)), 2.6 + i * 0.22, pan=rng.uniform(-0.5, 0.5), gain=0.12)
# moat: spades round the ring (staggered diggers), earth thrown, the water running into the cut
t = moat[0] + 0.5
while t < moat[1] - 0.3:
    add(sfx, spade(0.45), t, pan=rng.uniform(-0.6, 0.6))
    t += rng.uniform(0.16, 0.3)
n = int((moat[1] - at(moat, 0.4)) * SR)
add(sfx, filt(pink(n), "band", (200, 1100)) * np.linspace(0.2, 1, n) * env_ar(n, 0.5, 0.6) * 0.22, at(moat, 0.4), pan=0.2)
add(sfx, babble(moat[1] - moat[0] - 1.0, 0.5), moat[0] + 0.6, pan=-0.2, gain=0.1)
# khmer: the pilgrims' feet, the litter's creak, a ching each step of the bearers, the healing hall's bell
t = khmer[0] + 0.5
k = 0
while t < khmer[1] - 0.3:
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.4, 0.4))
    if k % 4 == 0:
        add(sfx, creak(0.4) * 0.25, t + 0.1, pan=0.1)
    t += BEAT / 2
    k += 1
add(sfx, filt(bell(440, 3.0, decay=1.6), "low", 2300), at(khmer, 0.45), pan=0.15, gain=0.22)
add(sfx, filt(bell(440, 3.0, decay=1.6), "low", 2300), at(khmer, 0.8), pan=0.15, gain=0.16)
add(sfx, babble(khmer[1] - khmer[0] - 0.8, 0.5), khmer[0] + 0.4, pan=0.2, gain=0.1)
# bangkhang: families on the move (feet, carts creaking, a bull's low call), then hammers as the houses go up by the river
t = bangkhang[0] + 0.4
while t < at(bangkhang, 0.7):
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.3:
        add(sfx, creak(0.5) * 0.28, t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, filt(rumble(1.0), "low", 400), at(bangkhang, 0.3), pan=-0.2, gain=0.35)
t = at(bangkhang, 0.5)
while t < bangkhang[1] - 0.2:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.34)
add(sfx, babble(bangkhang[1] - bangkhang[0] - 0.6, 0.8), bangkhang[0] + 0.3, pan=0.1, gain=0.18)
# mansion: hammers and a saw on the scaffold, steel ticks, the roof tiles laid, a gong when it stands
t = mansion[0] + 0.4
while t < at(mansion, 0.78):
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.25:
        add(sfx, saw_stroke(0.8), t + 0.08, pan=rng.uniform(-0.3, 0.3))
    if rng.random() < 0.3:
        add(sfx, tick(0.6), t + 0.15, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.3)
t = at(mansion, 0.6)
while t < at(mansion, 0.82):
    add(sfx, filt(clink(), "low", 2300), t, pan=rng.uniform(-0.4, 0.4), gain=0.5)
    t += 0.12
add(sfx, gong(70, 3.0, 0.28), at(mansion, 0.84), pan=0.0)
add(sfx, babble(mansion[1] - at(mansion, 0.84), 0.9), at(mansion, 0.84), pan=0.2, gain=0.16)
# train: the engine's chuffs speeding past, the whistle, the rail joints, the station's bell
p_station = 29.7
t = train[0] + 0.5
step = 0.32
while t < train[1] - 0.2:
    near = np.exp(-abs(t - p_station) / 1.2)
    add(sfx, chuff(), t, pan=np.clip((t - p_station) * 0.3, -0.6, 0.6), gain=0.5 + 0.9 * near)
    t += step
    step = max(0.16, step * 0.97)
add(sfx, filt(steam_whistle(1.3), "low", 2000), p_station - 1.2, pan=-0.2, gain=0.5)
t = p_station - 0.9
while t < p_station + 1.4:
    add(sfx, tick(0.9), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, thud(0.25, 70), t + 0.06, pan=0.0)
    t += 0.24
add(sfx, filt(bell(660, 1.4, decay=3.0), "low", 2300), train[0] + 0.6, pan=0.3, gain=0.12)
# the grow shot: a pop per block, traffic, a far crowd
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
add(sfx, filt(bicycle_bell(), "low", 2300), at(grow, 0.4), pan=0.4, gain=0.25)
# herbs: the beds planted (soft thuds), a mortar and pestle, racks of leaves set out (rustle), the hospital's voices
t = herbs[0] + 0.4
while t < at(herbs, 0.5):
    add(sfx, thud(0.25, rng.uniform(110, 150)), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.4)
t = at(herbs, 0.35)
while t < herbs[1] - 0.2:
    add(sfx, pestle(0.55), t, pan=-0.25)
    t += BEAT / 2
add(sfx, rustle(herbs[1] - at(herbs, 0.4), 0.7), at(herbs, 0.4), pan=0.3)
add(sfx, babble(herbs[1] - herbs[0] - 0.6, 0.8), herbs[0] + 0.3, pan=0.15, gain=0.16)
# forest: the herd's feet and rumble, a trumpet, the calves; hornbills cross (wingbeats and their bark)
t = forest[0] + 0.6
while t < forest[1] - 0.3:
    add(sfx, thud(0.3, rng.uniform(55, 70)), t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.32, 0.5)
add(sfx, filt(rumble(1.6), "low", 400), forest[0] + 0.8, pan=-0.1, gain=0.55)
add(sfx, filt(trumpet(1.2), "low", 2300), at(forest, 0.35), pan=-0.3, gain=0.6)
add(sfx, filt(trumpet(0.7), "low", 2300), at(forest, 0.62), pan=0.3, gain=0.35)
for k_, p_ in ((0.2, 0.5), (0.5, -0.4), (0.75, 0.3)):
    add(sfx, wingbeat(0.8), at(forest, k_), pan=p_)
    add(sfx, hornbill(0.8), at(forest, k_) + 0.3, pan=p_)
# the Bodhi tree at dusk: a soft pluck as each candle is lit, the temple bell, the people walking round it, a low chant
t = bodhi[0] + 0.4
while t < today[1]:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.35)
    t += rng.uniform(0.3, 0.6)
for k_ in (0.15, 0.55, 0.95):
    add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(bodhi, k_), pan=0.0, gain=0.2)
t = bodhi[0] + 0.6
while t < bodhi[1]:
    add(sfx, footstep(0.14), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
n = int((today[1] - bodhi[0]) * SR)
chant = filt(pink(n), "band", (120, 500)) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.6 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.2) * 0.12
add(sfx, chant, bodhi[0], pan=0.0)
add(sfx, babble(today[1] - bodhi[0], 0.7), bodhi[0], pan=0.2, gain=0.12)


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


order = [moat, khmer, bangkhang, mansion, train, grow, herbs, forest, bodhi]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
add(music, filt(bell(294, 4.0, decay=1.0), "low", 2300), DUR - 3.6, pan=0.0, gain=0.25)
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_prachinburi.wav", music, amb, sfx)
print("wrote public/soundtrack_prachinburi.wav", {"hero": round(hero[0], 2), "bodhi": round(bodhi[0], 2)})
