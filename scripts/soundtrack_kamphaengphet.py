"""Kamphaeng Phet soundtrack: a central-Thai river palette (ranat ek runs, the khlui's line, a pi reed for the royal boats,
a klong and ching) under a small sound for everything that appears or moves: a stone knock for every laterite block that
lands on the cover's elephant, then a whoosh and the elephant's trumpet; oars, feet and a temple bell at Nakhon Chum;
picks in the laterite pits, carriers' feet and blocks set on the wall; the town going quiet and the forest (birds, wind) as the
boats leave; the rafts' creak and water on the Ping; the royal boats' drums and the crowd; the town's pops and traffic;
bells and visitors at the park; the festival's crowd, drums and the elephant's trumpet again; fireworks at the end.
All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/kamphaengphet/timeline.ts out/timeline_kamphaengphet.json
      python3 scripts/soundtrack_kamphaengphet.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import math  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_kamphaengphet.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_kamphaengphet.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, relic, wall, ruin, timber, royal, grow, unesco, fest, today = (
    B("hero"), B("relic"), B("wall"), B("ruin"), B("timber"), B("royal"), B("grow"), B("unesco"), B("fest"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81]
Dm, F, C, Gm, Am = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [55, 62, 67, 70], [57, 64, 69, 72]
sections = (
    (0.0, relic[0], Dm, 1.0),
    (relic[0], wall[0], F, 1.0),
    (wall[0], ruin[0], Dm, 1.0),
    (ruin[0], timber[0], Gm, 0.85),
    (timber[0], royal[0], C, 0.95),
    (royal[0], grow[0], F, 1.0),
    (grow[0], unesco[0], C, 1.0),
    (unesco[0], fest[0], F, 1.0),
    (fest[0], DUR, [50, 57, 62, 65, 69], 1.05),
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
klong(relic[0], relic[1], 0.09)
khlui_line(relic[0], relic[1], 0.05)
ranat_line(wall[0], wall[1], 0.08, prob=0.6)
klong(wall[0] + 0.4, wall[1], 0.07)
khlui_line(ruin[0], ruin[1], 0.07)
ranat_line(timber[0], timber[1], 0.07, prob=0.55)
klong(royal[0], royal[1], 0.11)
t = royal[0] + 0.3
while t < royal[1] - 0.6:  # the royal boats' pi reed
    d = BEAT * rng.choice([1, 2])
    add(music, filt(pi_reed(rng.choice(PENTA[2:7]) - 12, d * 0.9), "low", 1900), t, pan=-0.15, gain=0.05)
    t += d
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(unesco[0], unesco[1], 0.1, prob=0.7)
ranat_line(fest[0], DUR - 3.0, 0.13, prob=0.85)
khlui_line(fest[0], DUR - 3.0, 0.05)
klong(fest[0] + 0.2, DUR - 3.0, 0.11)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
# the plain's wind at the cover and the grow shot; the Ping by Nakhon Chum, the walls and the rafts; the forest in the ruin;
# the town bed from 1950
wind_on = 1 - np.clip((TT - relic[0]) / 2.0, 0, 1) + np.clip((TT - grow[0]) / 1.5, 0, 1) * (1 - np.clip((TT - unesco[0]) / 1.5, 0, 1)) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
ping_on = np.clip((TT - relic[0]) / 1.5, 0, 1) * (1 - np.clip((TT - grow[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (150, 900)) * ping_on * 0.09, 0)
forest_on = np.clip((TT - ruin[0]) / 1.5, 0, 1) * (1 - np.clip((TT - timber[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (300, 1600)) * forest_on * 0.05, 0)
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


add(amb, frogs(relic[1] + 1.0), 0.0, pan=-0.3)
add(amb, frogs(timber[1] - ruin[0]), ruin[0], pan=0.3, gain=0.7)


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


# the cover: a stone knock for each block landing (the actors' laying runs 0.5 -> 1.0 over 2 s), the elephant's trumpet
from elephant_voices import trumpet, rumble  # noqa: E402


def knock(gain=1.0):
    """a laterite block set down on another: a dull stone thock"""
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t * 60) * 0.6 + np.sin(2 * np.pi * 140 * t) * np.exp(-t * 35) * 0.4) * gain


t = 0.0
while t < 2.0:
    add(sfx, knock(0.9), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.09 + 0.06 * t
add(sfx, filt(whoosh(0.7, 0.5), "low", 1400), 2.0, pan=0.0, gain=0.5)
add(sfx, filt(trumpet(1.3), "low", 2300), 2.35, pan=0.0, gain=0.8)
add(sfx, filt(rumble(1.3), "low", 400), 2.5, pan=0.0, gain=0.5)
add(sfx, gong(78, 2.6, 0.2), 2.05, pan=0.0)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 3.4, pan=0.0)  # it sinks
# the relic: oars, feet on the bank, a temple bell as the chedi tops out
t = relic[0] + 0.3
while t < at(relic, 0.8):
    add(sfx, splash() * 0.12, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.3), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += 0.45
add(sfx, babble(at(relic, 0.85) - relic[0], 0.8), relic[0] + 0.3, pan=0.15, gain=0.2)
add(sfx, filt(bell(392, 2.4, decay=1.8), "low", 2300), at(relic, 0.85), pan=0.1, gain=0.18)
# the wall: picks in the pits, blocks set down, feet
t = wall[0] + 0.3
while t < wall[1] - 0.3:
    add(sfx, tick(0.5), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.5:
        add(sfx, knock(0.5), t + 0.12, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.25), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.22, 0.34)
add(sfx, babble(wall[1] - wall[0] - 0.6, 0.9), wall[0] + 0.4, pan=-0.1, gain=0.22)
add(sfx, filt(bell(330, 3.0, decay=1.4), "low", 2200), at(wall, 0.75), pan=0.0, gain=0.18)  # Wat Chang Rop
# the ruin: oars leaving, then quiet; a low swell as the forest closes
t = ruin[0] + 0.5
while t < at(ruin, 0.7):
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.3, 0.3))
    t += 0.55
add(sfx, filt(whoosh(2.4, 0.4), "low", 700), at(ruin, 0.5), pan=-0.2, gain=0.35)
# the timber: the rafts' logs creak and knock; water
t = timber[0] + 0.3
while t < timber[1] - 0.3:
    add(sfx, creak(0.5) * 0.3, t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.4:
        add(sfx, thud(0.25, rng.uniform(90, 130)), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.45, 0.7)
add(sfx, filt(bell(440, 2.6, decay=1.6), "low", 2300), at(timber, 0.6), pan=-0.1, gain=0.15)  # the new chedi
# the royal boats: oars in time, a gong, the crowd on the bank
t = royal[0] + 0.2
while t < at(royal, 0.8):
    add(sfx, splash() * 0.16, t, pan=0.2)
    t += BEAT
add(sfx, crowd(royal[1] - at(royal, 0.4)), at(royal, 0.4), pan=-0.1, gain=0.2)
add(sfx, gong(92, 3.0, 0.28), at(royal, 0.75), pan=0.0)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# unesco: bells, visitors' feet and voices
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), unesco[0] + 0.3, pan=0.0, gain=0.2)
add(sfx, babble(unesco[1] - unesco[0] - 0.3, 0.8), unesco[0] + 0.2, pan=0.1, gain=0.2)
t = unesco[0] + 0.5
while t < unesco[1]:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT
# the festival: blocks knock in again, the trumpet back; drums, the crowd
f0 = fest[0] + 0.6
t = f0
while t < f0 + 2.0:
    add(sfx, knock(0.6), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.14
add(sfx, filt(trumpet(0.9), "low", 2300), f0 + 2.35, pan=0.1, gain=0.6)
add(sfx, babble(today[1] - fest[0], 1.2), fest[0], pan=0.2, gain=0.3)
add(sfx, crowd(today[1] - fest[0]), fest[0] + 0.3, pan=-0.2, gain=0.18)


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


order = [relic, wall, ruin, timber, royal, grow, unesco, fest]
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
mix = master("public/soundtrack_kamphaengphet.wav", music, amb, sfx)
print("wrote public/soundtrack_kamphaengphet.wav", {"hero": round(hero[0], 2), "fest": round(fest[0], 2)})
