"""Sing Buri soundtrack: a central-plains palette (the khlui, a pi-reed line for the camp's beats, the ranat at the town's growth,
a klong and ching) under a small sound for everything that appears or moves. The cover: a bronze clang and a low gong as the
eleven raise their blades, a war drum under it, a rumble as they go into the ground. The kilns: fire breath, jar clinks, oars. The
camp: villagers' feet and voices, stakes driven, then three assaults (war drums, feet, a shout, the clash at the palisade, the
fall back). The cannon: the furnace's roar, the pour's hiss, a crack. The fall: the forts' hammers, the buffalo's hooves, the
eighth assault, the palisade's timbers going down, then quiet. The town: oars, the landing, hammers. The grow shot: a pop per
block, traffic. The fish: nets cast, splashes, the racks, voices. The monument: stone set, bronze rings as the figures rise, a
gong. The fair: the crowd, the market, a soft bell. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes
sharp highs). No fireworks: the finale is lanterns.

Run:  npm run audio:singburi
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_singburi.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_singburi.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, kilns, repel, cannon, fall, town, grow, fish, monument, fair, today = (
    B("hero"), B("kilns"), B("repel"), B("cannon"), B("fall"), B("town"), B("grow"), B("fish"), B("monument"), B("fair"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [50, 53, 55, 57, 60, 62, 65, 67, 69]
Dm, F, C, Am, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [45, 52, 57, 60], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, kilns[0], Dm, 1.0),
    (kilns[0], repel[0], F, 0.95),
    (repel[0], cannon[0], Dm, 1.05),
    (cannon[0], fall[0], Gm, 1.0),
    (fall[0], town[0], Dm, 1.05),
    (town[0], grow[0], F, 0.95),
    (grow[0], fish[0], C, 1.0),
    (fish[0], monument[0], Am, 0.95),
    (monument[0], fair[0], Bb, 1.05),
    (fair[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1500), "low", 2000), t0, gain=0.04 * lvl)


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


def reed_line(t0, t1, amp):
    """a pi-reed line: longer held notes, the war music of the camp"""
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2, 1]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i], d * 0.95), "low", 1900), t, pan=-0.2, gain=amp)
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


khlui_line(0.3, hero[1], 0.05)
klong(0.2, hero[1], 0.07, pat=(1.0, 0, 0, 0, 0.8, 0, 0, 0))
khlui_line(kilns[0], kilns[1], 0.06)
reed_line(repel[0] + 0.3, repel[1], 0.05)
klong(repel[0], repel[1], 0.12, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
khlui_line(cannon[0], cannon[1], 0.045)
klong(cannon[0] + 0.5, cannon[1], 0.06, pat=(1.0, 0, 0, 0.5, 0.8, 0, 0, 0))
reed_line(fall[0], at(fall, 0.85), 0.05)
klong(fall[0], at(fall, 0.85), 0.12, pat=(1.0, 0.5, 1.0, 0.5, 1.0, 0.7, 1.0, 0.7))
khlui_line(at(fall, 0.85), fall[1] + 0.3, 0.05)  # the lament after the fall
ranat_line(town[0], town[1], 0.08, prob=0.6)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
khlui_line(fish[0], fish[1], 0.055)
ranat_line(fish[0] + 0.6, fish[1], 0.06, prob=0.5)
khlui_line(monument[0], monument[1], 0.05)
klong(monument[0] + 1.0, monument[1], 0.07, pat=(1.0, 0, 0, 0, 0.7, 0, 0, 0))
ranat_line(fair[0], DUR - 3.0, 0.09, prob=0.7)
khlui_line(fair[0] + 0.5, DUR - 3.0, 0.05)
klong(fair[0] + 0.5, DUR - 3.0, 0.08)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.1)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover and over the camp; the Noi at the kilns; the Chao Phraya at the town; Mae La's water; the town bed
wind_on = (1 - ramp_(kilns[0], kilns[0] + 1.2)) + ramp_(repel[0], repel[0] + 1.2) * (1 - ramp_(town[0], town[0] + 1.5)) * 0.8
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = (ramp_(kilns[0], kilns[0] + 1.0) * (1 - ramp_(repel[0], repel[0] + 1.0))
            + ramp_(town[0], town[0] + 1.2) * (1 - ramp_(grow[0], grow[0] + 1.2))
            + ramp_(fish[0], fish[0] + 1.0) * (1 - ramp_(monument[0], monument[0] + 1.0)))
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


add(amb, frogs(fish[1] - fish[0] + 0.6), fish[0], pan=-0.3, gain=0.8)
add(amb, frogs(DUR - fair[0] - 4), fair[0] + 1.0, pan=0.3, gain=0.7)


# ---------------------------------------------------------------- the small sounds
def bronze(f=180.0, dur=2.2, gain=1.0):
    """a struck bronze ring: a low inharmonic bell, darkened"""
    return filt(bell(f, dur, ratios=(1, 2.32, 3.1, 4.2), decay=1.2), "low", 1600) * gain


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


def shout(dur=0.7):
    """many voices raised at once (a war cry), formant-filtered noise, kept low"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    v = filt(noise(n), "band", (300, 900)) + 0.5 * filt(noise(n), "band", (900, 1800))
    return v * np.minimum(1, t_ / 0.08) * np.exp(-np.maximum(0, t_ - 0.3) * 4) * 0.35


def tick(gain=1.0):
    n = int(0.05 * SR)
    return filt(noise(n), "band", (900, 2200)) * np.exp(-np.arange(n) / SR * 120) * 0.35 * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def knock(gain=1.0):
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t_ * 60) * 0.6 + np.sin(2 * np.pi * 140 * t_) * np.exp(-t_ * 35) * 0.4) * gain


def hoof(gain=1.0):
    """a buffalo's hoof at a run: heavier and lower than a horse's"""
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 80 * t_) * np.exp(-t_ * 32) * 0.7 + filt(noise(n), "band", (150, 900)) * np.exp(-t_ * 60) * 0.5) * gain


def fire(dur, gain=1.0):
    """a kiln or furnace breathing: low roar with a slow swell"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return filt(pink(n), "band", (60, 500)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t_)) * env_ar(n, 0.4, 0.6) * 0.35 * gain


def hiss(dur, gain=1.0):
    n = int(dur * SR)
    return filt(noise(n), "band", (700, 2200)) * env_ar(n, 0.05, 0.5) * 0.12 * gain


# the cover: a war drum, the bronze clang and low gong as the blades come up, the front man's step, the rumble as they go down
for j, tt in enumerate((0.1, 0.55, 1.0)):
    add(sfx, drum(80, 44, 0.6, 1.0), tt, pan=0.0, gain=0.35 + 0.1 * j)
add(sfx, bronze(150, 2.4), 0.25, pan=-0.15, gain=0.5)
add(sfx, bronze(200, 2.2), 0.6, pan=0.15, gain=0.4)
add(sfx, filt(whoosh(0.7, 0.5), "low", 1400), 0.5, pan=0.0, gain=0.35)
add(sfx, gong(70, 3.0, 0.32), 1.35, pan=0.0)
add(sfx, thud(0.7, 60), 1.2, pan=0.05)
add(sfx, shout(0.8), 1.4, pan=0.0, gain=0.35)
n = int(1.2 * SR)
add(sfx, filt(pink(n), "low", 260) * env_ar(n, 0.3, 0.7) * 0.35, 2.5, pan=0.0)  # they go into the ground
# the kilns: the fire breathes, jars clink as the potters stack them, oars as the jar boats go down the Noi
add(sfx, fire(kilns[1] - kilns[0], 0.9), kilns[0], pan=-0.2)
t = kilns[0] + 0.4
while t < kilns[1] - 0.2:
    add(sfx, filt(clink(), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.2))
    t += rng.uniform(0.3, 0.6)
t = at(kilns, 0.2)
while t < kilns[1]:
    add(sfx, splash() * 0.12, t, pan=rng.uniform(0.0, 0.5))
    t += 0.5
# repel: the villagers come in (feet, voices), the stakes go in (thuds), then three assaults: drums and feet up to the palisade,
# a shout and the clash, then the fall back
t = repel[0] + 0.1
while t < at(repel, 0.3):
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.5:
        add(sfx, thud(0.35, rng.uniform(85, 110)), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += 0.2
add(sfx, babble(at(repel, 0.3) - repel[0], 0.9), repel[0], pan=0.1, gain=0.2)
for w in range(3):
    w0 = at(repel, 0.18 + w * 0.8 / 3)
    hit = w0 + 0.55 * (repel[1] - repel[0]) * 0.8 / 3
    t = w0
    while t < hit:
        add(sfx, footstep(0.35), t, pan=rng.choice([-0.4, 0.4]))
        t += 0.24
    add(sfx, shout(0.8), hit - 0.25, pan=-0.1, gain=0.45)
    add(sfx, filt(clash(), "low", 2400), hit, pan=0.0, gain=0.7)
    add(sfx, filt(clash(), "low", 2400), hit + 0.3, pan=0.15, gain=0.5)
    add(sfx, thud(0.5, 70), hit + 0.05, pan=0.0)
    add(sfx, shout(0.6), hit + 0.6, pan=0.2, gain=0.3)  # the defenders' cheer as the column turns
# the cannon: the furnace roars, the pour hisses into the mould, the barrel comes out and splits
add(sfx, fire(at(cannon, 0.55) - cannon[0], 1.3), cannon[0], pan=-0.15)
add(sfx, hiss(at(cannon, 0.5) - at(cannon, 0.08), 1.0), at(cannon, 0.08), pan=0.1)
t = at(cannon, 0.1)
while t < at(cannon, 0.6):
    add(sfx, knock(0.35), t, pan=rng.uniform(-0.4, 0.4))  # tamping the mould, working the bellows
    t += rng.uniform(0.35, 0.55)
crack = at(cannon, 0.76)
add(sfx, bronze(230, 1.0), crack, pan=0.0, gain=0.55)
add(sfx, thud(0.8, 55), crack, pan=0.0)
n = int(0.6 * SR)
add(sfx, filt(noise(n), "band", (200, 1600)) * np.exp(-np.arange(n) / SR * 9) * 0.3, crack + 0.02, pan=0.0)
add(sfx, babble(0.9, 0.7), crack + 0.4, pan=0.1, gain=0.15)  # the casters' dismay
# the fall: hammers as Suki's forts go up round the camp, the buffalo's charge, the eighth column, the palisade going down
t = fall[0] + 0.2
while t < at(fall, 0.55):
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.6, 0.6))
    t += rng.uniform(0.18, 0.3)
t = at(fall, 0.06)
while t < at(fall, 0.42):
    add(sfx, hoof(0.8), t, pan=-0.2)
    add(sfx, hoof(0.6), t + 0.09, pan=-0.15)
    t += 0.3
add(sfx, shout(0.9), at(fall, 0.07), pan=-0.2, gain=0.4)
t = at(fall, 0.42)
while t < at(fall, 0.82):
    add(sfx, footstep(0.4), t, pan=rng.choice([-0.3, 0.3]))
    t += 0.2
add(sfx, shout(1.0), at(fall, 0.6), pan=0.0, gain=0.45)
for j in range(6):
    add(sfx, thud(0.55, 60 + j * 4), at(fall, 0.66) + j * 0.15, pan=-0.3 + j * 0.12)  # the timbers go down
add(sfx, filt(clash(), "low", 2400), at(fall, 0.7), pan=0.0, gain=0.6)
add(sfx, gong(62, 3.4, 0.3), at(fall, 0.84), pan=0.0)  # then quiet
# the town: oars down the Chao Phraya, the boats ground at the landing, hammers as the hall and the first houses go up
t = town[0] + 0.3
while t < at(town, 0.7):
    add(sfx, splash() * 0.13, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
for j in range(4):
    add(sfx, thud(0.35, 80), at(town, 0.65) + j * 0.13, pan=-0.2 + j * 0.12)
t = at(town, 0.45)
while t < town[1] - 0.2:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.35)
add(sfx, babble(town[1] - at(town, 0.5), 0.9), at(town, 0.5), pan=0.1, gain=0.2)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the fish: a net cast (a whoosh and a spread of drops), splashes, the racks set out, the carriers' voices
t = fish[0] + 0.4
k = 0
while t < fish[1] - 0.3:
    add(sfx, filt(whoosh(0.4, 0.4), "low", 1400), t, pan=rng.uniform(-0.4, 0.4), gain=0.22)
    for j in range(4):
        add(sfx, splash() * 0.08, t + 0.35 + j * 0.05, pan=rng.uniform(-0.4, 0.4))
    if k % 2:
        add(sfx, knock(0.3), t + 0.2, pan=0.4)
    t += rng.uniform(0.7, 1.0)
    k += 1
add(sfx, babble(fish[1] - fish[0] - 0.6, 0.8), fish[0] + 0.3, pan=0.3, gain=0.17)
# the monument: stone set on the base (thuds), the figures rise (a bronze ring each), a gong as it stands complete
for j in range(3):
    add(sfx, thud(0.6, 70 - j * 5), at(monument, 0.02 + j * 0.06), pan=-0.1 + j * 0.1)
for j in range(11):
    add(sfx, bronze(rng.choice([150, 180, 200, 225, 250]), 1.6), at(monument, 0.1 + j * 0.045), pan=rng.uniform(-0.4, 0.4), gain=0.22)
add(sfx, gong(66, 3.6, 0.32), at(monument, 0.62), pan=0.0)
add(sfx, crowd(monument[1] - at(monument, 0.65)), at(monument, 0.65), pan=0.0, gain=0.2)  # the opening
# the fair: the crowd, the market's voices, feet, a temple bell; the lanterns at the end (a soft pluck for each)
add(sfx, babble(today[1] - fair[0], 1.1), fair[0], pan=0.2, gain=0.24)
add(sfx, crowd(today[1] - fair[0]), fair[0] + 0.3, pan=-0.2, gain=0.13)
t = fair[0] + 0.6
while t < fair[1]:
    add(sfx, footstep(0.15), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(fair, 0.3), pan=0.0, gain=0.18)
t = today[0] - 0.4
while t < DUR - 4.2:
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


order = [kilns, repel, cannon, fall, town, grow, fish, monument, fair]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the landing: the bronze heroes at dusk; low gongs and a last bronze ring under the end card
for i in range(4):
    add(music, gong(rng.choice([98, 110, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
add(sfx, bronze(150, 3.0), DUR - 3.6, pan=0.0, gain=0.3)
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_singburi.wav", music, amb, sfx)
print("wrote public/soundtrack_singburi.wav", {"hero": round(hero[0], 2), "fair": round(fair[0], 2)})
