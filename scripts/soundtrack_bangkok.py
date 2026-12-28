"""Bangkok soundtrack: a court pi phat palette (the ranat ek, the pi's reed line, the khong wong's gongs, the ching, the
taphon and klong) under a small sound for everything that appears or moves:
- the swan barge's oars and the rowers' call; the dawn crossing and the pillar raised (a conch-like reed, a gong);
- the moat dug (spades, earth), the walls and forts (stone knocks);
- the junks' creak, the market's voices;
- the prang's scaffold (hammers), its bell;
- the first train (chuffs, the whistle);
- the carriage's hooves on Ratchadamnoen; the throne hall's bell;
- the bridge's crowd, flags, the bascule's creak and the launches' engines;
- the grow shot's pops and traffic; the skytrain's hum and chime;
- the barge procession at dusk (oars in time, the call, the gongs); the airport's far jet.
No fireworks at the end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/bangkok/timeline.ts out/timeline_bangkok.json
      python3 scripts/soundtrack_bangkok.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_bangkok.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_bangkok.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, found, build, trade, arun, rail, rama5, bridge, grow, bts, payoff, today = (
    B("hero"), B("found"), B("build"), B("trade"), B("arun"), B("rail"), B("rama5"), B("bridge"), B("grow"), B("bts"),
    B("payoff"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (a court pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [55, 57, 60, 62, 64, 67, 69, 72, 74]
G, Am, C, D, Em = [43, 50, 55, 59], [45, 52, 57, 60], [48, 55, 60, 64], [50, 57, 62, 66], [52, 59, 64, 67]
sections = (
    (0.0, found[0], G, 1.0),
    (found[0], build[0], C, 1.0),
    (build[0], trade[0], G, 1.0),
    (trade[0], arun[0], Am, 0.95),
    (arun[0], rail[0], C, 1.0),
    (rail[0], rama5[0], D, 1.0),
    (rama5[0], bridge[0], G, 1.05),
    (bridge[0], grow[0], C, 1.05),
    (grow[0], bts[0], Em, 1.0),
    (bts[0], payoff[0], D, 1.0),
    (payoff[0], DUR, [43, 50, 55, 59, 62], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.5), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def pi_line(t0, t1, amp):
    """the pi's reed: long ornamented notes over the ranat"""
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2, 2, 3])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i], d * 0.95), "low", 2000), t, pan=0.25, gain=amp)
        t += d


def khong(t0, t1, amp, step=BEAT):
    """the khong wong: the gong circle, on the beat"""
    t = t0
    k = 0
    while t < t1:
        m = PENTA[[2, 4, 3, 5, 2, 6, 4, 3][k % 8]]
        add(music, filt(bell(mtof(m - 12), 1.2, decay=2.4), "low", 1800), t, pan=-0.3, gain=amp)
        t += step
        k += 1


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


pi_line(0.3, hero[1], 0.06)
khong(0.2, hero[1], 0.05, step=BEAT * 2)
pi_line(found[0] + 0.3, found[1], 0.05)
khong(found[0], found[1], 0.06, step=BEAT * 2)
ranat_line(build[0], build[1], 0.09, prob=0.7)
klong(build[0], build[1], 0.1, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
ranat_line(trade[0], trade[1], 0.08, prob=0.6)
pi_line(trade[0] + 0.5, trade[1], 0.045)
ranat_line(arun[0], arun[1], 0.09, prob=0.7)
khong(arun[0], arun[1], 0.05)
ranat_line(rail[0], rail[1], 0.08, prob=0.65)
klong(rail[0], rail[1], 0.09, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.4, 0.8, 0.4))
ranat_line(rama5[0], rama5[1], 0.1, prob=0.8)
khong(rama5[0], rama5[1], 0.05)
klong(rama5[0] + 0.5, rama5[1], 0.08)
ranat_line(bridge[0], bridge[1], 0.11, prob=0.85)
klong(bridge[0], bridge[1], 0.1)
ranat_line(grow[0], grow[1], 0.11, prob=0.8)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(bts[0], bts[1], 0.09, prob=0.7)
klong(bts[0], bts[1], 0.08, pat=(1.0, 0, 0.6, 0.6, 1.0, 0, 0.6, 0.3))
pi_line(payoff[0], DUR - 3.0, 0.06)
ranat_line(payoff[0], DUR - 3.0, 0.09, prob=0.7)
khong(payoff[0], DUR - 3.0, 0.06)
klong(payoff[0] + 1.0, DUR - 3.0, 0.07)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
t = 0.3
while t < grow[0]:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0)
    t += rng.exponential(1.0)
# the river all through the old city (lapping water); the market's bed; the modern city's low roar from the grow shot
river_on = 1 - ramp_(grow[0], grow[0] + 1.5) * 0.7 * (1 - ramp_(payoff[0], payoff[0] + 1.5))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1930) / 50, 0, 1) * 0.16, 0)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * (1 - ramp_(found[1], found[1] + 2)) * 0.08, 0)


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


add(amb, frogs(found[1] - 0.3), 0.3, pan=-0.3, gain=0.6)


# ---------------------------------------------------------------- the small sounds
def hoof(gain=1.0):
    n = int(0.12 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 110 * t_) * np.exp(-t_ * 40) * 0.6 + filt(noise(n), "band", (200, 1300)) * np.exp(-t_ * 70) * 0.5) * gain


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


def oar(gain=1.0):
    """an oar's stroke: the blade in (a soft splash) and the pull (a low swish)"""
    n = int(0.45 * SR)
    t_ = np.arange(n) / SR
    pull = filt(noise(n), "band", (200, 900)) * np.sin(np.pi * np.clip(t_ / 0.45, 0, 1)) * 0.3
    return (pull + np.pad(splash()[: n // 2] * 0.5, (0, n - min(n // 2, len(splash()))))[:n]) * gain


def rowers_call(dur=0.7, f=150):
    """the oarsmen's call (เห่เรือ-like): a low sung 'ho' that slides"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    ff = f * (1 + 0.12 * np.exp(-t_ * 4)) * (1 + 0.02 * np.sin(2 * np.pi * 5 * t_))
    ph = 2 * np.pi * np.cumsum(ff) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 10))
    v = filt(saw, "band", (180, 900))
    return v * env_ar(n, 0.06, 0.25) * 0.25


def engine_putt(dur, f=11.0, gain=1.0):
    """a launch's engine: low regular putts"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    pulses = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * f * t_))) * filt(noise(n), "low", 300)
    return filt(pulses, "low", 500) * env_ar(n, 0.3, 0.4) * 0.5 * gain


# the cover: the giant oars sweep in time, the rowers call, a gong; it sinks (a low wash)
t = 0.15
k = 0
while t < 2.6:
    add(sfx, oar(0.9), t, pan=-0.15 + 0.3 * (k % 2))
    if k % 2 == 0:
        add(sfx, rowers_call(0.6, 140 if k % 4 == 0 else 165), t + 0.05, pan=0.0, gain=0.9)
    t += 0.62
    k += 1
add(sfx, gong(78, 2.6, 0.24), 0.2, pan=0.0)
add(sfx, filt(whoosh(0.9, 0.5), "low", 1300), 2.4, pan=0.0, gain=0.4)
add(sfx, filt(pink(int(1.2 * SR)), "low", 300) * env_ar(int(1.2 * SR), 0.2, 0.7) * 0.32, 2.6, pan=0.0)  # it sinks
# the founding: the barges row across at dawn, they ground, the court's voices, the conch, the pillar hauled up, a gong
t = found[0] + 1.4
while t < found[0] + 3.4:
    add(sfx, oar(0.45), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.5
for j in range(4):
    add(sfx, thud(0.3, 80), found[0] + 3.5 + j * 0.13, pan=-0.2 + j * 0.12)
add(sfx, babble(found[1] - found[0] - 3.0, 0.7), found[0] + 3.0, pan=0.1, gain=0.16)
add(sfx, filt(pi_reed(55, 1.4), "low", 1600), at(found, 0.6), pan=0.0, gain=0.5)  # a conch-like call
n = int(1.2 * SR)
add(sfx, filt(creak(1.2), "low", 1600) * 0.4, at(found, 0.62), pan=0.1)
add(sfx, gong(70, 3.2, 0.32), at(found, 0.85), pan=0.0)
# the build: spades and earth along the moat, the walls and forts in stone, the palace's hammers
t = build[0] + 0.2
while t < at(build, 0.65):
    add(sfx, thud(0.32, rng.uniform(70, 95)), t, pan=rng.uniform(-0.5, 0.5))
    add(sfx, tick(0.4), t + 0.08, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.22, 0.34)
t = at(build, 0.55)
while t < build[1] - 0.2:
    add(sfx, knock(0.5), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.16, 0.28)
add(sfx, babble(build[1] - build[0] - 0.4, 0.7), build[0] + 0.2, pan=-0.2, gain=0.14)
# the trade: the junks' creak and their sails, the anchors, the market
t = trade[0] + 0.3
while t < trade[1] - 0.3:
    add(sfx, creak(0.5) * 0.3, t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.45, 0.7)
add(sfx, filt(whoosh(1.2, 0.5), "low", 1200), trade[0] + 0.4, pan=-0.3, gain=0.3)
for j in range(3):
    add(sfx, splash() * 0.25, at(trade, 0.55) + j * 0.5, pan=rng.uniform(-0.3, 0.3))
add(sfx, babble(trade[1] - at(trade, 0.3), 1.1), at(trade, 0.3), pan=0.3, gain=0.24)
add(sfx, filt(gong(120, 1.6, 0.12), "low", 1800), at(trade, 0.5), pan=0.4)
# the prang: hammers on the scaffold, the porcelain set (small ticks), the bell when it is up
t = arun[0] + 0.3
while t < at(arun, 0.85):
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.5:
        add(sfx, tick(0.5), t + 0.1, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.3)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(arun, 0.88), pan=0.0, gain=0.2)
# the railway: the track laid (clinks), the train's chuffs and whistle
t = rail[0] + 0.2
while t < at(rail, 0.3):
    add(sfx, tick(0.8), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.16
add(sfx, filt(steam_whistle(1.2), "low", 2000), at(rail, 0.22), pan=0.1, gain=0.5)
t = at(rail, 0.25)
step = 0.42
while t < rail[1] - 0.1:
    add(sfx, filt(chuff(), "low", 1800), t, pan=0.1, gain=0.5)
    t += step
    step = max(0.2, step * 0.94)
# Rama V: the carriage horses on Ratchadamnoen, the escort's feet, the crowd, the throne hall's bell
t = rama5[0] + 0.3
k = 0
while t < at(rama5, 0.72):
    add(sfx, hoof(0.6), t, pan=-0.1 + 0.2 * (k % 2))
    add(sfx, footstep(0.18), t + 0.2, pan=rng.uniform(-0.4, 0.4))
    t += 0.26
    k += 1
add(sfx, crowd(rama5[1] - rama5[0] - 0.6), rama5[0] + 0.3, pan=0.2, gain=0.12)
add(sfx, filt(bell(330, 3.0, decay=1.4), "low", 2300), at(rama5, 0.62), pan=0.0, gain=0.2)
# the bridge: the crowd's cheer, flags, the bascule's creak as it lifts, two launches under it
add(sfx, crowd(bridge[1] - bridge[0]), bridge[0] + 0.1, pan=0.0, gain=0.3)
add(sfx, gong(66, 3.6, 0.32), bridge[0] + 0.15, pan=0.0)
add(sfx, filt(creak(1.4), "low", 1500) * 0.5, at(bridge, 0.25), pan=-0.1)
add(sfx, hum(1.6, 70, 1.4), at(bridge, 0.25), pan=0.1)
add(sfx, engine_putt(2.0, 11, 0.8), at(bridge, 0.4), pan=-0.3)
add(sfx, engine_putt(2.0, 13, 0.7), at(bridge, 0.55), pan=0.3)
add(sfx, filt(creak(1.2), "low", 1500) * 0.4, at(bridge, 0.82), pan=0.1)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the BTS: the viaduct (ticks), the skytrains' electric hum passing, the station chime
add(sfx, hum(bts[1] - bts[0] - 0.4, 120, 1.4), bts[0] + 0.3, pan=-0.2)
n = int(2.4 * SR)
add(sfx, filt(pink(n), "band", (150, 900)) * np.hanning(n) * 0.3, at(bts, 0.2), pan=-0.4)
add(sfx, filt(pink(n), "band", (150, 900)) * np.hanning(n) * 0.3, at(bts, 0.45), pan=0.4)
for j, m in enumerate((76, 72, 69)):
    add(sfx, filt(bell(mtof(m - 12), 1.4, decay=2.0), "low", 2200), at(bts, 0.62) + j * 0.32, pan=0.0, gain=0.16)
# the payoff: the procession's oars in time, the rowers' call, the gongs, the water; dusk to night
t = payoff[0] + 0.4
k = 0
while t < payoff[1]:
    add(sfx, oar(0.5), t, pan=rng.uniform(-0.3, 0.3))
    if k % 4 == 0:
        add(sfx, rowers_call(0.8, 140), t + 0.05, pan=0.0, gain=0.8)
    if k % 4 == 2:
        add(sfx, rowers_call(0.6, 165), t + 0.05, pan=0.0, gain=0.6)
    t += 0.62
    k += 1
add(sfx, gong(74, 3.0, 0.24), payoff[0] + 0.2, pan=0.0)
add(sfx, gong(74, 3.0, 0.2), at(payoff, 0.5), pan=0.0)
# today: the airport's far jet, the city at night
add(sfx, filt(jet(2.2), "low", 1600), today[0] + 0.1, pan=0.5, gain=0.25)
add(sfx, babble(DUR - today[0] - 2.0, 0.6), today[0], pan=-0.2, gain=0.1)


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


order = [found, build, trade, arun, rail, rama5, bridge, grow, bts, payoff]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the end: the khong's last phrase, no fireworks
for i in range(4):
    add(music, gong(rng.choice([98, 131, 147]), 2.6, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 3.0
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_bangkok.wav", music, amb, sfx)
print("wrote public/soundtrack_bangkok.wav", {"hero": round(hero[0], 2), "payoff": round(payoff[0], 2)})
