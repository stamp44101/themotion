"""Chai Nat soundtrack: a central-plains river palette (the khlui and a ranat over a pad, a klong and ching, a sueng-like pluck
at the fork) under a small sound for everything that appears or moves: the giant stork's wingbeats, its bill clatter and its
landing; bricks and feet at Wat Thammamun; the war elephants' trumpets and feet, the armies and the clash; the floating image's
water, the oars and a temple bell when it comes ashore; the prince's steam launch (chuffs and its whistle) and the villagers;
the town's pops and traffic; the dam's concrete, crane and steel; the gates' roar, a gong and the cheer at the opening; the
aviary's birds and the visitors' feet, the stork's wings again at the callback; the gates' water, a tug and the lanterns at the
end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/chainat/timeline.ts out/timeline_chainat.json
      python3 scripts/soundtrack_chainat.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_chainat.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_chainat.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, thammamun, war, thammachak, suk, grow, dam, damopen, birdpark, today = (
    B("hero"), B("thammamun"), B("war"), B("thammachak"), B("suk"), B("grow"), B("dam"), B("damopen"), B("birdpark"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [57, 60, 62, 65, 67, 69, 72, 74, 77]
Dm, F, C, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, thammamun[0], Dm, 1.0),
    (thammamun[0], war[0], F, 1.0),
    (war[0], thammachak[0], Dm, 1.05),
    (thammachak[0], suk[0], Bb, 0.95),
    (suk[0], grow[0], C, 0.95),
    (grow[0], dam[0], F, 1.0),
    (dam[0], damopen[0], Gm, 1.0),
    (damopen[0], birdpark[0], Bb, 1.05),
    (birdpark[0], today[0], F, 1.0),
    (today[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.04 * lvl)


def sueng_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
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
khlui_line(thammamun[0] + 0.3, thammamun[1], 0.05)
klong(thammamun[0] + 1.0, thammamun[1], 0.06)
klong(war[0], war[1], 0.12, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
khlui_line(war[0] + 0.5, war[1], 0.045)
sueng_line(thammachak[0], thammachak[1], 0.08, prob=0.6)
khlui_line(thammachak[0] + 0.8, thammachak[1], 0.05)
sueng_line(suk[0], suk[1], 0.09, prob=0.7)
klong(suk[0] + 1.0, suk[1], 0.06)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(dam[0], dam[1], 0.08, prob=0.55)
klong(dam[0], dam[1], 0.08, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
ranat_line(damopen[0], damopen[1], 0.11, prob=0.8)
klong(damopen[0], damopen[1], 0.1)
sueng_line(birdpark[0], birdpark[1], 0.09, prob=0.7)
khlui_line(birdpark[0] + 0.5, birdpark[1], 0.05)
ranat_line(today[0], DUR - 3.0, 0.09, prob=0.65)
khlui_line(today[0] + 0.5, DUR - 3.0, 0.05)
klong(today[0] + 1.0, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0 if not (birdpark[0] < t < birdpark[1]) else 0.25)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover and the war; the river from the temple to the fork; the gates' water from the dam on; the town bed
wind_on = (1 - ramp_(thammamun[0], thammamun[0] + 1.5)) + ramp_(war[0], war[0] + 1) * (1 - ramp_(thammachak[0], thammachak[0] + 1.5))
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(thammamun[0], thammamun[0] + 1.5) * (1 - ramp_(war[0], war[0] + 1)) + ramp_(thammachak[0], thammachak[0] + 1.5) * (1 - ramp_(grow[0], grow[0] + 1.5))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
gates_on = ramp_(dam[0], dam[0] + 1.5) * (1 - ramp_(birdpark[0], birdpark[0] + 1.2)) * 0.6 + ramp_(today[0], today[0] + 1.5) * 0.9
add(amb, filt(pink(N), "band", (100, 700)) * gates_on * 0.1, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.12, 0)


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


add(amb, frogs(suk[1] - suk[0] + 1.0), suk[0], pan=-0.3, gain=0.7)
add(amb, frogs(DUR - today[0] - 4), today[0], pan=0.3, gain=0.8)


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



def wingbeat(gain=1.0):
    """one down-stroke of a huge wing: a deep, soft push of air"""
    n = int(0.42 * SR)
    t_ = np.arange(n) / SR
    e = np.minimum(1, t_ / 0.08) * np.exp(-np.maximum(0, t_ - 0.08) * 9)
    return (filt(pink(n), "band", (60, 380)) * e * 0.9 + np.sin(2 * np.pi * 52 * t_) * e * 0.25) * gain


def clatter(dur=0.7, gain=1.0):
    """a stork's bill clatter: fast hollow knocks"""
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.03 * SR):
        out[k : k + int(0.03 * SR)] += knock(0.6)[: int(0.03 * SR)]
        k += int(rng.uniform(0.045, 0.065) * SR)
    return filt(out, "band", (300, 1800)) * env_ar(n, 0.05, 0.25) * gain


# the cover: wingbeats on each down-stroke (the wings beat at 7.2 rad/s), the landing's thump and dust, the clatter, lift-off
t = 0.05
while t < 2.0:
    add(sfx, wingbeat(1.0 - 0.4 * t / 2.0), t, pan=-0.1 + 0.2 * t / 2.0)
    t += 2 * np.pi / 7.2
add(sfx, thud(0.7, 70), 2.0, pan=0.0)
add(sfx, filt(pink(int(1.0 * SR)), "low", 500) * env_ar(int(1.0 * SR), 0.05, 0.8) * 0.25, 2.0, pan=0.0)
add(sfx, clatter(0.6, 0.6), 2.15, pan=0.05)
t = 2.5
while t < 3.6:
    add(sfx, wingbeat(1.0 - 0.6 * (t - 2.5)), t, pan=0.1 - 0.3 * (t - 2.5))
    t += 2 * np.pi / 7.2
add(sfx, filt(whoosh(1.0, 0.6), "low", 1400), 2.6, pan=-0.2, gain=0.4)
# thammamun: bricks set down, timber, feet, the builders' voices
t = thammamun[0] + 0.6
while t < thammamun[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.5:
        add(sfx, footstep(0.2), t + 0.12, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.22, 0.38)
add(sfx, babble(thammamun[1] - thammamun[0] - 1.0, 0.7), thammamun[0] + 0.6, pan=0.1, gain=0.18)
# the war: trumpets, heavy feet charging, the armies' roar, the clash, the trumpet of the one who turns
impact = at(war, 0.42)
add(sfx, filt(trumpet(1.3), "low", 2300), war[0] + 0.3, pan=-0.3, gain=0.7)
add(sfx, filt(trumpet(1.1), "low", 2300), war[0] + 0.7, pan=0.3, gain=0.6)
t = war[0] + 0.4
while t < impact:
    add(sfx, footstep(0.5), t, pan=rng.choice([-0.35, 0.35]))
    t += 0.28
add(sfx, crowd(war[1] - war[0] - 0.3), war[0] + 0.2, pan=0.0, gain=0.3)
add(sfx, filt(clash(), "low", 2400), impact, pan=0.0, gain=0.8)
add(sfx, filt(clash(), "low", 2400), impact + 0.35, pan=0.1, gain=0.6)
add(sfx, gong(70, 2.6, 0.3), impact, pan=0.0)
add(sfx, filt(rumble(1.4), "low", 400), impact + 0.1, pan=0.0, gain=0.6)
add(sfx, filt(trumpet(0.9), "low", 2300), at(war, 0.66), pan=-0.4, gain=0.55)
t = at(war, 0.62)
while t < war[1] - 0.3:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.22
# thammachak: the water around the image, the oars, the bell as it comes ashore, the villagers
t = thammachak[0] + 0.3
while t < at(thammachak, 0.62):
    add(sfx, splash() * 0.08, t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.5, 0.9)
t = at(thammachak, 0.32)
while t < at(thammachak, 0.78):
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
add(sfx, filt(bell(330, 3.0, decay=1.4), "low", 2300), at(thammachak, 0.76), pan=0.0, gain=0.22)
add(sfx, filt(bell(392, 3.0, decay=1.4), "low", 2300), at(thammachak, 0.92), pan=0.1, gain=0.2)
add(sfx, babble(thammachak[1] - at(thammachak, 0.3), 0.9), at(thammachak, 0.3), pan=0.15, gain=0.2)
t = at(thammachak, 0.77)
while t < thammachak[1] - 0.1:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
# suk: the launch's chuffs as it comes up the river, its whistle, the wash; the sailors' feet; the villagers and a bell
t = suk[0] + 0.2
while t < at(suk, 0.6):
    add(sfx, filt(chuff(), "low", 1800), t, pan=-0.2 + 0.4 * (t - suk[0]) / (suk[1] - suk[0]), gain=0.35)
    t += 0.33
add(sfx, filt(steam_whistle(1.2), "low", 2200), at(suk, 0.5), pan=0.1, gain=0.35)
n = int((at(suk, 0.6) - suk[0]) * SR)
add(sfx, filt(pink(n), "band", (150, 900)) * env_ar(n, 0.6, 0.6) * 0.18, suk[0], pan=0.0)
t = at(suk, 0.6)
while t < suk[1] - 0.1:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, babble(suk[1] - suk[0] - 0.5, 0.8), suk[0] + 0.4, pan=-0.2, gain=0.18)
add(sfx, filt(bell(294, 3.0, decay=1.6), "low", 2300), at(suk, 0.86), pan=0.0, gain=0.18)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the dam: concrete pours (low rumbles), the crane's clank, steel ticks, the workers
t = dam[0] + 0.3
while t < dam[1] - 0.3:
    add(sfx, thud(0.4, rng.uniform(60, 80)), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, tick(0.6), t + 0.15, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.3, 0.45)
n = int((dam[1] - dam[0]) * SR)
add(sfx, filt(pink(n), "low", 220) * env_ar(n, 1.0, 0.8) * 0.3, dam[0], pan=-0.1)
add(sfx, hum(dam[1] - dam[0] - 0.4, 82, 1.0), dam[0] + 0.2, pan=0.2)
add(sfx, babble(dam[1] - dam[0] - 0.6, 0.6), dam[0] + 0.3, pan=0.3, gain=0.12)
# the opening: the gates' hoists, the water's roar, a gong, the cheer
for j in range(4):
    add(sfx, knock(0.4), at(damopen, 0.12) + j * 0.18, pan=-0.3 + j * 0.2)
n = int((damopen[1] - at(damopen, 0.14) + 0.6) * SR)
add(sfx, filt(pink(n), "band", (120, 1600)) * env_ar(n, 0.8, 0.8) * 0.42, at(damopen, 0.14), pan=0.0)
add(sfx, gong(66, 3.6, 0.35), damopen[0] + 0.1, pan=0.0)
add(sfx, crowd(damopen[1] - damopen[0] - 0.6), damopen[0] + 0.4, pan=0.2, gain=0.3)
# the bird park: the net going up (steel), the visitors' feet and voices, the stork's wings and clatter at the callback
t = birdpark[0] + 0.4
while t < at(birdpark, 0.35):
    add(sfx, tick(0.6), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.3)
t = at(birdpark, 0.3)
while t < birdpark[1]:
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT / 2
add(sfx, babble(birdpark[1] - at(birdpark, 0.25), 1.0), at(birdpark, 0.25), pan=0.2, gain=0.2)
t = at(birdpark, 0.05)
while t < at(birdpark, 0.4):
    add(sfx, wingbeat(0.6), t, pan=0.2)
    t += 2 * np.pi / 6
add(sfx, clatter(0.7, 0.55), at(birdpark, 0.45), pan=0.1)
# today: the tug's chug, the gates' water, the town at dusk, the lanterns
t = today[0] + 0.5
while t < today[1]:
    add(sfx, filt(chuff(), "low", 1200), t, pan=0.2, gain=0.15)
    t += 0.45
add(sfx, babble(today[1] - today[0], 0.8), today[0], pan=-0.2, gain=0.12)
t = DUR - 5.0
while t < DUR - 0.8:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.3, 0.6)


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


order = [thammamun, war, thammachak, suk, grow, dam, damopen, birdpark, today]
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
mix = master("public/soundtrack_chainat.wav", music, amb, sfx)
print("wrote public/soundtrack_chainat.wav", {"hero": round(hero[0], 2), "today": round(today[0], 2)})
