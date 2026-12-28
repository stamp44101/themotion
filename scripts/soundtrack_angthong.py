"""Ang Thong soundtrack: a central-plains river palette (the ranat, the khlui, a pluck, a klong and ching; the drum
village's drums at the payoff) under a small sound for everything that appears or moves: the giant drum rolling in and its
two strikes (a sub boom, the hide's buzz, the rings sweeping the plain); oars on the Noi and the hammers of Wiset; the rope
teams' chant, the rollers' creak and the bank slumping at Pa Mok; the volunteers' swords and their march; the ox carts,
the ferry and the hammers at Bang Kaeo; the rice barges' oars and the porters' sacks; the town's pops and traffic; the
great image's concrete, the crane and the gilt shimmer; the festival's drummers and crowd; lanterns at the end. All code
(no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:angthong
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_angthong.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_angthong.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, wiset, pamok, palatchu, move, rice, grow, buddha, fair, today = (
    B("hero"), B("wiset"), B("pamok"), B("palatchu"), B("move"), B("rice"), B("grow"), B("buddha"), B("fair"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
t_of_year = lambda y: float(np.argmax(Y >= y)) / SR  # the first second the counter reaches a CE year
MUSIC_GAIN = 4.2  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [50, 53, 55, 57, 60, 62, 65, 67, 69]
Dm, F, C, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, wiset[0], Dm, 1.0),
    (wiset[0], pamok[0], F, 0.95),
    (pamok[0], palatchu[0], Dm, 1.0),
    (palatchu[0], move[0], Gm, 1.05),
    (move[0], rice[0], Bb, 0.95),
    (rice[0], grow[0], F, 1.0),
    (grow[0], buddha[0], C, 1.0),
    (buddha[0], fair[0], Dm, 1.0),
    (fair[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.04 * lvl)


def pluck_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 1.0, bright=0.7), "low", 2200), t, pan=rng.uniform(-0.35, 0.35), gain=amp)
        t += step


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


khlui_line(0.4, hero[1], 0.05)
pluck_line(wiset[0], wiset[1], 0.08, prob=0.6)
khlui_line(wiset[0] + 1.0, wiset[1], 0.045)
klong(pamok[0], pamok[1], 0.1, pat=(1.0, 0, 0, 0, 0.8, 0, 0, 0))  # the haul's heave, slow
khlui_line(pamok[0] + 0.5, pamok[1], 0.05)
klong(palatchu[0], palatchu[1], 0.12, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
khlui_line(palatchu[0] + 0.5, palatchu[1], 0.045)
pluck_line(move[0], move[1], 0.08, prob=0.6)
khlui_line(move[0] + 1.0, move[1], 0.04)
pluck_line(rice[0], rice[1], 0.09, prob=0.7)
klong(rice[0] + 1.0, rice[1], 0.06)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(buddha[0], buddha[1], 0.08, prob=0.55)
klong(buddha[0], buddha[1], 0.08, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
ranat_line(fair[0], DUR - 3.0, 0.1, prob=0.8)
khlui_line(fair[0] + 0.5, DUR - 3.0, 0.05)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind over the rice at the cover, the move and the grow shot; the rivers (the Noi at Wiset and Bang Chak, the
# Chao Phraya at Pa Mok, the landing and the rice); the town bed from the 1950s
wind_on = 1 - ramp_(wiset[0], wiset[0] + 2) + (ramp_(move[0], move[0] + 1.5) - ramp_(rice[0], rice[0] + 1.5)) * 0.7
wind_on = wind_on + (ramp_(grow[0], grow[0] + 1.5) - ramp_(buddha[0], buddha[0] + 1.5)) * 0.6
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(wiset[0], wiset[0] + 1.5) * (1 - ramp_(move[0], move[0] + 1.5)) + ramp_(rice[0], rice[0] + 1.0) * (1 - ramp_(grow[0], grow[0] + 1.5))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)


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


add(amb, frogs(wiset[1] - wiset[0] + 1.0), wiset[0], pan=-0.3, gain=0.7)
add(amb, frogs(DUR - today[0] - 2), today[0], pan=0.3, gain=0.9)


# ---------------------------------------------------------------- the small sounds
def big_drum(gain=1.0, f0=78.0):
    """a great temple drum: a sub boom that bends down, the hide's buzz, the shell's wooden ring"""
    n = int(2.4 * SR)
    t_ = np.arange(n) / SR
    f = f0 * (1 + 0.5 * np.exp(-t_ * 18))
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t_ * 1.6)
    body = np.sin(2 * np.pi * np.cumsum(f * 2.3) / SR) * np.exp(-t_ * 5) * 0.25
    hide = filt(noise(n), "band", (120, 700)) * np.exp(-t_ * 14) * 0.5
    slap = filt(noise(n), "band", (400, 1800)) * np.exp(-t_ * 60) * 0.35
    return (boom + body + hide + slap) * gain


def roll(dur, gain=1.0):
    """the drum rolling over the ground: a low, lumpy rumble with the shell knocking each turn"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    lump = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.6 * t_))
    return filt(pink(n), "low", 220) * lump * env_ar(n, 0.25, 0.3) * 0.5 * gain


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


def chant(gain=1.0):
    """a rope team's heave call: a short low voiced 'ho' (formant-filtered)"""
    n = int(0.45 * SR)
    t_ = np.arange(n) / SR
    f = rng.uniform(130, 160) * (1 - 0.15 * t_)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 14))
    v = filt(saw, "band", (300, 900)) + 0.3 * filt(saw, "band", (900, 1800))
    return v * env_ar(n, 0.04, 0.25) * 0.35 * gain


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


def moo(gain=1.0):
    n = int(0.9 * SR)
    t_ = np.arange(n) / SR
    f = 110 + 25 * np.sin(np.pi * t_ / 0.9)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 10))
    return filt(saw, "band", (150, 700)) * env_ar(n, 0.15, 0.3) * 0.25 * gain


# the cover: the drum rolls in over the plain, settles (a knock), two strikes (each a boom and a ring sweeping out), it sinks
add(sfx, roll(1.75, 1.0), 0.0, pan=-0.2)
add(sfx, knock(0.7), 1.55, pan=0.0)
for s in (1.7, 2.35):
    add(sfx, big_drum(1.0 if s < 2 else 1.15), s, pan=0.0)
    add(sfx, filt(whoosh(1.0, 0.5), "low", 900), s + 0.05, pan=0.0, gain=0.25)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 2.8, pan=0.0)  # it sinks
# wiset: oars on the Noi, the houses' hammers as the town rises, voices
t = wiset[0] + 0.6
while t < wiset[1] - 0.3:
    add(sfx, splash() * 0.12, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.5
t = wiset[0] + 1.2
while t < wiset[1] - 0.4:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.38)
add(sfx, babble(wiset[1] - wiset[0] - 1.0, 0.7), wiset[0] + 0.8, pan=0.1, gain=0.16)
# pa mok: the heave call on each pull, the rollers creak, the bank slumps into the river, the image settles
t = pamok[0] + 0.8
k = 0
while t < pamok[1] - 0.6:
    add(sfx, chant(0.9), t, pan=-0.25 if k % 2 else 0.25)
    add(sfx, creak(0.6) * 0.35, t + 0.3, pan=rng.uniform(-0.3, 0.3))
    t += BEAT * 2
    k += 1
n = int(1.4 * SR)
add(sfx, filt(pink(n), "low", 260) * env_ar(n, 0.1, 1.0) * 0.4, at(pamok, 0.25), pan=0.3)
add(sfx, splash() * 0.3, at(pamok, 0.3), pan=0.3)
add(sfx, thud(0.6, 70), pamok[1] - 0.5, pan=0.0)
add(sfx, filt(bell(440, 2.4, decay=1.8), "low", 2300), pamok[1] - 0.45, pan=0.0, gain=0.12)
# palat chu: swords in the drill, the leader's shout, then the column's feet and a war drum
t = palatchu[0] + 1.0
while t < 17.0:
    add(sfx, filt(clash(), "low", 2400), t, pan=rng.uniform(-0.4, 0.4), gain=0.35)
    t += rng.uniform(0.22, 0.4)
add(sfx, chant(1.2), 17.2, pan=0.0)
t = 17.4
while t < palatchu[1] - 0.2:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, babble(palatchu[1] - 17.4, 0.5), 17.4, pan=-0.2, gain=0.12)
# the move: ox carts (wheels creak, a moo), the ferry's oars, hammers at Bang Kaeo
t = move[0] + 1.4
while t < move[1] - 0.8:
    add(sfx, creak(0.5) * 0.28, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.18), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.4, 0.6)
add(sfx, moo(0.9), at(move, 0.3), pan=-0.3)
add(sfx, moo(0.7), at(move, 0.6), pan=0.3)
for j in range(4):
    add(sfx, splash() * 0.12, at(move, 0.55) + j * 0.45, pan=0.2)
t = at(move, 0.7)
while t < move[1] - 0.1:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
# rice: the barges' long oars, the sacks thrown down at the landing, voices
t = rice[0] + 0.6
while t < rice[1] - 0.3:
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, creak(0.5) * 0.22, t + 0.25, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.5, 0.75)
t = at(rice, 0.3)
while t < rice[1] - 0.3:
    add(sfx, thud(0.35, rng.uniform(110, 140)), t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.45, 0.7)
add(sfx, babble(rice[1] - at(rice, 0.3), 0.8), at(rice, 0.3), pan=0.2, gain=0.18)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the great image: concrete pours, the crane's clank, steel ticks, then the gilt goes on (a shimmer and a bell)
gilt = min(max(t_of_year(2004.6), buddha[0] + 1.5), buddha[1] - 1.0)
t = buddha[0] + 0.3
while t < gilt:
    add(sfx, thud(0.4, rng.uniform(60, 80)), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, tick(0.6), t + 0.15, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.3, 0.45)
n = int((gilt - buddha[0]) * SR)
add(sfx, filt(pink(n), "low", 220) * env_ar(n, 1.0, 0.6) * 0.3, buddha[0], pan=-0.1)
add(sfx, hum(gilt - buddha[0], 82, 1.0), buddha[0] + 0.2, pan=0.2)
n = int(1.6 * SR)
add(sfx, filt(pink(n), "band", (600, 2200)) * np.linspace(0, 1, n) ** 1.5 * 0.12, gilt - 0.4, pan=0.0)
add(sfx, filt(bell(523, 3.0, decay=1.5), "low", 2300), gilt + 0.6, pan=0.0, gain=0.2)
add(sfx, gong(66, 3.0, 0.25), gilt + 0.6, pan=0.0)
# the fair: the drummers' groove on the festival drum (callback: the hero's boom), small drums answering, the crowd
t = fair[0] + 1.8
k = 0
while t < 52.8:
    if k % 8 == 0:
        add(sfx, big_drum(0.55, 84), t, pan=0.0)
    elif k % 2 == 0:
        add(sfx, drum(rng.uniform(150, 180), 90, 0.25, 0.7), t, pan=rng.uniform(-0.5, 0.5), gain=0.35)
    else:
        add(sfx, drum(rng.uniform(220, 260), 140, 0.15, 0.6), t, pan=rng.uniform(-0.5, 0.5), gain=0.25)
    t += BEAT / 2
    k += 1
add(sfx, crowd(fair[1] - fair[0] - 1.0), fair[0] + 0.6, pan=0.1, gain=0.22)
add(sfx, babble(fair[1] - fair[0] - 1.0, 1.1), fair[0] + 0.6, pan=-0.2, gain=0.2)
# the landing: one last boom as the camera rises, lanterns lifting (soft plucks), fireworks
add(sfx, big_drum(0.8), today[0] + 0.1, pan=0.0)
t = today[0] + 0.4
while t < DUR - 3.5:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.35, 0.65)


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


order = [wiset, pamok, palatchu, move, rice, grow, buddha, fair, today]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.9
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_angthong.wav", music, amb, sfx)
print("wrote public/soundtrack_angthong.wav", {"hero": round(hero[0], 2), "fair": round(fair[0], 2), "gilt": round(gilt, 2)})
