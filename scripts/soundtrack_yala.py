"""Yala soundtrack: a deep-south palette (a serunai-like reed and a plucked gambus over rebana frame drums for the Malay
river town, the ranat at the town's growth, a pad under it all) and a small sound for everything that appears or moves:
the gilt pillar rising out of the ground and the golden web drawing itself (a rumble, a rising whoosh, a pluck for each
radial, a shimmer as each ring closes, a gong); the pilgrims' soft feet, a temple bell and a murmur at the cave; oars, the
boats bumping the bank, hammers and voices as the stilt houses go up; hoes, the sluice's water and the baskets at the tin
pit; sleepers knocked in, the first train's chuff, whistle and brakes, the platform's voices; the grow shot's pops and
traffic; the mosque going up and the worshippers' feet; the mountain wind and the mist at Aiyoeweng, dawn birds and feet on
the glass walk; the park's crowd and the lit web's shimmer, glowing on at the end. All code (no generated audio); kept
under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/yala/timeline.ts out/timeline_yala.json
      python3 scripts/soundtrack_yala.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_yala.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_yala.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, cave, mueang, tin, train, grow, mosque, skywalk, payoff, today = (
    B("hero"), B("cave"), B("mueang"), B("tin"), B("train"), B("grow"), B("mosque"), B("skywalk"), B("payoff"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor, a Malay asli feel with Thai colour, 96 bpm)
BEAT = 60 / 96
SCALE = [62, 64, 65, 67, 69, 70, 72, 74, 76, 77]
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Dm, Gm, A7, F, Bb, C = [50, 57, 62, 65], [55, 58, 62, 67], [45, 52, 57, 61], [53, 57, 60, 65], [46, 53, 58, 62], [48, 55, 60, 64]
sections = (
    (0.0, cave[0], Dm, 1.0),
    (cave[0], mueang[0], Gm, 0.95),
    (mueang[0], tin[0], Dm, 1.0),
    (tin[0], train[0], A7, 0.95),
    (train[0], grow[0], F, 1.0),
    (grow[0], mosque[0], C, 1.0),
    (mosque[0], skywalk[0], Bb, 0.95),
    (skywalk[0], payoff[0], Gm, 0.95),
    (payoff[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1300), t0, gain=0.09 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1400), "low", 1800), t0, gain=0.035 * lvl)


def reed_line(t0, t1, amp):
    """the serunai: a long ornamented reed line"""
    t, i = t0, 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2, 0.5])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2, 0]), 0, len(SCALE) - 1))
        add(music, filt(pi_reed(SCALE[i], d + 0.1), "low", 2200), t, pan=0.15, gain=amp)
        t += d


def gambus(t0, t1, amp):
    t, i = t0, 3
    while t < t1 - 0.3:
        d = BEAT * rng.choice([0.5, 0.5, 1])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2]), 0, len(SCALE) - 1))
        add(music, filt(pluck(SCALE[i] - 12, 1.0, bright=0.8), "low", 2000), t, pan=-0.25, gain=amp)
        t += d


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.5), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def rebana(t0, t1, gain):
    """frame drums: dum . tak dum . tak tak ."""
    pat = [1.0, 0, 0.5, 0.8, 0, 0.5, 0.5, 0]
    t, k = t0, 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            low = g >= 0.8
            add(music, drum(rng.uniform(90, 110) if low else rng.uniform(170, 200), 60 if low else 120, 0.2, 0.7), t, pan=-0.15 if low else 0.2, gain=gain * g)
        t += BEAT / 2
        k += 1


gambus(0.4, hero[1], 0.06)
reed_line(cave[0] + 0.3, cave[1], 0.05)
gambus(mueang[0], mueang[1], 0.07)
rebana(mueang[0] + 0.5, mueang[1], 0.08)
reed_line(tin[0], tin[1], 0.05)
rebana(tin[0] + 0.5, tin[1], 0.07)
gambus(train[0], train[1], 0.06)
rebana(train[0], train[1], 0.1)
ranat_line(grow[0], grow[1], 0.1, prob=0.75)
rebana(grow[0] + 1.0, grow[1], 0.09)
reed_line(mosque[0], mosque[1], 0.05)
gambus(mosque[0] + 0.5, mosque[1], 0.05)
reed_line(skywalk[0], skywalk[1], 0.045)
ranat_line(skywalk[0] + 1.0, skywalk[1], 0.06, prob=0.5)
rebana(payoff[0], DUR - 3.0, 0.12)
reed_line(payoff[0], DUR - 3.0, 0.065)
gambus(payoff[0], DUR - 3.0, 0.05)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the forest's wind at the cover and the cave; the Pattani from the boats to the train; the mountain wind at Aiyoeweng;
# the town's bed from the 1950s
wind_on = (1 - ramp_(mueang[0], mueang[0] + 1.5)) + ramp_(skywalk[0], skywalk[0] + 1.2) * (1 - ramp_(payoff[0], payoff[0] + 1.2)) * 1.3
add(amb, filt(pink(N), "band", (80, 420)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(mueang[0], mueang[0] + 1.5) * (1 - ramp_(tin[0], tin[0] + 1.5))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        g = 1.0 if t < grow[0] or skywalk[0] < t < skywalk[1] else 0.45
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=g)
    t += rng.exponential(1.0)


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


def hum(dur, f=100, gain=1.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t_) + 0.3 * np.sin(2 * np.pi * 2 * f * t_)) * env_ar(n, 0.6, 0.8) * 0.05 * gain


def shimmer(dur, gain=1.0):
    """a soft rising sweep of plucks (a ring of the web closing)"""
    out = np.zeros(int((dur + 1.0) * SR))
    k = 0
    for j, m in enumerate(PENTA[2:]):
        s = filt(pluck(m, 0.8, bright=0.6), "low", 2200) * (0.5 + 0.5 * j / 6)
        i0 = int(j * dur / 7 * SR)
        out[i0 : i0 + len(s)] += s[: len(out) - i0]
        k += 1
    return out * gain


def water_run(dur, gain=1.0):
    n = int(dur * SR)
    return filt(pink(n), "band", (300, 1600)) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * np.arange(n) / SR)) * env_ar(n, 0.4, 0.5) * 0.25 * gain


# the cover: the pillar rises out of the ground (a rumble and a rising whoosh), a gong as it stands; a pluck for each radial
# shooting out, a shimmer for each ring closing; it sinks back with a low rumble
n = int(1.3 * SR)
add(sfx, filt(pink(n), "low", 260) * env_ar(n, 0.3, 0.5) * 0.45, 0.0, pan=0.0)
add(sfx, filt(whoosh(1.2, 0.7), "low", 1400), 0.05, pan=0.0, gain=0.5)
add(sfx, gong(73, 3.0, 0.28), 1.2, pan=0.0)
for i in range(8):
    add(sfx, filt(pluck(PENTA[2 + i % 6], 0.7, bright=0.6), "low", 2200), 0.45 + i * 0.05 + 0.12 * i, pan=-0.7 + 0.2 * i, gain=0.25)
for i in range(4):
    add(sfx, shimmer(0.8, 0.22), 1.05 + i * 0.35, pan=-0.3 + 0.2 * i)
n = int(1.2 * SR)
add(sfx, filt(pink(n), "low", 300) * env_ar(n, 0.2, 0.6) * 0.3, 2.65, pan=0.0)
# the cave: soft bare feet on the path, a temple bell, a low murmur of chanting as they kneel
t = cave[0] + 0.5
while t < at(cave, 0.82):
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT * 0.75
add(sfx, filt(bell(392, 3.4, decay=1.4), "low", 2300), at(cave, 0.35), pan=-0.2, gain=0.16)
add(sfx, filt(bell(330, 3.4, decay=1.4), "low", 2300), at(cave, 0.78), pan=-0.2, gain=0.14)
n = int((cave[1] - at(cave, 0.7)) * SR)
add(sfx, filt(pink(n), "band", (120, 420)) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.6 * np.arange(n) / SR)) * env_ar(n, 0.6, 0.6) * 0.2, at(cave, 0.7), pan=-0.1)
# mueang: oars up the river, the boats bump the bank, hammers as the stilt houses go up, voices
t = mueang[0] + 0.5
while t < at(mueang, 0.58):
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
for j in range(4):
    add(sfx, thud(0.35, 80), at(mueang, 0.55) + j * 0.14, pan=-0.2 + j * 0.13)
t = at(mueang, 0.45)
while t < mueang[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
add(sfx, babble(mueang[1] - at(mueang, 0.45), 0.9), at(mueang, 0.45), pan=0.1, gain=0.22)
# tin: hoes in the gravel, the sluice's running water, baskets tipped, voices
t = tin[0] + 0.4
while t < tin[1] - 0.2:
    add(sfx, tick(0.7), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.35:
        add(sfx, thud(0.28, rng.uniform(100, 140)), t + 0.12, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.34)
add(sfx, water_run(tin[1] - tin[0] - 0.3, 1.0), tin[0] + 0.3, pan=0.25)
add(sfx, babble(tin[1] - tin[0] - 1.0, 0.7), tin[0] + 0.8, pan=-0.2, gain=0.16)
# train: sleepers knocked in as the line is laid, the first train's chuff, its whistle, the brakes, the platform's voices
t = train[0] + 0.1
while t < at(train, 0.35):
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += 0.22
t = at(train, 0.16)
while t < at(train, 0.66):
    k = (t - at(train, 0.16)) / (at(train, 0.66) - at(train, 0.16))
    add(sfx, chuff(), t, pan=-0.4 + 0.6 * k, gain=0.5)
    t += 0.18 + 0.32 * k
add(sfx, filt(steam_whistle(1.2), "low", 2000), at(train, 0.3), pan=-0.2, gain=0.4)
n = int(0.9 * SR)
add(sfx, filt(noise(n), "band", (500, 1800)) * env_ar(n, 0.05, 0.6) * 0.12, at(train, 0.62), pan=0.1)
add(sfx, babble(train[1] - at(train, 0.6), 1.0), at(train, 0.6), pan=0.2, gain=0.2)
t = at(train, 0.88)
while t < train[1] + 0.4:
    add(sfx, chuff(), t, pan=0.3, gain=0.35)
    t += 0.42
# the grow shot: a pop per block, a knock per street laid, traffic later
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# the mosque: building knocks as it rises, then the worshippers' feet and a low murmur
t = mosque[0] + 0.3
while t < at(mosque, 0.6):
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.3:
        add(sfx, tick(0.5), t + 0.1, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.22, 0.34)
t = at(mosque, 0.55)
while t < mosque[1] + 0.3:
    add(sfx, footstep(0.15), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT * 0.6
add(sfx, babble(mosque[1] - at(mosque, 0.55), 0.6), at(mosque, 0.55), pan=0.1, gain=0.12)
# the skywalk: the mist rolling in (a long soft whoosh), the tower's steel set, feet and voices on the glass walk
add(sfx, filt(whoosh(2.4, 0.6), "low", 900), skywalk[0] + 0.2, pan=-0.3, gain=0.35)
add(sfx, filt(whoosh(2.0, 0.5), "low", 900), at(skywalk, 0.55), pan=0.3, gain=0.28)
t = at(skywalk, 0.7)
while t < at(skywalk, 0.9):
    add(sfx, tick(0.7), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.12
t = at(skywalk, 0.88)
while t < skywalk[1] + 0.4:
    add(sfx, footstep(0.14), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT * 0.7
add(sfx, babble(skywalk[1] - at(skywalk, 0.88) + 0.3, 0.8), at(skywalk, 0.88), pan=0.2, gain=0.14)
# the payoff: the web lights up ring by ring (shimmers), the park's crowd and feet, traffic
for i in range(4):
    add(sfx, shimmer(0.9, 0.24), payoff[0] + 0.3 + i * 0.6, pan=-0.3 + 0.2 * i)
add(sfx, babble(today[1] - payoff[0], 1.1), payoff[0] + 0.4, pan=0.2, gain=0.24)
add(sfx, crowd(today[1] - payoff[0] - 0.5), payoff[0] + 0.8, pan=-0.2, gain=0.12)
t = payoff[0] + 0.6
while t < payoff[1]:
    add(sfx, footstep(0.14), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
add(sfx, gong(73, 3.0, 0.2), at(payoff, 0.3), pan=0.0)  # the pillar shrine, the callback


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


order = [cave, mueang, tin, train, grow, mosque, skywalk, payoff]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# no fireworks (the engine finale is off): the lit web glows on in soft shimmers as the camera settles on the shrine
for i in range(5):
    add(sfx, shimmer(1.6, 0.5), DUR - 5.2 + i * 0.9 + rng.uniform(0, 0.15), pan=rng.uniform(-0.5, 0.5), gain=0.25)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_yala.wav", music, amb, sfx)
print("wrote public/soundtrack_yala.wav", {"hero": round(hero[0], 2), "payoff": round(payoff[0], 2)})
