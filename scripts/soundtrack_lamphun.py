"""Lamphun soundtrack: a Lanna palette (the sueng's plucked lines, a pi chum reed, a khlui, a klong and ching, the khong gong)
under a small sound for everything that appears or moves: a gold shimmer as the giant queen draws the conch city, a whoosh as
she sinks; oars, the barge's reed and drum, the welcome on the bank; spades in the moat, bricks set on the wall, a bell as Ku
Kut rises; a chime as the relic is found, the crowd's murmur and a bell as the chedi tops out; Mangrai's drums, feet and an
elephant's trumpet at the north gate (taken without a battle on screen); gold plates clinking up to the chedi; the steam
train's chuff over the Kuang bridge and its whistle at the station; the town's pops and traffic; the estate's machines and
trucks; the festival's crowd, water and drums, and a shimmer as the queen's statue rises; lanterns at the end.
All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/lamphun/timeline.ts out/timeline_lamphun.json
      python3 scripts/soundtrack_lamphun.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_lamphun.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_lamphun.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, queen, city, kukut, relic, mangrai, tilok, rail, grow, nrie, fest, today = (
    B("hero"), B("queen"), B("city"), B("kukut"), B("relic"), B("mangrai"), B("tilok"), B("rail"), B("grow"), B("nrie"), B("fest"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.75  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (A minor pentatonic, 88 bpm, a slow Lanna sway)
BEAT = 60 / 88
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, F = [45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [41, 48, 53, 57]
sections = (
    (0.0, queen[0], Am, 1.0),
    (queen[0], city[0], C, 1.0),
    (city[0], kukut[0], Am, 1.0),
    (kukut[0], relic[0], Dm, 0.95),
    (relic[0], mangrai[0], F, 1.0),
    (mangrai[0], tilok[0], Dm, 0.95),
    (tilok[0], rail[0], C, 1.0),
    (rail[0], grow[0], G, 1.0),
    (grow[0], nrie[0], C, 1.0),
    (nrie[0], fest[0], G, 1.0),
    (fest[0], DUR, [45, 52, 57, 60, 64], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)


def sueng_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the sueng (Lanna plucked lute): stepwise runs, a note doubled now and then"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 1.0, 0.7), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
            if rng.random() < 0.2:
                add(music, filt(pluck(PENTA[i], 0.8, 0.7), "low", 2200), t + step / 2, pan=rng.uniform(-0.4, 0.4), gain=amp * 0.6)
        t += step


def reed_line(t0, t1, amp, lo=2, hi=7):
    """the pi chum: a long-breathed reed melody"""
    t = t0
    while t < t1 - 0.6:
        d = BEAT * rng.choice([1, 2, 2])
        add(music, filt(pi_reed(rng.choice(PENTA[lo:hi]) - 12, d * 0.92), "low", 1900), t, pan=-0.15, gain=amp)
        t += d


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
            add(music, drum(rng.uniform(95, 115), 54, 0.24, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


khlui_line(0.4, hero[1] + 0.5, 0.06)
reed_line(queen[0], queen[1], 0.05)
klong(queen[0] + 0.3, queen[1], 0.08)
sueng_line(city[0], kukut[1], 0.08, prob=0.6)
klong(city[0] + 0.4, city[1], 0.07)
khlui_line(kukut[0], kukut[1], 0.05)
khlui_line(relic[0], relic[1], 0.06)
sueng_line(relic[0] + 1.0, relic[1], 0.06, prob=0.5)
klong(mangrai[0], mangrai[1], 0.12, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))  # war drums
reed_line(mangrai[0] + 0.5, mangrai[1], 0.045, lo=0, hi=5)
sueng_line(tilok[0], tilok[1], 0.09, prob=0.75)
khlui_line(tilok[0], tilok[1], 0.045)
sueng_line(rail[0], rail[1], 0.07, step=BEAT / 2, prob=0.55)
sueng_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
sueng_line(nrie[0], nrie[1], 0.1, prob=0.7)
klong(nrie[0], nrie[1], 0.06)
sueng_line(fest[0], DUR - 3.0, 0.13, prob=0.85)
reed_line(fest[0], DUR - 3.0, 0.045)
klong(fest[0] + 0.2, DUR - 3.0, 0.11)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover and the wide shots; the Kuang by the landing and the moat; the town bed from 1950; the
# estate's hum
wind_on = 1 - ramp_(queen[0], queen[0] + 2.0) + ramp_(grow[0], grow[0] + 1.5) * (1 - ramp_(nrie[0], nrie[0] + 1.5)) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(queen[0], queen[0] + 1.5) * (1 - ramp_(relic[0], relic[0] + 1.5)) + ramp_(rail[0], rail[0] + 1) * (1 - ramp_(grow[0], grow[0] + 1))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)
hum_on = ramp_(nrie[0], nrie[0] + 1.0) * (1 - ramp_(nrie[1], nrie[1] + 1.0))
add(amb, filt(np.sin(2 * np.pi * 100 * TT) + 0.5 * np.sin(2 * np.pi * 150 * TT), "low", 400) * hum_on * 0.025, 0)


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


add(amb, frogs(kukut[1] + 1.0), 0.0, pan=-0.3)
add(amb, frogs(tilok[1] - relic[0]), relic[0], pan=0.3, gain=0.6)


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


def knock(gain=1.0):
    """a brick set down on the course below: a dull clay thock"""
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t * 60) * 0.6 + np.sin(2 * np.pi * 150 * t) * np.exp(-t * 35) * 0.4) * gain


def shimmer(dur, gain=1.0, base=69):
    """a soft gold shimmer: a rising run of bell-like plucks"""
    out = np.zeros(int((dur + 1.5) * SR))
    steps = int(dur / 0.11)
    for k in range(steps):
        m = PENTA[k % len(PENTA)] + 12 * (k // len(PENTA)) if base else PENTA[k % len(PENTA)]
        s = filt(bell(mtof(min(m, 84)), 1.2, decay=3.0), "low", 2300)
        i = int(k * 0.11 * SR)
        out[i : i + len(s)] += s[: len(out) - i] * (0.5 + 0.5 * k / max(1, steps))
    return out * gain


# the cover: the gold trace drawn round the conch city (0 -> 2.6 s), a whoosh and a low settle as the queen sinks
add(sfx, shimmer(2.6, 0.16), 0.15, pan=-0.1)
add(sfx, gong(82, 3.0, 0.22), 0.05, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1400), 3.1, pan=0.0, gain=0.5)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 3.4, pan=0.0)
# the queen: oars in time with the barge drum, the welcome on the bank, the party's feet up from the landing
t = queen[0] + 0.2
while t < queen[0] + 5.0:
    add(sfx, splash() * 0.16, t, pan=0.2)
    t += BEAT
add(sfx, babble(queen[1] - at(queen, 0.55), 1.0), at(queen, 0.55), pan=-0.15, gain=0.22)
add(sfx, gong(96, 2.6, 0.22), at(queen, 0.82), pan=0.0)
t = at(queen, 0.7)
while t < queen[1] + 1.0:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
# the city: spades in the moat, bricks on the wall, a bell as Ku Kut rises
t = city[0] + 0.3
while t < kukut[1] - 0.3:
    add(sfx, tick(0.5), t, pan=rng.uniform(-0.5, 0.5))
    if t > at(city, 0.4) and rng.random() < 0.6:
        add(sfx, knock(0.5), t + 0.12, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.22, 0.34)
add(sfx, babble(kukut[1] - city[0] - 0.6, 0.9), city[0] + 0.4, pan=-0.1, gain=0.2)
add(sfx, filt(bell(330, 3.0, decay=1.4), "low", 2200), at(kukut, 0.55), pan=-0.2, gain=0.18)
# the relic: a chime where it is found, the crowd's murmur, a bell as the chedi tops out
add(sfx, shimmer(1.2, 0.14), relic[0] + 0.3, pan=0.1)
add(sfx, babble(relic[1] - relic[0] - 0.4, 0.7), relic[0] + 0.3, pan=0.15, gain=0.18)
add(sfx, filt(bell(392, 2.6, decay=1.6), "low", 2300), at(relic, 0.82), pan=0.0, gain=0.2)
# mangrai: marching feet, two elephants' trumpets, the gate opening, banners up
t = mangrai[0] + 0.2
while t < at(mangrai, 0.85):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, filt(trumpet_elephant(1.2), "low", 2300), at(mangrai, 0.25), pan=-0.3, gain=0.55)
add(sfx, filt(trumpet_elephant(1.0), "low", 2300), at(mangrai, 0.45), pan=0.3, gain=0.45)
add(sfx, creak(1.2) * 1.4, at(mangrai, 0.62), pan=0.0)
add(sfx, gong(70, 2.8, 0.26), at(mangrai, 0.7), pan=0.0)
# tilok: gold plates clinking up to the chedi, a bell when it is gilded
t = tilok[0] + 0.3
while t < tilok[1] - 0.3:
    add(sfx, clink() * 0.35, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.18), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.25, 0.4)
add(sfx, shimmer(1.4, 0.13), at(tilok, 0.5), pan=0.0)
add(sfx, filt(bell(440, 2.8, decay=1.5), "low", 2300), at(tilok, 0.85), pan=0.0, gain=0.2)
# rail: the train's chuff slowing to the station, a rattle on the bridge, the whistle as it pulls in
t = rail[0] + 1.2
step = 0.16
while t < rail[0] + 4.4:
    add(sfx, chuff() * 1.2, t, pan=0.2)
    t += step
    step = min(0.42, step * 1.045)
for k in range(10):
    add(sfx, tick(0.5), rail[0] + 2.1 + k * 0.11, pan=0.1)
add(sfx, steam_whistle(1.2), rail[0] + 3.9, pan=0.15, gain=0.9)
t = rail[0] + 5.0
step = 0.4
while t < rail[1] + 1.5:
    add(sfx, chuff() * 0.9, t, pan=-0.1)
    t += step
    step = max(0.16, step * 0.92)
# grow: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# nrie: the factories go up with a pop each, presses thud in time, trucks pass
t = nrie[0] + 0.2
while t < at(nrie, 0.55):
    add(sfx, blip(rng.uniform(240, 380), 0.5), t, pan=rng.uniform(-0.6, 0.6))
    t += 0.12
t = at(nrie, 0.3)
while t < nrie[1]:
    add(sfx, drum(70, 40, 0.25, 0.5), t, pan=0.25, gain=0.5)
    t += BEAT
for k in range(3):
    n = int(2.2 * SR)
    add(sfx, filt(pink(n), "low", 220) * env_ar(n, 0.8, 1.0) * 0.35, nrie[0] + 0.4 + k * 1.3, pan=-0.5 + k * 0.5)
# fest: the crowd, the water poured, drums; a shimmer as the queen's statue rises; bells
add(sfx, babble(today[1] - fest[0], 1.2), fest[0], pan=0.2, gain=0.28)
add(sfx, crowd(today[1] - fest[0]), fest[0] + 0.3, pan=-0.2, gain=0.16)
t = at(fest, 0.3)
while t < fest[1]:
    add(sfx, splash() * 0.12, t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.4, 0.8)
add(sfx, shimmer(1.6, 0.16), fest[0] + 0.4, pan=-0.2)
add(sfx, gong(88, 3.0, 0.26), fest[0] + 2.0, pan=0.0)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(fest, 0.7), pan=0.1, gain=0.2)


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


order = [queen, city, kukut, relic, mangrai, tilok, rail, grow, nrie, fest]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the lanterns going up at the end: soft chimes, a last gong
for i in range(8):
    add(sfx, filt(bell(mtof(rng.choice(PENTA[3:])), 1.6, decay=2.4), "low", 2200), DUR - 4.6 + i * 0.45 + rng.uniform(0, 0.15), pan=rng.uniform(-0.6, 0.6), gain=0.12)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.0
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_lamphun.wav", music, amb, sfx)
print("wrote public/soundtrack_lamphun.wav", {"hero": round(hero[0], 2), "fest": round(fest[0], 2)})
