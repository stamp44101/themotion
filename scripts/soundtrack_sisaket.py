"""Si Sa Ket soundtrack: an Isan palette (the khaen's chords, the phin's plucked line, the pong lang's wooden bars, klong
and ching) under a small sound for everything that appears or moves: glass bottles clinking into mortar and a mallet on the
cover's bottle temple, a temple bell as the glass glints; the Khmer masons' chisels and the elephants' sledges at
สระกำแพงใหญ่; the founding procession's drum, the elephants' tread and trumpet, ox-cart wheels and the pillar's thud; the
caravan to ห้วยสำราญ and the houses going up; the market voices of the four peoples and a Kui elephant; the first steam train's
chuff and whistle and the crowd; the grow shot's pops and traffic; bottles clinking at วัดล้านขวด; the Lamduan festival's
crowd and drums at dusk; fireworks at the end. Ambience is a sequence of places: the open forest, the dry plain at
สระกำแพง, the stream, the market town, the station, the town bed, the wat in the forest, the park at dusk. All code (no
generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/sisaket/timeline.ts out/timeline_sisaket.json
      python3 scripts/soundtrack_sisaket.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_sisaket.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_sisaket.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, prasat, found, move, market, rail, grow, bottles, lamduan, today = (
    B("hero"), B("prasat"), B("found"), B("move"), B("market"), B("rail"), B("grow"), B("bottles"), B("lamduan"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (A minor pentatonic, the lam's mode, 100 bpm)
BEAT = 60 / 100
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, Em = [45, 52, 57, 60, 64], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [52, 59, 64, 67]
sections = (
    (0.0, prasat[0], Am, 0.9),
    (prasat[0], found[0], Em, 0.9),
    (found[0], move[0], C, 1.0),
    (move[0], market[0], Am, 0.95),
    (market[0], rail[0], G, 1.0),
    (rail[0], grow[0], C, 1.0),
    (grow[0], bottles[0], Am, 1.0),
    (bottles[0], lamduan[0], Em, 1.0),
    (lamduan[0], DUR, [45, 52, 57, 60, 64, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, filt(khaen(notes, t1 - t0 + 0.6, bright=1700), "low", 2000), t0, gain=0.07 * lvl)
    add(music, pad(notes, t1 - t0 + 0.6, bright=1300), t0, gain=0.06 * lvl)


def ponglang_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i] - 12, 0.5), "low", 1800), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def phin_line(t0, t1, amp):
    t = t0
    i = 4
    while t < t1 - 0.3:
        d = BEAT * rng.choice([0.5, 0.5, 1])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pluck(PENTA[i], 1.2, 0.8), "low", 2200), t, pan=0.25, gain=amp)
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


phin_line(0.3, hero[1], 0.06)
phin_line(prasat[0], prasat[1], 0.05)
klong(found[0] + 0.1, found[1], 0.1)
phin_line(found[0], found[1], 0.05)
phin_line(move[0], move[1], 0.06)
ponglang_line(market[0], market[1], 0.1, prob=0.75)
klong(market[0] + 0.4, market[1], 0.06)
ponglang_line(rail[0], rail[1], 0.08, prob=0.6)
ponglang_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
phin_line(bottles[0], bottles[1], 0.06)
ponglang_line(bottles[0], bottles[1], 0.07, prob=0.5)
ponglang_line(lamduan[0], DUR - 3.0, 0.13, prob=0.85)
phin_line(lamduan[0], DUR - 3.0, 0.05)
klong(lamduan[0] + 0.2, DUR - 3.0, 0.11)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the forest wind under the cover and at สระกำแพง; the stream at the move; the market town; the station; the wat in the
# forest; the park at dusk (insects); the town bed from the 1950s
add(amb, filt(pink(N), "band", (80, 500)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * TT)) * on(0, move[0] + 0.3) * 0.12, 0, pan=0.1)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * TT) ** 2) * on(move[0], market[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (120, 900)) * on(market[0], grow[0] + 0.3) * 0.08, 0, pan=0.2)
add(amb, filt(pink(N), "band", (90, 600)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * TT)) * on(bottles[0], bottles[1] + 0.3) * 0.11, 0, pan=-0.2)
n_ins = int(N)
add(amb, filt(noise(n_ins), "band", (1800, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * TT) ** 2) * on(lamduan[0] + 1, DUR - 1.0) * 0.025, 0, pan=0.3)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.12, 0)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if Y[i] < 1950 else 0.35)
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



def bottle_clink(gain=1.0):
    """a glass bottle set into mortar: a glassy ring kept low, a soft knock"""
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    f = rng.uniform(900, 1250)
    ring = (np.sin(2 * np.pi * f * t) * 0.4 + np.sin(2 * np.pi * f * 1.52 * t) * 0.18) * np.exp(-t * 18)
    knock_ = filt(noise(n), "band", (250, 900)) * np.exp(-t * 60) * 0.4
    return filt(ring + knock_, "low", 2300) * 0.55 * gain


def cart(dur, gain=1.0):
    """wooden ox-cart wheels: a slow creaking roll"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (180, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.6 * t) ** 4) * env_ar(n, 0.3, 0.4) * 0.2 * gain


# the cover: bottles clinking into the walls, the mallet tapping them home, the roof tiers set (soft thuds), the chedi's rings,
# a temple bell as the glass glints
t = 0.05
while t < 1.9:
    add(sfx, bottle_clink(0.8), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, thud(0.18, 150), t + 0.09, pan=0.1)
    t += 0.22
for k in range(3):
    add(sfx, thud(0.4, 80), 0.55 + 0.45 * k, pan=-0.1)
for k in range(5):
    add(sfx, bottle_clink(0.5), 0.6 + 0.28 * k, pan=0.45)
add(sfx, filt(bell(392, 2.8, decay=1.4), "low", 2200), 1.85, pan=0.0, gain=0.2)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 3.3, pan=0.0, gain=0.4)  # the giant temple folds away
# สระกำแพงใหญ่: chisels, blocks set down, the elephants' tread and sledges
t = prasat[0] + 0.3
while t < prasat[1] - 0.2:
    add(sfx, chisel(0.55), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.25, 0.45)
for k in range(8):
    add(sfx, thud(0.35, rng.uniform(70, 100)), at(prasat, 0.1 + 0.1 * k), pan=rng.uniform(-0.3, 0.3))
add(sfx, grind(prasat[1] - prasat[0] - 1.0, 0.6), prasat[0] + 0.5, pan=0.3)
add(sfx, filt(trumpet_elephant(1.0), "low", 1400), at(prasat, 0.3), pan=0.3, gain=0.3)
# 2325: the procession's drum, the elephants' tread, carts, feet; the pillar thuds upright; voices
t = found[0] + 0.2
while t < at(found, 0.62):
    add(sfx, thud(0.4, 62), t, pan=-0.2)
    t += 0.62
t = found[0] + 0.2
while t < at(found, 0.62):
    add(sfx, footstep(0.28), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.2
add(sfx, cart(at(found, 0.6) - found[0], 0.8), found[0] + 0.6, pan=0.2)
add(sfx, filt(trumpet_elephant(1.2), "low", 1400), at(found, 0.15), pan=-0.3, gain=0.4)
add(sfx, drum(68, 48, 0.8, 0.6), at(found, 0.84), pan=0.0)
add(sfx, gong(82, 3.0, 0.22), at(found, 0.85), pan=0.0)
add(sfx, babble(1.6, 1.2), at(found, 0.7), pan=0.1, gain=0.25)
for k in range(6):
    add(sfx, thud(0.25, rng.uniform(110, 150)), at(found, 0.52 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
# the move to ห้วยสำราญ: the caravan's tread, carts, feet; the hall and the houses go up
t = move[0] + 0.3
while t < at(move, 0.85):
    add(sfx, thud(0.35, 64), t, pan=-0.1)
    add(sfx, footstep(0.25), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += 0.5
add(sfx, cart(at(move, 0.8) - move[0], 0.8), move[0] + 0.5, pan=0.3)
add(sfx, filt(trumpet_elephant(1.0), "low", 1400), at(move, 0.4), pan=0.2, gain=0.3)
for k in range(9):
    add(sfx, thud(0.28, rng.uniform(110, 150)), at(move, 0.52 + 0.045 * k), pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.4), at(move, 0.54 + 0.045 * k), pan=rng.uniform(-0.4, 0.4))
# the market: voices of four peoples, feet, the Kui elephant, the new hall's hammering
add(sfx, babble(market[1] - market[0] - 0.6, 1.1), market[0] + 0.3, pan=0.1, gain=0.3)
add(sfx, babble(market[1] - market[0] - 1.2, 0.8), market[0] + 0.8, pan=-0.3, gain=0.2)
t = market[0] + 0.3
while t < at(market, 0.6):
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.5, 0.5))
    t += 0.25
add(sfx, filt(trumpet_elephant(1.0), "low", 1400), at(market, 0.35), pan=-0.3, gain=0.3)
for k in range(6):
    add(sfx, thud(0.3, rng.uniform(100, 140)), at(market, 0.58 + 0.06 * k), pan=0.3)
# the first train: rails laid (clanks), the chuff coming in, the whistle, the brakes, the crowd
for k in range(5):
    add(sfx, filt(clink(), "low", 2000), at(rail, 0.02 + 0.04 * k), pan=rng.uniform(-0.4, 0.4), gain=0.4)
tr0 = rail[0] + 0.3
t = tr0
step = 0.22
while t < tr0 + 5.0:
    add(sfx, chuff(), t, pan=-0.4 + 0.6 * (t - tr0) / 5.0, gain=0.55 * min(1.0, (t - tr0) / 1.5 + 0.3))
    t += step
    if t > tr0 + 3.2:
        step = min(0.5, step * 1.12)
add(sfx, filt(steam_whistle(1.4), "low", 1300), tr0 + 1.2, pan=-0.2, gain=0.3)
add(sfx, filt(noise(int(1.2 * SR)), "band", (300, 1500)) * env_ar(int(1.2 * SR), 0.2, 0.8) * 0.15, tr0 + 4.2, pan=0.1)
add(sfx, crowd(2.6), at(rail, 0.6), pan=0.2, gain=0.25)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.2, grow[0], pan=-0.3)
# วัดล้านขวด: crates of bottles set down, bottles clinking in, feet, a bell as it glints
t = bottles[0] + 0.3
while t < bottles[1] - 0.4:
    add(sfx, bottle_clink(0.6), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.18, 0.35)
for k in range(5):
    add(sfx, thud(0.25, 120), at(bottles, 0.1 + 0.15 * k), pan=-0.3)
add(sfx, filt(bell(440, 3.0, decay=1.4), "low", 2200), at(bottles, 0.75), pan=0.0, gain=0.2)
# the Lamduan festival: crowd, the drums of the dance, cheers, feet
add(sfx, crowd(today[1] - lamduan[0]), lamduan[0] + 0.5, pan=-0.2, gain=0.2)
add(sfx, babble(today[1] - lamduan[0], 1.0), lamduan[0] + 0.4, pan=0.2, gain=0.22)
t = lamduan[0] + 1.0
while t < today[1]:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.5, 0.5))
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


order = [prasat, found, move, market, rail, grow, bottles, lamduan]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_sisaket.wav", music, amb, sfx)
print("wrote public/soundtrack_sisaket.wav", {"hero": round(hero[0], 2), "lamduan": round(lamduan[0], 2)})
