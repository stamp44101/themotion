"""Uthai Thani soundtrack: a central-plains river palette (a sueng-like pluck, the khlui, a klong and ching, the ranat at the
town's growth and the royal visit) under a small sound for everything that appears or moves: the giant tiger's padding feet
and its roar; the stockade posts and hammers at the old town; the family's oars, the boat grounding and the house going up;
the rice boats, the walkers and the market's voices; the royal barges' oars, the drum, the cheer; the town's pops and
traffic; the pavilion's hammers, the curtain, the bell; the forest at the salt lick (the tigress, the elephants, the gaur,
birds); dusk on the river (the longtails' putter, the raft houses' creak, water, a soft pluck as each lamp comes on). All code
(no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/uthaithani/timeline.ts out/timeline_uthaithani.json
      python3 scripts/soundtrack_uthaithani.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_uthaithani.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_uthaithani.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, oldtown, thongdi, market, visit, grow, statue, heritage, rafts, today = (
    B("hero"), B("oldtown"), B("thongdi"), B("market"), B("visit"), B("grow"), B("statue"), B("heritage"), B("rafts"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.6  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [57, 60, 62, 65, 67, 69, 72, 74, 77]
Dm, F, C, Gm, Bb, Am = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62], [45, 52, 57, 60]
sections = (
    (0.0, oldtown[0], Dm, 1.0),
    (oldtown[0], thongdi[0], F, 1.0),
    (thongdi[0], market[0], Am, 0.95),
    (market[0], visit[0], C, 1.0),
    (visit[0], grow[0], F, 1.05),
    (grow[0], statue[0], C, 1.0),
    (statue[0], heritage[0], Bb, 1.0),
    (heritage[0], rafts[0], Dm, 1.0),
    (rafts[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.045 * lvl)


def sueng_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    """a plucked lute line (sueng-like): pentatonic steps"""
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


khlui_line(0.3, hero[1], 0.06)
klong(oldtown[0], oldtown[1], 0.09, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.4))
khlui_line(oldtown[0] + 0.5, oldtown[1], 0.05)
sueng_line(thongdi[0], thongdi[1], 0.08, prob=0.6)
khlui_line(thongdi[0] + 1.0, thongdi[1], 0.045)
sueng_line(market[0], market[1], 0.09, prob=0.75)
klong(market[0] + 0.8, market[1], 0.07)
ranat_line(visit[0], visit[1], 0.11, prob=0.8)
klong(visit[0], visit[1], 0.1, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
ranat_line(grow[0], grow[1], 0.1, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
sueng_line(statue[0], statue[1], 0.08, prob=0.55)
khlui_line(statue[0] + 0.6, statue[1], 0.05)
khlui_line(heritage[0], heritage[1], 0.06)
sueng_line(heritage[0] + 1.0, heritage[1], 0.05, prob=0.45)
sueng_line(rafts[0], DUR - 3.0, 0.1, prob=0.7)
khlui_line(rafts[0] + 0.5, DUR - 3.0, 0.055)
klong(rafts[0] + 2.0, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.5)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the fields' wind at the cover and the old town; the Sakae Krang from the family's boat to the visit and again at dusk;
# the forest at the salt lick; the town bed as it grows
wind_on = 1 - ramp_(thongdi[0], thongdi[0] + 2) + ramp_(heritage[0] - 0.5, heritage[0] + 1.0) * (1 - ramp_(rafts[0], rafts[0] + 1.5)) * 0.7
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(thongdi[0], thongdi[0] + 1.5) * (1 - ramp_(grow[0], grow[0] + 1.5)) + ramp_(rafts[0], rafts[0] + 1.5) * 0.9
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * (1 - ramp_(heritage[0], heritage[0] + 1)) * 0.12, 0)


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


def insects(dur, gain=1.0):
    """the forest's cicada bed: a soft band of buzzing, kept under 2.4 kHz"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    v = filt(noise(n), "band", (1500, 2300)) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t_))
    return v * env_ar(n, 0.8, 0.8) * 0.12 * gain


add(amb, frogs(thongdi[1] - thongdi[0] + 1.0), thongdi[0], pan=-0.3, gain=0.7)
add(amb, insects(heritage[1] - heritage[0] + 1.0), heritage[0] - 0.4, pan=0.2, gain=0.9)
add(amb, frogs(DUR - rafts[0] - 4), rafts[0], pan=0.3, gain=0.9)


# ---------------------------------------------------------------- the small sounds
def pad_step(gain=1.0):
    """a big soft paw on the ground: a low thump, no click"""
    n = int(0.2 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 62 * t_) * np.exp(-t_ * 22) * 0.7 + filt(noise(n), "band", (120, 600)) * np.exp(-t_ * 40) * 0.3) * gain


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


def knock(gain=1.0):
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t_ * 60) * 0.6 + np.sin(2 * np.pi * 140 * t_) * np.exp(-t_ * 35) * 0.4) * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def oar(gain=1.0):
    """a paddle dipping: a short low splash"""
    return filt(splash(), "low", 1400) * 0.16 * gain


def putter(dur, gain=1.0):
    """a longtail's engine passing: a low pulsed drone that swells and fades"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    pulse = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 18 * t_))
    v = filt(noise(n), "band", (70, 320)) * filt(pulse, "low", 120) + 0.3 * np.sin(2 * np.pi * 54 * t_)
    return v * np.sin(np.pi * np.clip(t_ / dur, 0, 1)) ** 1.5 * 0.2 * gain


def moo(dur=1.0):
    """a gaur's low call"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 105 - 20 * t_ / dur
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = sum(np.sin(k * ph) / k for k in range(1, 8))
    return filt(v, "low", 700) * env_ar(n, 0.15, 0.4) * 0.25


# the cover: the tiger pads in (slow heavy steps), plants, roars; a gong; it sinks
t = 0.1
while t < 2.0:
    add(sfx, pad_step(0.9), t, pan=-0.3 + 0.3 * t / 2.0)
    t += 0.42
add(sfx, filt(whoosh(0.7, 0.45), "low", 1200), 1.75, pan=0.0, gain=0.4)
add(sfx, filt(roar(1.6, 88.0), "low", 1800), 2.0, pan=0.0, gain=0.95)
add(sfx, gong(78, 2.6, 0.22), 2.2, pan=0.0)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 2.8, pan=0.0)  # it sinks
# the old town: posts carried and set (thuds), hammers, voices
t = oldtown[0] + 0.5
while t < at(oldtown, 0.6):
    add(sfx, thud(0.35, rng.uniform(80, 110)), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.22, 0.36)
t = at(oldtown, 0.35)
while t < oldtown[1] - 0.2:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.34)
add(sfx, babble(oldtown[1] - oldtown[0] - 0.6, 0.7), oldtown[0] + 0.3, pan=0.1, gain=0.16)
# บ้านสะแกกรัง: the family's oars, the boat grounding, steps, the house going up
t = thongdi[0] + 0.2
while t < at(thongdi, 0.55):
    add(sfx, oar(1.0), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.45
add(sfx, thud(0.4, 70), at(thongdi, 0.56), pan=0.0)
# the three village houses rising west of the family's house on the roll to the market (VILLAGE_T0 in actors.ts)
for i in range(3):
    t = thongdi[1] + 0.1 + i * 0.35
    add(sfx, thud(0.3, 85 + i * 8), t + 0.15, pan=-0.35)
    for j in range(3):
        add(sfx, knock(0.3), t + 0.4 + j * 0.22, pan=-0.35 + j * 0.05)
add(sfx, filt(creak(0.6), "low", 1800) * 0.3, at(thongdi, 0.57), pan=0.1)
t = at(thongdi, 0.6)
while t < at(thongdi, 0.72):
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.2
t = at(thongdi, 0.62)
while t < thongdi[1] - 0.15:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.32)
# the market of 2376: rice boats' oars and bumps at the bank, walkers, stalls set up, the market's voices
t = market[0] + 0.2
while t < at(market, 0.6):
    add(sfx, oar(0.9), t, pan=rng.uniform(-0.5, 0.5))
    t += 0.3
for j in range(7):
    add(sfx, thud(0.3, 95), at(market, 0.3 + j * 0.06), pan=-0.3 + j * 0.1)
t = market[0] + 0.5
while t < market[1] - 0.3:
    add(sfx, footstep(0.18), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT / 2
for j in range(7):
    add(sfx, knock(0.35), at(market, 0.18 + j * 0.06), pan=rng.uniform(-0.4, 0.4))
add(sfx, babble(market[1] - market[0] - 0.4, 1.0), market[0] + 0.3, pan=0.2, gain=0.24)
# the royal visit: the barges' oars in time, a drum on the lead barge, the crowd's cheer, a gong as it lands
t = visit[0] + 0.3
k = 0
while t < at(visit, 0.8):
    add(sfx, oar(1.2), t, pan=-0.2 + 0.4 * (t - visit[0]) / (visit[1] - visit[0]))
    if k % 2 == 0:
        add(sfx, drum(110, 60, 0.25, 0.6), t, pan=0.0, gain=0.25)
    t += BEAT
    k += 1
add(sfx, crowd(visit[1] - visit[0] - 0.8), visit[0] + 0.5, pan=0.2, gain=0.3)
add(sfx, gong(74, 3.0, 0.3), at(visit, 0.8), pan=0.0)
add(sfx, filt(bell(440, 2.5, decay=1.6), "low", 2300), at(visit, 0.55), pan=-0.3, gain=0.14)  # the mondop
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# the statue: the pavilion's hammers as it rises, the curtain lifts (a soft whoosh), a temple bell, feet on the stair
t = statue[0] + 0.2
while t < at(statue, 0.45):
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.3)
add(sfx, filt(whoosh(1.0, 0.6), "low", 1300), at(statue, 0.5), pan=0.0, gain=0.35)
add(sfx, filt(bell(392, 3.2, decay=1.5), "low", 2300), at(statue, 0.58), pan=0.0, gain=0.2)
add(sfx, gong(70, 3.0, 0.22), at(statue, 0.6), pan=0.0)
t = at(statue, 0.3)
while t < statue[1] - 0.2:
    add(sfx, footstep(0.15), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT / 2
# the salt lick: the tigress's low growl (the cover's callback), the elephants' rumble and trumpet, the gaur
add(sfx, filt(roar(1.0, 120.0), "low", 1500), at(heritage, 0.3), pan=-0.2, gain=0.45)
add(sfx, filt(rumble(1.3), "low", 400), at(heritage, 0.45), pan=0.3, gain=0.5)
add(sfx, filt(trumpet(0.8), "low", 2300), at(heritage, 0.65), pan=0.35, gain=0.35)
add(sfx, moo(1.0), at(heritage, 0.55), pan=0.4, gain=0.8)
t = heritage[0] + 0.6
while t < heritage[1] - 0.3:
    add(sfx, pad_step(0.25), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.4, 0.7)
# dusk on the river: longtails pass, the raft houses creak, water, a soft pluck as each lamp comes on
for j in range(4):
    add(sfx, putter(3.2), rafts[0] + 0.4 + j * 2.2, pan=-0.5 + j * 0.33, gain=0.9)
t = rafts[0] + 0.3
while t < today[1]:
    if rng.random() < 0.5:
        add(sfx, filt(creak(0.5), "low", 1800) * 0.22, t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.5:
        add(sfx, splash() * 0.05, t + 0.1, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.5, 0.9)
t = rafts[0] + 2.4
while t < today[1]:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.5, 0.9)
add(sfx, babble(today[1] - rafts[0], 0.7), rafts[0] + 0.5, pan=0.2, gain=0.12)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(rafts, 0.4), pan=-0.2, gain=0.16)  # Wat Sangkat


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


order = [oldtown, thongdi, market, visit, grow, statue, heritage, rafts]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_uthaithani.wav", music, amb, sfx)
print("wrote public/soundtrack_uthaithani.wav", {"hero": round(hero[0], 2), "rafts": round(rafts[0], 2)})
