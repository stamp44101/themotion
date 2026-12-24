"""Krabi soundtrack: a southern palette (the nora's pi reed and klong, ching, ranat bars) over the estuary, under a small
sound for everything that appears or moves: the earth cracking and the ropes creaking as the villagers haul the giant sword
up, a deep ring as it comes free; hoes in the pit and a bright ring as the two swords come out; the governor's oars, drums and
crowd at บ้านตลาดเก่า; the boats' poles coming down the river, the steamer's whistle and engine, the carriers' footsteps;
the tappers' knives and the racks' bamboo at dawn, the oxcart; the longtails leaving the pier for the islands; the town's
pops and traffic; the night market's crowd and stalls; the longtails between เขาขนาบน้ำ's two peaks and the swords rising;
fireworks at the end. Ambience is a sequence of places: the bay's swell, the hill forest, the river landing, the estuary, the
grove at dawn, the town bed, the river at dusk. All code (no generated audio); kept under ~2.4 kHz.

Run:  node scripts/export_timeline.mjs src/cities/krabi/timeline.ts out/timeline_krabi.json
      python3 scripts/soundtrack_krabi.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_krabi.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_krabi.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, sword, town, move, rubber, park, grow, market, khanap, today = (
    B("hero"), B("sword"), B("town"), B("move"), B("rubber"), B("park"), B("grow"), B("market"), B("khanap"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81]
D, G, Bm, A, Em = [50, 57, 62, 66], [43, 50, 55, 59], [47, 54, 59, 62], [45, 52, 57, 61], [52, 59, 64, 67]
sections = (
    (0.0, sword[0], Bm, 0.9),
    (sword[0], town[0], Em, 0.95),
    (town[0], move[0], D, 1.0),
    (move[0], rubber[0], G, 0.95),
    (rubber[0], park[0], A, 1.0),
    (park[0], grow[0], D, 0.95),
    (grow[0], market[0], G, 1.0),
    (market[0], khanap[0], Bm, 0.95),
    (khanap[0], DUR, [50, 57, 62, 66, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.6), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def khlui_line(t0, t1, amp):
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i] - 12, d * 1.1), "low", 2200), t, pan=-0.2, gain=amp)
        t += d


def pi_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i] - 12, d * 1.05), "low", 2100), t, pan=0.2, gain=amp)
        t += d


def klong(t0, t1, gain):
    pat = [1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(105, 125), 58, 0.22, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


pi_line(0.2, hero[1], 0.07)
khlui_line(sword[0] + 0.3, sword[1], 0.05)
ranat_line(sword[0] + 0.5, sword[1], 0.06, prob=0.5)
klong(town[0] + 0.1, town[1], 0.11)
pi_line(town[0], town[1], 0.06)
ranat_line(move[0], move[1], 0.1, prob=0.7)
klong(move[0] + 0.6, move[1], 0.06)
khlui_line(rubber[0], rubber[1], 0.06)
ranat_line(rubber[0] + 0.4, rubber[1], 0.08, prob=0.6)
khlui_line(park[0], park[1], 0.07)
ranat_line(park[0], park[1], 0.08, prob=0.55)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(market[0], market[1], 0.1, prob=0.7)
pi_line(market[0], market[1], 0.05)
ranat_line(khanap[0], DUR - 3.0, 0.13, prob=0.85)
pi_line(khanap[0], DUR - 3.0, 0.05)
klong(khanap[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the bay's swell on the mangrove and the karst: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the bay under the cover; the hill forest at the dig (wind); the river landing at the old town (lapping); the estuary at
# ปากน้ำ; the grove at dawn (wind in the leaves); the estuary again for the park; the town bed from the 1960s; the river at dusk
add(amb, surf_bed(0.13, 0.09) * on(0, sword[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(sword[0], town[0] + 0.3) * 0.11, 0)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * TT) ** 2) * on(town[0], move[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, surf_bed(0.1, 0.12) * on(move[0], rubber[0] + 0.3), 0, pan=0.3)
add(amb, filt(pink(N), "band", (300, 1500)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.2 * TT)) * on(rubber[0], park[0] + 0.3) * 0.07, 0, pan=-0.3)
add(amb, surf_bed(0.12, 0.1) * on(park[0], grow[0] + 0.3), 0, pan=0.2)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * TT) ** 2) * on(khanap[0], DUR - 1.0) * 0.11, 0, pan=-0.3)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1955) / 60, 0, 1) * 0.12, 0)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if Y[i] < 1960 else 0.35)
    t += rng.exponential(1.4)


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


def brass_slide(dur=0.6, gain=1.0):
    """a brass tube sliding in its sleeve: a soft rising hiss, then a metallic click home"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    hiss = filt(noise(n), "band", (400, 1600)) * np.sin(np.pi * t / dur) * 0.12
    m = int(0.12 * SR)
    tt = np.arange(m) / SR
    click = (np.sin(2 * np.pi * 1180 * tt) * 0.5 + np.sin(2 * np.pi * 1630 * tt) * 0.3) * np.exp(-tt * 45) * 0.5
    out = np.zeros(n + m)
    out[:n] += hiss
    out[n - m // 3 : n - m // 3 + m] += click
    return filt(out, "low", 2300) * gain


def oars(dur, gain=1.0):
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        k = int(t * SR)
        s = filt(noise(int(0.3 * SR)), "band", (200, 900)) * env_ar(int(0.3 * SR), 0.05, 0.22) * 0.3
        out[k : k + len(s)] += s
        t += 0.85
    return out * gain


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def prop_plane(dur, gain=1.0):
    """a radial engine running up: a buzzing low tone rising in pitch and level"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 55 + 45 * np.clip(t / dur, 0, 1)
    buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.12
    return filt(buzz, "low", 900) * env_ar(n, 0.3, 0.5) * (0.4 + 0.6 * t / dur) * gain


def hush(dur, gain=1.0):
    """the air going still at totality: a low falling swell"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 300) * np.sin(np.pi * t / dur) * 0.35 * gain + np.sin(2 * np.pi * 55 * t) * np.sin(np.pi * t / dur) * 0.08 * gain



def chisel(gain=1.0):
    """a mallet on a chisel into stone: a dull knock and a short ring"""
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    ring = (np.sin(2 * np.pi * 980 * t) * 0.4 + np.sin(2 * np.pi * 1420 * t) * 0.25) * np.exp(-t * 30)
    knock_ = filt(noise(n), "band", (300, 1500)) * np.exp(-t * 70) * 0.5
    return filt(ring + knock_, "low", 2300) * 0.6 * gain


def grind(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (120, 700)) * (0.6 + 0.4 * np.sin(2 * np.pi * 5 * t)) * np.sin(np.pi * t / dur) * 0.25 * gain


def longtail(dur, gain=1.0):
    """a longtail's car engine on its long shaft: a raspy putter"""
    return engine(dur, 62, gain, 13.0)


def water_run(dur, gain=1.0):
    n = int(dur * SR)
    return filt(noise(n), "band", (400, 1800)) * (0.7 + 0.3 * filt(noise(n), "low", 6)) * env_ar(n, 0.3, 0.5) * 0.12 * gain


def creak(gain=1.0):
    """a rope under strain: a low rubbing groan"""
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    f = 140 + 40 * np.sin(2 * np.pi * 3 * t)
    return filt(np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * filt(noise(n), "low", 30)), "low", 900) * np.sin(np.pi * t / 0.5) * 0.3 * gain


def ring(f=720, gain=1.0, decay=6.0):
    """steel coming free: a soft metallic ring (kept under the owner's ceiling)"""
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    return filt((np.sin(2 * np.pi * f * t) * 0.5 + np.sin(2 * np.pi * f * 1.51 * t) * 0.25) * np.exp(-t * decay), "low", 2300) * gain


def whistle(dur=0.9, gain=1.0):
    """the steamer's whistle: two low reeds"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(np.sin(2 * np.pi * 290 * t) * 0.4 + np.sin(2 * np.pi * 365 * t) * 0.3, "low", 1800) * env_ar(n, 0.08, 0.3) * gain


# the cover: the earth cracks and clods fall, the ropes creak and the six villagers heave in rhythm, a deep ring as the blade
# comes free; a low gong as it stands; it sinks back with a soft rumble
add(sfx, grind(2.4, 1.0), 0.05, pan=0.0)
t = 0.1
while t < 2.4:
    add(sfx, creak(0.8), t, pan=0.3)
    add(sfx, thud(0.35, 70), t + 0.2, pan=-0.1)
    add(sfx, babble(0.35, 1.2), t + 0.05, pan=0.3, gain=0.25)
    if rng.random() < 0.6:
        add(sfx, tick(0.6), t + 0.3, pan=rng.uniform(-0.4, 0.4))
    t += 0.6
add(sfx, ring(300, 0.35, 2.0), 2.4, pan=0.0)
add(sfx, gong(70, 3.0, 0.26), 2.5, pan=0.0)
add(sfx, grind(1.3, 0.6), 3.0, pan=0.0)
# the legend: hoes in the pit, a bright ring as each sword comes out, the onlookers' murmur, footsteps away
t = sword[0] + 0.4
while t < at(sword, 0.44):
    add(sfx, thud(0.3, rng.uniform(140, 190)), t, pan=rng.uniform(-0.4, 0.2))
    t += 0.38
add(sfx, ring(760, 0.35), at(sword, 0.42), pan=-0.1)
add(sfx, ring(840, 0.3), at(sword, 0.47), pan=0.1)
add(sfx, babble(2.2, 1.0), at(sword, 0.45), pan=0.2, gain=0.25)
t = at(sword, 0.64)
while t < sword[1] - 0.2:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.28
# ราว 2415: the governor's boat rowed up, the hall's posts, the drums of the procession, the crowd, a gong at the hall
add(sfx, oars(1.8, 0.8), town[0] + 0.1, pan=0.3)
for k in range(5):
    add(sfx, thud(0.3, rng.uniform(90, 130)), at(town, 0.03 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
t = at(town, 0.3)
while t < at(town, 0.85):
    add(sfx, drum(rng.uniform(90, 110), 56, 0.25, 0.7), t, pan=-0.1, gain=0.5)
    add(sfx, footstep(0.3), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, crowd(town[1] - at(town, 0.25)), at(town, 0.25), pan=0.1, gain=0.18)
add(sfx, gong(74, 2.6, 0.24), at(town, 0.86), pan=0.0)
# ราว 2443: the boats poled down the river, the steamer's whistle and engine, the pier and hall going up, the carriers
for k in range(4):
    add(sfx, splash() * 0.2, at(move, 0.05 + 0.09 * k), pan=-0.3)
add(sfx, whistle(1.0, 0.5), at(move, 0.12), pan=0.3)
add(sfx, engine(move[1] - at(move, 0.1), 45, 0.6, 4.0), at(move, 0.1), pan=0.3)
for k in range(6):
    add(sfx, thud(0.3, rng.uniform(100, 140)), at(move, 0.08 + 0.06 * k), pan=rng.uniform(-0.4, 0.4))
t = at(move, 0.42)
while t < move[1] - 0.2:
    add(sfx, footstep(0.28), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.24
add(sfx, babble(2.0, 1.0), at(move, 0.5), pan=-0.2, gain=0.2)
# rubber: a knife tick on each tree, the latex cups, the bamboo racks clacking as the sheets go up, the oxcart's wheels
t = rubber[0] + 0.3
while t < rubber[1] - 0.2:
    add(sfx, tick(0.6), t, pan=rng.uniform(-0.6, 0.6))
    if rng.random() < 0.4:
        add(sfx, filt(clink(), "low", 1600), t + 0.1, pan=rng.uniform(-0.4, 0.4), gain=0.18)
    t += rng.uniform(0.25, 0.5)
for k in range(6):
    add(sfx, thud(0.25, rng.uniform(180, 230)), at(rubber, 0.1 + 0.05 * k), pan=0.3)
t = at(rubber, 0.3)
while t < rubber[1] - 0.3:
    add(sfx, thud(0.18, 70), t, pan=-0.3)
    t += 0.5
# 2526: the longtails start one by one and leave the pier for the islands, visitors on the pier, the mangrove's birds
for k in range(5):
    add(sfx, longtail(park[1] - at(park, 0.05 + 0.07 * k) - 0.2, 0.35), at(park, 0.05 + 0.07 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, babble(2.0, 1.0), park[0] + 0.3, pan=-0.3, gain=0.22)
for k in range(3):
    add(sfx, filt(chirp_bird(), "low", 2200), at(park, 0.3 + 0.2 * k), pan=rng.uniform(-0.6, 0.6), gain=0.6)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# the night market: the stalls going up, the crowd, sizzling woks, a bell
for k in range(10):
    add(sfx, blip(gain=0.4), at(market, 0.04 + 0.03 * k), pan=rng.uniform(-0.5, 0.5))
add(sfx, crowd(market[1] - market[0]), market[0] + 0.2, pan=0.1, gain=0.2)
add(sfx, babble(market[1] - market[0] - 0.4, 1.3), market[0] + 0.3, pan=-0.2, gain=0.3)
n = int((market[1] - market[0]) * SR)
add(sfx, filt(noise(n), "band", (900, 2200)) * (0.5 + 0.5 * filt(noise(n), "low", 4)) * env_ar(n, 0.6, 0.6) * 0.04, market[0], pan=0.4)
# the payoff: the longtails between the two peaks, a low swell and two rings as the swords rise, the crowd on the riverfront
add(sfx, longtail(khanap[1] - khanap[0], 0.7), khanap[0], pan=-0.3)
add(sfx, hush(2.4, 0.8), at(khanap, 0.24), pan=0.0)
add(sfx, ring(520, 0.25, 2.5), at(khanap, 0.55), pan=-0.15)
add(sfx, ring(580, 0.22, 2.5), at(khanap, 0.6), pan=0.15)
add(sfx, babble(today[1] - khanap[0], 1.1), khanap[0] + 0.6, pan=0.2, gain=0.25)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(khanap, 0.3), pan=0.0, gain=0.14)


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


order = [sword, town, move, rubber, park, grow, market, khanap]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 3.3
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_krabi.wav", music, amb, sfx)
print("wrote public/soundtrack_krabi.wav", {"hero": round(hero[0], 2), "khanap": round(khanap[0], 2)})
