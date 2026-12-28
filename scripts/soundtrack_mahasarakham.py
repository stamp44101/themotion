"""Maha Sarakham soundtrack: an Isan palette (the khaen's drone and chords, a phin-like pluck, the pong lang's wooden bars at
the town's growth, a klong and ching) under a small sound for everything that appears or moves: the giant reliquary rising
out of the earth (a rumble, a deep bell as it glows) and sinking back; the monks' chant and steps round the brick stupa and
the casket set down; carts, oxen and families from Roi Et, the pillar raised and the first houses knocked together; the
town's houses and the sim's bell; the teachers' college bell and the trainees' feet; the campuses' pops and the traffic; the
hoes at Na Dun and the casket coming up (a shimmer, a gasp); the Phra That's scaffold and its gong; the university's cheer
and the flags; the candle procession (the chant, feet, a soft pluck per candle) and lanterns at the end. All code (no
generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/mahasarakham/timeline.ts out/timeline_mahasarakham.json
      python3 scripts/soundtrack_mahasarakham.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_mahasarakham.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import rumble  # noqa: E402

tl = Timeline("out/timeline_mahasarakham.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, relic, found, name, teach, grow, nadun, that, univ, wian, today = (
    B("hero"), B("relic"), B("found"), B("name"), B("teach"), B("grow"), B("nadun"), B("that"), B("univ"), B("wian"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (lai yai feel: A minor pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, F = [45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [53, 60, 65, 69]
sections = (
    (0.0, relic[0], Am, 1.0),
    (relic[0], found[0], Dm, 0.95),
    (found[0], name[0], Am, 1.0),
    (name[0], teach[0], C, 1.0),
    (teach[0], grow[0], G, 0.95),
    (grow[0], nadun[0], C, 1.05),
    (nadun[0], that[0], Dm, 0.95),
    (that[0], univ[0], F, 1.0),
    (univ[0], wian[0], C, 1.05),
    (wian[0], DUR, [45, 52, 57, 60, 64], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.1 * lvl)
    # the khaen carries the clip: its drone and chord under every section
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1700), "low", 2100), t0, gain=0.07 * lvl)


def phin_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    """a plucked lute line (phin-like): pentatonic steps"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 1.0, bright=0.7), "low", 2200), t, pan=rng.uniform(-0.35, 0.35), gain=amp)
        t += step


def ponglang_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the pong lang: wooden bars (ranat voice), quick runs"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.45), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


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


phin_line(relic[0] + 0.4, relic[1], 0.06, prob=0.5)
phin_line(found[0], found[1], 0.08, prob=0.65)
klong(found[0] + 0.5, found[1], 0.08, pat=(1.0, 0, 0.6, 0, 0.9, 0, 0.6, 0.4))
phin_line(name[0], name[1], 0.09, prob=0.7)
klong(name[0], name[1], 0.07)
ponglang_line(teach[0], teach[1], 0.08, prob=0.6)
klong(teach[0] + 0.5, teach[1], 0.07)
ponglang_line(grow[0], grow[1], 0.11, prob=0.8)
klong(grow[0], grow[1], 0.09, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
phin_line(nadun[0], nadun[1], 0.06, prob=0.45)
ponglang_line(that[0], that[1], 0.09, prob=0.65)
klong(that[0] + 0.5, that[1], 0.07, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
ponglang_line(univ[0], univ[1], 0.11, prob=0.85)
klong(univ[0], univ[1], 0.1, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
phin_line(wian[0], DUR - 3.0, 0.09, prob=0.6)
klong(wian[0] + 1.5, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1960 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plateau's wind at the cover, Champa Si and Na Dun; the paddies' frogs; the town bed as it grows
wind_on = (1 - ramp_(found[0], found[0] + 2)) + ramp_(nadun[0], nadun[0] + 1.5) * (1 - ramp_(univ[0], univ[0] + 1.0)) * 0.7
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1955) / 60, 0, 1) * 0.15, 0)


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


add(amb, frogs(name[1] - name[0] + 1.0), name[0], pan=-0.3, gain=0.7)
add(amb, frogs(nadun[1] - nadun[0] + 0.5), nadun[0], pan=0.3, gain=0.8)
add(amb, frogs(DUR - wian[0] - 4), wian[0], pan=0.3, gain=0.8)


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


def chant(dur, f=110, gain=1.0):
    """monks' chant: a low voiced drone with slow syllables (formant-filtered), soft"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    ph = 2 * np.pi * f * t_ * (1 + 0.004 * np.sin(2 * np.pi * 0.3 * t_))
    saw = sum(np.sin(k * ph) / k for k in range(1, 14))
    syl = 0.55 + 0.45 * np.abs(np.sin(np.pi * t_ * 1.6))
    v = filt(saw, "band", (180, 900)) * syl + 0.3 * filt(saw, "band", (900, 1600)) * syl
    return v * env_ar(n, 0.6, 0.9) * 0.08 * gain


def tick(gain=1.0):
    n = int(0.05 * SR)
    return filt(noise(n), "band", (900, 2200)) * np.exp(-np.arange(n) / SR * 120) * 0.35 * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def knock(gain=1.0):
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t_ * 60) * 0.6 + np.sin(2 * np.pi * 140 * t_) * np.exp(-t_ * 35) * 0.4) * gain


def moo(dur=0.9):
    """an ox's low call"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 120 + 25 * np.sin(np.pi * t_ / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 10))
    return filt(saw, "band", (150, 700)) * env_ar(n, 0.12, 0.35) * 0.25


def school_bell(gain=1.0):
    return filt(bell(523, 1.6, decay=1.2), "low", 2300) * gain


# the cover: the earth rumbles as the reliquary rises, a deep bell as the relic glows inside it, it sinks with a rumble
n = int(1.6 * SR)
add(sfx, filt(pink(n), "low", 260) * env_ar(n, 0.2, 0.9) * 0.4, 0.0, pan=0.0)
add(sfx, filt(rumble(1.4), "low", 400), 0.1, pan=0.0, gain=0.5)
add(sfx, gong(62, 3.4, 0.3), 1.05, pan=0.0)
add(sfx, filt(bell(196, 3.0, decay=1.8), "low", 1800), 1.1, pan=0.0, gain=0.25)
add(sfx, filt(whoosh(1.0, 0.6), "low", 1200), 2.6, pan=0.0, gain=0.35)
n = int(1.2 * SR)
add(sfx, filt(pink(n), "low", 300) * env_ar(n, 0.2, 0.7) * 0.35, 2.7, pan=0.0)  # it sinks
add(sfx, filt(rumble(1.0), "low", 400), 2.8, pan=0.0, gain=0.4)
# relic: the monks' chant and steps round the stupa; a small bell as the casket is set down
add(sfx, chant(relic[1] - relic[0] - 0.4, 110), relic[0] + 0.3, pan=-0.1, gain=1.0)
add(sfx, chant(relic[1] - relic[0] - 0.8, 165), relic[0] + 0.6, pan=0.15, gain=0.5)
t = relic[0] + 0.4
while t < at(relic, 0.8):
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT
add(sfx, filt(bell(392, 2.4, decay=1.4), "low", 2300), at(relic, 0.8), pan=0.0, gain=0.25)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1200), relic[1] - 0.8, pan=0.0, gain=0.2)  # centuries pass, it falls to a mound
# found: carts creak in, oxen call, families' feet and voices; the pillar raised (a thud and a gong), the first houses knocked
t = found[0] + 0.3
while t < at(found, 0.75):
    add(sfx, creak(0.5) * 0.25, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.22), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.35, 0.55)
add(sfx, moo(0.9), at(found, 0.2), pan=0.3, gain=0.8)
add(sfx, moo(0.8), at(found, 0.5), pan=-0.2, gain=0.6)
add(sfx, babble(found[1] - found[0] - 0.6, 0.8), found[0] + 0.3, pan=0.1, gain=0.2)
add(sfx, thud(0.6, 70), at(found, 0.5), pan=0.0)
add(sfx, gong(74, 2.6, 0.25), at(found, 0.55), pan=0.0)
t = at(found, 0.6)
while t < found[1] - 0.1:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
# name: a knock and a pop for each house; the sim's bell
t = name[0] + 0.2
while t < name[1] - 0.2:
    add(sfx, blip(gain=0.4), t, pan=rng.uniform(-0.6, 0.6))
    if rng.random() < 0.5:
        add(sfx, knock(0.3), t + 0.06, pan=rng.uniform(-0.5, 0.5))
    t += rng.exponential(0.22)
add(sfx, filt(bell(330, 3.0, decay=1.6), "low", 2300), name[0] + 0.8, pan=0.2, gain=0.25)
add(sfx, babble(name[1] - name[0] - 0.4, 0.7), name[0] + 0.2, pan=-0.2, gain=0.14)
# teach: the college bell, the trainees' feet and voices, the blocks go up
add(sfx, school_bell(0.35), teach[0] + 0.2, pan=0.0)
add(sfx, school_bell(0.25), teach[0] + 0.9, pan=0.1)
t = teach[0] + 0.4
while t < at(teach, 0.9):
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT / 2
add(sfx, babble(teach[1] - teach[0] - 0.6, 1.0), teach[0] + 0.4, pan=0.1, gain=0.22)
for j in range(4):
    add(sfx, blip(gain=0.6), at(teach, 0.15 + j * 0.12), pan=-0.3 + j * 0.2)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# nadun: the hoes in the field, the casket comes up (a rising shimmer, a bell), the villagers' gasp
t = at(nadun, 0.18)
while t < at(nadun, 0.5):
    add(sfx, thud(0.35, rng.uniform(80, 110)), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.3), t + 0.05, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.22, 0.34)
n = int(1.4 * SR)
add(sfx, filt(pink(n), "band", (400, 1800)) * np.linspace(0, 1, n) ** 1.5 * 0.18, at(nadun, 0.35), pan=0.0)
add(sfx, filt(bell(440, 3.0, decay=1.6), "low", 2300), at(nadun, 0.58), pan=0.0, gain=0.3)
add(sfx, gong(70, 3.0, 0.25), at(nadun, 0.58), pan=0.0)
add(sfx, babble(1.6, 1.4), at(nadun, 0.6), pan=0.1, gain=0.25)
# that: scaffold ticks and knocks as the Phra That rises, a rising whoosh, a gong when the spire is set
t = that[0] + 0.2
while t < at(that, 0.85):
    add(sfx, tick(0.6), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.4:
        add(sfx, knock(0.4), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.32)
add(sfx, filt(whoosh(1.2, 0.7), "low", 1400), at(that, 0.6), pan=0.0, gain=0.3)
add(sfx, gong(66, 3.6, 0.32), at(that, 0.9), pan=0.0)
# univ: students' feet onto the lawn, the flags' ropes, a cheer
t = univ[0] + 0.2
while t < at(univ, 0.6):
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT / 3
for j in range(6):
    add(sfx, tick(0.5), at(univ, 0.4) + j * 0.15, pan=-0.2 + j * 0.08)
add(sfx, crowd(univ[1] - at(univ, 0.55)), at(univ, 0.55), pan=0.0, gain=0.3)
add(sfx, babble(univ[1] - univ[0] - 0.4, 1.2), univ[0] + 0.2, pan=0.2, gain=0.2)
# wian: the chant, feet round the Phra That, a soft pluck per candle lit, a temple bell
add(sfx, chant(today[1] - wian[0], 110), wian[0], pan=-0.1, gain=0.9)
add(sfx, chant(today[1] - wian[0] - 0.5, 147), wian[0] + 0.4, pan=0.15, gain=0.45)
t = wian[0] + 0.3
while t < today[1]:
    add(sfx, footstep(0.13), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
t = wian[0] + 0.5
while t < at(wian, 0.6):
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.25, 0.5)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(wian, 0.5), pan=0.0, gain=0.2)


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


order = [relic, found, name, teach, grow, nadun, that, univ, wian]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the end: lanterns go up over the town (soft whooshes), the gong and the khaen's last chord
for i in range(6):
    add(sfx, filt(whoosh(0.9, 0.4), "low", 1200), DUR - 4.6 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.18)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.4
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_mahasarakham.wav", music, amb, sfx)
print("wrote public/soundtrack_mahasarakham.wav", {"hero": round(hero[0], 2), "wian": round(wian[0], 2)})
