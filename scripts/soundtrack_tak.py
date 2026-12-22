"""Tak soundtrack: a lower-northern river palette (a sueng-like pluck, the khlui, a klong and ching, the ranat at the town's
growth) under a small sound for everything that appears or moves: the gilt horseman's gallop and his rear (hooves, a whoosh,
a gong); the war elephants' feet, trumpets, the armies and the clash; the march's drum and feet; oars and hammers at
Raheng; the rafts' creak and logs, the working elephants; the town's pops and traffic; the dam's concrete, crane and the
reservoir filling; the spillway's roar and the opening's gong and cheer; the footbridge's steel and feet; the krathong night (the crowd, water, a soft pluck
for each lamp set down); fireworks at the end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp
highs).

Run:  node scripts/export_timeline.mjs src/cities/tak/timeline.ts out/timeline_tak.json
      python3 scripts/soundtrack_tak.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_tak.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_tak.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, duel, march, raheng, teak, grow, dam, damopen, bridge, krathong, today = (
    B("hero"), B("duel"), B("march"), B("raheng"), B("teak"), B("grow"), B("dam"), B("damopen"), B("bridge"), B("krathong"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (A minor pentatonic feel, 100 bpm)
BEAT = 60 / 100
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, F = [45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [53, 60, 65, 69]
sections = (
    (0.0, duel[0], Am, 1.0),
    (duel[0], march[0], Dm, 1.05),
    (march[0], raheng[0], Am, 1.0),
    (raheng[0], teak[0], C, 0.95),
    (teak[0], grow[0], G, 0.95),
    (grow[0], dam[0], C, 1.0),
    (dam[0], damopen[0], Dm, 1.0),
    (damopen[0], bridge[0], F, 1.05),
    (bridge[0], krathong[0], C, 1.0),
    (krathong[0], DUR, [45, 52, 57, 60, 64], 1.0),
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
klong(duel[0], duel[1], 0.12, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
khlui_line(duel[0] + 0.5, duel[1], 0.045)
klong(march[0], march[1], 0.11, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
khlui_line(march[0], march[1], 0.055)
sueng_line(raheng[0], raheng[1], 0.08, prob=0.6)
khlui_line(raheng[0] + 1.0, raheng[1], 0.04)
sueng_line(teak[0], teak[1], 0.09, prob=0.7)
klong(teak[0] + 1.0, teak[1], 0.06)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(dam[0], dam[1], 0.08, prob=0.55)
klong(dam[0], dam[1], 0.08, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
ranat_line(damopen[0], damopen[1], 0.11, prob=0.8)
klong(damopen[0], damopen[1], 0.1)
ranat_line(bridge[0], bridge[1], 0.09, prob=0.65)
klong(bridge[0] + 0.5, bridge[1], 0.07)
sueng_line(krathong[0], DUR - 3.0, 0.1, prob=0.7)
khlui_line(krathong[0] + 0.5, DUR - 3.0, 0.055)
klong(krathong[0] + 2.0, DUR - 3.0, 0.07)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover and the duel; the Ping from the move to the grow shot; the valley at the dam; the town bed
wind_on = 1 - ramp_(march[0], march[0] + 2) + ramp_(dam[0], dam[0] + 1.5) * (1 - ramp_(krathong[0], krathong[0] + 1.5)) * 0.6
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
ping_on = ramp_(raheng[0], raheng[0] + 1.5) * (1 - ramp_(grow[0], grow[0] + 1.5)) + ramp_(krathong[0], krathong[0] + 1.5) * 0.8
add(amb, filt(pink(N), "band", (150, 900)) * ping_on * 0.09, 0)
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


add(amb, frogs(raheng[1] - raheng[0] + 1.0), raheng[0], pan=-0.3, gain=0.8)
add(amb, frogs(DUR - krathong[0] - 4), krathong[0], pan=0.3, gain=0.9)


# ---------------------------------------------------------------- the small sounds
def hoof(gain=1.0):
    """a hoof on dry ground: a low thock with a little dirt"""
    n = int(0.12 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 110 * t_) * np.exp(-t_ * 40) * 0.6 + filt(noise(n), "band", (200, 1300)) * np.exp(-t_ * 70) * 0.5) * gain


def neigh(dur=1.1):
    """a horse's call: a sliding, trembling voice (formant-filtered), kept low and soft"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 520 + 260 * np.exp(-t_ * 3) - 140 * t_ / dur
    f = f * (1 + 0.06 * np.sin(2 * np.pi * 11 * t_))
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 12))
    v = filt(saw, "band", (500, 1400)) + 0.4 * filt(saw, "band", (1400, 2200))
    return v * np.minimum(1, t_ / 0.06) * np.exp(-np.maximum(0, t_ - 0.5) * 3.5) * 0.3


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


# the cover: the gallop (three-beat hoof groups, slowing as it reins in), the rear (a whoosh, the call), a gong, it sinks
t = 0.05
while t < 2.25:
    rate = 1.0 + 0.55 * t / 2.25
    for j, g in enumerate((0.9, 0.7, 1.0)):
        add(sfx, hoof(g), t + j * 0.07 * rate, pan=-0.1 + 0.2 * t / 2.25)
    t += 0.36 * rate
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 1.9, pan=0.0, gain=0.5)
add(sfx, neigh(1.1), 2.25, pan=0.0, gain=0.9)
add(sfx, gong(78, 2.6, 0.22), 2.45, pan=0.0)
add(sfx, hoof(1.2), 3.05, pan=0.0)
add(sfx, hoof(1.0), 3.12, pan=0.05)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 3.4, pan=0.0)  # it sinks
# the duel: trumpets, heavy feet charging, the armies' roar, the clash at impact, the trumpet of the one who turns
impact = at(duel, 0.42)
add(sfx, filt(trumpet(1.3), "low", 2300), duel[0] + 0.3, pan=-0.3, gain=0.7)
add(sfx, filt(trumpet(1.1), "low", 2300), duel[0] + 0.7, pan=0.3, gain=0.6)
t = duel[0] + 0.4
while t < impact:
    add(sfx, footstep(0.5), t, pan=rng.choice([-0.35, 0.35]))
    t += 0.28
add(sfx, crowd(duel[1] - duel[0] - 0.3), duel[0] + 0.2, pan=0.0, gain=0.3)
add(sfx, filt(clash(), "low", 2400), impact, pan=0.0, gain=0.8)
add(sfx, filt(clash(), "low", 2400), impact + 0.35, pan=0.1, gain=0.6)
add(sfx, gong(70, 2.6, 0.3), impact, pan=0.0)
add(sfx, filt(rumble(1.4), "low", 400), impact + 0.1, pan=0.0, gain=0.6)
add(sfx, filt(trumpet(0.9), "low", 2300), at(duel, 0.66), pan=-0.4, gain=0.55)
# the march: feet in step, the leader's hooves at a walk, a drum
t = march[0] + 0.3
k = 0
while t < march[1] - 0.2:
    add(sfx, footstep(0.28), t, pan=rng.uniform(-0.4, 0.4))
    if k % 2 == 0:
        add(sfx, hoof(0.5), t + 0.15, pan=0.1)
    t += BEAT / 2
    k += 1
add(sfx, babble(march[1] - march[0] - 0.4, 0.6), march[0] + 0.2, pan=-0.2, gain=0.12)
# raheng: oars, the boats ground on the bank, then hammers as the houses go up, voices
t = raheng[0] + 1.6
while t < at(raheng, 0.8):
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
for j in range(5):
    add(sfx, thud(0.35, 80), at(raheng, 0.75) + j * 0.12, pan=-0.2 + j * 0.1)
t = at(raheng, 0.55)
while t < raheng[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
add(sfx, babble(raheng[1] - at(raheng, 0.6), 0.9), at(raheng, 0.6), pan=0.1, gain=0.22)
# teak: the rafts creak, logs knock, the elephants at the yard
t = teak[0] + 0.3
while t < teak[1] - 0.3:
    add(sfx, creak(0.5) * 0.3, t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.45:
        add(sfx, thud(0.3, rng.uniform(90, 130)), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.45, 0.7)
add(sfx, filt(rumble(1.2), "low", 400), at(teak, 0.35), pan=0.3, gain=0.5)
add(sfx, filt(trumpet(0.7), "low", 2300), at(teak, 0.55), pan=0.35, gain=0.35)
add(sfx, babble(teak[1] - at(teak, 0.5), 0.8), at(teak, 0.5), pan=0.3, gain=0.18)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the dam: concrete pours (low rumbles), the crane's clank, steel ticks; the reservoir filling (a rising wash)
t = dam[0] + 0.3
while t < dam[1] - 0.3:
    add(sfx, thud(0.4, rng.uniform(60, 80)), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, tick(0.6), t + 0.15, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.3, 0.45)
n = int((dam[1] - dam[0]) * SR)
add(sfx, filt(pink(n), "low", 220) * env_ar(n, 1.0, 0.8) * 0.3, dam[0], pan=-0.1)
add(sfx, hum(dam[1] - dam[0] - 0.4, 82, 1.0), dam[0] + 0.2, pan=0.2)
n = int(1.8 * SR)
add(sfx, filt(pink(n), "band", (200, 1200)) * np.linspace(0, 1, n) ** 1.5 * 0.3, dam[1] - 1.8, pan=-0.2)
# the opening: the spillway's roar, a gong, the cheer, the power line's hum
n = int((damopen[1] - damopen[0] + 0.6) * SR)
add(sfx, filt(pink(n), "band", (120, 1600)) * env_ar(n, 0.6, 0.8) * 0.45, damopen[0] + 0.2, pan=0.0)
add(sfx, gong(66, 3.6, 0.35), damopen[0] + 0.1, pan=0.0)
add(sfx, crowd(damopen[1] - damopen[0] - 0.6), damopen[0] + 0.4, pan=0.2, gain=0.3)
add(sfx, hum(damopen[1] - at(damopen, 0.2), 100, 1.2), at(damopen, 0.2), pan=-0.3)
t = at(damopen, 0.2)
while t < at(damopen, 0.85):  # each tower set up along the line
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.4
# the footbridge: steel set in place (ticks and clanks), cables tightened (a rising whoosh), feet on the deck
t = bridge[0] + 0.3
while t < at(bridge, 0.8):
    add(sfx, tick(0.7), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.4:
        add(sfx, knock(0.45), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.32)
add(sfx, filt(whoosh(1.0, 0.7), "low", 1400), at(bridge, 0.7), pan=0.2, gain=0.35)
t = at(bridge, 0.8)
while t < bridge[1]:
    add(sfx, footstep(0.18), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT / 2

# the krathong night: a soft pluck as each lamp goes onto the water, the water, the crowd, the footbridge's feet
t = krathong[0] + 0.3
while t < today[1]:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.35)
    if rng.random() < 0.5:
        add(sfx, splash() * 0.06, t + 0.05, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.3, 0.6)
add(sfx, babble(today[1] - krathong[0], 1.1), krathong[0], pan=0.2, gain=0.26)
add(sfx, crowd(today[1] - krathong[0]), krathong[0] + 0.3, pan=-0.2, gain=0.14)
t = krathong[0] + 0.6
while t < krathong[1]:
    add(sfx, footstep(0.15), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(krathong, 0.45), pan=0.0, gain=0.18)  # the shrine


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


order = [duel, march, raheng, teak, grow, dam, damopen, bridge, krathong]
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
mix = master("public/soundtrack_tak.wav", music, amb, sfx)
print("wrote public/soundtrack_tak.wav", {"hero": round(hero[0], 2), "krathong": round(krathong[0], 2)})
