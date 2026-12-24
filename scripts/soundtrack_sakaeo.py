"""Sa Kaeo soundtrack: an eastern-border palette (a khaen drone, a pi reed line with a Khmer turn, a plucked lute, the
ranat at the town's growth, a klong and ching) under a small sound for everything that appears or moves: the giant war
elephant's feet, its drink and its trumpet; the masons' stone, the sledges and the working elephants at the prasat; the
army's drum, feet and trumpets and the elephants drinking at the ponds; the ox carts and hammers of the village and the
wat's bell; the first train's chuffs, whistle and brakes and the crowd on the platform; the town's pops and traffic; the
province's gong, drum and cheer as the flag goes up; the border market's carts, voices and clinks; the evening at the ponds
(frogs, feet, the giant's return); the lit prasat's bell at the end. All code (no generated audio); kept under ~2.4 kHz.

Run:  node scripts/export_timeline.mjs src/cities/sakaeo/timeline.ts out/timeline_sakaeo.json
      python3 scripts/soundtrack_sakaeo.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_sakaeo.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_sakaeo.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, prasat, army, village, rail, grow, province, market, ponds, today = (
    B("hero"), B("prasat"), B("army"), B("village"), B("rail"), B("grow"), B("province"), B("market"), B("ponds"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81]
Dm, F, C, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, prasat[0], Dm, 1.0),
    (prasat[0], army[0], Gm, 1.0),
    (army[0], village[0], Dm, 1.05),
    (village[0], rail[0], F, 0.95),
    (rail[0], grow[0], C, 1.0),
    (grow[0], province[0], F, 1.0),
    (province[0], market[0], Bb, 1.05),
    (market[0], ponds[0], C, 1.0),
    (ponds[0], DUR, [50, 57, 62, 65, 69], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.05 * lvl)


def lute_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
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


def reed_line(t0, t1, amp):
    """the pi: long notes with a turn, the border's reed"""
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2, 2, 3])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i] - 12, min(d * 0.95, t1 - t)), "low", 1900), t, pan=-0.2, gain=amp)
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


reed_line(0.4, hero[1], 0.05)
reed_line(prasat[0] + 0.3, prasat[1], 0.05)
lute_line(prasat[0] + 1.0, prasat[1], 0.06, prob=0.55)
klong(army[0], army[1], 0.12, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
reed_line(army[0] + 0.5, army[1], 0.05)
lute_line(village[0], village[1], 0.085, prob=0.65)
klong(village[0] + 1.0, village[1], 0.06)
lute_line(rail[0], rail[1], 0.07, prob=0.55)
klong(rail[0] + 0.5, rail[1], 0.08, pat=(1.0, 0, 0.6, 0, 1.0, 0, 0.6, 0))
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(province[0], province[1], 0.11, prob=0.8)
klong(province[0], province[1], 0.11, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
lute_line(market[0], market[1], 0.09, prob=0.75)
klong(market[0] + 0.5, market[1], 0.07)
reed_line(ponds[0] + 0.5, DUR - 3.0, 0.05)
lute_line(ponds[0], DUR - 3.0, 0.08, prob=0.6)
klong(ponds[0] + 2.0, today[1], 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
# the forest's wind until the town; the cicada-like hiss of the dry dipterocarp forest at the prasat and the army
wind_on = 1 - ramp_(village[0], village[0] + 2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
cic = filt(pink(N), "band", (1400, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.4 * TT)) ** 2
add(amb, cic * ramp_(prasat[0], prasat[0] + 1) * (1 - ramp_(army[1] - 1, army[1])) * 0.03, 0)
# the town's bed from the railway on; the market's crowd bed; evening at the ponds
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1930) / 60, 0, 1) * 0.14, 0)
add(amb, filt(pink(N), "band", (250, 1200)) * ramp_(market[0], market[0] + 1) * (1 - ramp_(market[1] - 0.8, market[1])) * 0.07, 0)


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


add(amb, frogs(village[1] - village[0]), village[0], pan=-0.3, gain=0.6)
add(amb, frogs(DUR - ponds[0] - 4), ponds[0], pan=0.3, gain=0.9)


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


def scrape(dur, gain=1.0):
    """a stone block dragged on a sledge"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return filt(noise(n), "band", (150, 700)) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t_)) * env_ar(n, 0.1, 0.2) * 0.3 * gain


def slurp(dur=0.7):
    """the giant's trunk in the water: a gurgle"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    g = filt(noise(n), "band", (180, 900)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * t_))) * env_ar(n, 0.08, 0.25)
    return filt(g, "low", 1100) * 0.5


def hiss(dur):
    n = int(dur * SR)
    return filt(noise(n), "band", (700, 2300)) * env_ar(n, 0.05, dur * 0.7) * 0.18


def wheels(dur, rate=4.0, gain=1.0):
    """iron-rimmed wheels over ruts / rail joints: a run of ticks"""
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.06 * SR):
        s = tick(0.8)
        out[k : k + len(s)] += s
        k += int(SR / rate * rng.uniform(0.85, 1.15))
    return out * gain


# the cover: the giant's feet shake the ground from the first frame, it drinks, lifts its trunk and trumpets, sinks away
for j, t in enumerate((0.05, 0.42, 0.8, 1.18, 1.52)):
    add(sfx, thud(0.95 - j * 0.08, 52), t, pan=-0.1 + 0.05 * j)
    add(sfx, filt(rumble(1.6, 0.5), "low", 300), t + 0.02, pan=0.0, gain=0.25)
add(sfx, slurp(0.75), 1.32, pan=0.1, gain=0.8)
add(sfx, splash() * 0.5, 1.45, pan=0.1)
add(sfx, filt(trumpet(1.5), "low", 2300), 2.1, pan=0.0, gain=0.9)
add(sfx, splash() * 0.6, 2.3, pan=0.05)
add(sfx, gong(70, 2.6, 0.24), 2.4, pan=0.0)
add(sfx, filt(pink(int(1.1 * SR)), "low", 300) * env_ar(int(1.1 * SR), 0.2, 0.6) * 0.3, 2.75, pan=0.0)  # it sinks
# the prasat: a block set per beat (the masons' knocks), the sledges' scrapes, chisels, a working elephant's rumble
t = prasat[0] + 0.6
while t < prasat[1] - 0.6:
    add(sfx, knock(0.5), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.6:
        add(sfx, tick(0.6), t + 0.12, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.35)
for j in range(3):
    add(sfx, scrape(1.2, 0.8), prasat[0] + 0.8 + j * 1.6, pan=-0.3 + 0.3 * j)
add(sfx, filt(rumble(1.1), "low", 400), at(prasat, 0.35), pan=-0.3, gain=0.45)
add(sfx, filt(trumpet(0.8), "low", 2300), at(prasat, 0.6), pan=-0.35, gain=0.3)
add(sfx, filt(bell(196, 3.0, decay=1.4), "low", 2000), at(prasat, 0.82), pan=0.0, gain=0.18)  # the tower crowned
# the army: feet in step, the elephants' heavy steps and trumpets, voices; the halt (water as they drink), the tents' stakes
t = army[0] + 0.3
k = 0
halt = at(army, 0.72)
while t < halt:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    if k % 2 == 0:
        add(sfx, thud(0.35, 60), t + 0.1, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
    k += 1
add(sfx, filt(trumpet(1.2), "low", 2300), army[0] + 0.6, pan=-0.3, gain=0.6)
add(sfx, filt(trumpet(1.0), "low", 2300), army[0] + 1.3, pan=0.3, gain=0.45)
add(sfx, babble(army[1] - army[0] - 0.4, 0.6), army[0] + 0.2, pan=-0.2, gain=0.13)
for j in range(5):
    add(sfx, slurp(0.6) * 0.6, halt + 0.4 + j * 0.25, pan=-0.4 + 0.2 * j)
t = at(army, 0.66)
while t < army[1] - 0.3:
    add(sfx, knock(0.35), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.4)
# the village: the ox carts' wheels and creaks, hammers as houses go up, voices, the wat's bell
for j in range(3):
    add(sfx, wheels(2.6, 3.2, 0.5), village[0] + 0.6 + j * 0.7, pan=0.4 - 0.3 * j)
    add(sfx, creak(0.6) * 0.3, village[0] + 1.0 + j * 0.9, pan=0.3)
t = at(village, 0.35)
while t < village[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.34)
add(sfx, babble(village[1] - at(village, 0.4), 0.8), at(village, 0.4), pan=0.1, gain=0.2)
add(sfx, filt(bell(330, 3.2, decay=1.5), "low", 2300), at(village, 0.62), pan=0.3, gain=0.2)
# the railway: rails laid (ticks), the first train's chuffs slowing in, the whistle, brakes, the platform's cheer, pulling out
t0r = rail[0] + 1.0
arrive = t0r + 0.36 * (rail[1] + 4.0 - t0r)
leave = t0r + 0.62 * (rail[1] + 4.0 - t0r)
t = rail[0] + 0.1
while t < rail[0] + 1.4:
    add(sfx, tick(0.8), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.12
t, step = t0r, 0.16
while t < arrive:
    add(sfx, chuff(), t, pan=-0.3 + 0.3 * (t - t0r) / (arrive - t0r), gain=0.9)
    t += step
    step = min(0.42, step * 1.06)
add(sfx, filt(steam_whistle(1.3), "low", 2300), arrive - 1.1, pan=-0.1, gain=0.5)
add(sfx, hiss(1.0), arrive, pan=0.0, gain=1.0)
add(sfx, crowd(leave - arrive + 0.6), arrive - 0.2, pan=0.2, gain=0.28)
t, step = leave, 0.45
while t < rail[1]:
    add(sfx, chuff(), t, pan=0.1 + 0.3 * (t - leave) / max(0.1, rail[1] - leave), gain=0.8)
    t += step
    step = max(0.16, step * 0.9)
# the grow shot: a pop per block, traffic, the later train passing (29-34.4 s)
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
add(sfx, wheels(5.0, 5.0, 0.35), 29.2, pan=0.2)
add(sfx, filt(steam_whistle(0.9), "low", 2300), 29.6, pan=-0.3, gain=0.25)
# the province: the gong, the drum roll as the flag goes up (the halyard's ticks), the cheer
add(sfx, gong(66, 3.6, 0.35), province[0] + 0.1, pan=0.0)
flag0 = at(province, 0.18)
flag1 = at(province, 0.68)
t = flag0
while t < flag1:
    add(sfx, drum(130, 70, 0.14, 0.5), t, pan=-0.1, gain=0.1 + 0.12 * (t - flag0) / (flag1 - flag0))
    add(sfx, tick(0.4), t + 0.05, pan=0.2)
    t += 0.11
add(sfx, crowd(province[1] - flag1 + 0.3), flag1 - 0.1, pan=0.0, gain=0.38)
add(sfx, gong(88, 2.6, 0.25), flag1, pan=0.05)
add(sfx, babble(flag0 - province[0], 0.9), province[0] + 0.3, pan=0.2, gain=0.2)
# the market: pushcarts' wheels, voices, clinks of goods, a bicycle bell, the gate's barrier
for j in range(5):
    add(sfx, wheels(1.6, 6.0, 0.35), market[0] + 0.6 + j * 1.1, pan=rng.uniform(-0.5, 0.5))
add(sfx, babble(market[1] - market[0] - 0.4, 1.2), market[0] + 0.2, pan=-0.1, gain=0.26)
t = market[0] + 0.8
while t < market[1] - 0.4:
    add(sfx, filt(clink(), "low", 2300), t, pan=rng.uniform(-0.6, 0.6), gain=0.35)
    t += rng.uniform(0.35, 0.8)
add(sfx, filt(bicycle_bell(), "low", 2300), at(market, 0.4), pan=0.4, gain=0.35)
add(sfx, filt(bicycle_bell(), "low", 2300), at(market, 0.75), pan=-0.3, gain=0.3)
# the ponds at dusk: strollers' feet, voices, the giant rises (rumble), drinks (gurgle) and trumpets (spray)
t = ponds[0] + 0.5
while t < ponds[1] - 0.3:
    add(sfx, footstep(0.14), t, pan=rng.uniform(-0.6, 0.6))
    t += BEAT / 2
add(sfx, babble(ponds[1] - ponds[0], 0.8), ponds[0], pan=0.2, gain=0.18)
rise = ponds[0] + 0.4
add(sfx, filt(pink(int(1.4 * SR)), "low", 260) * env_ar(int(1.4 * SR), 0.6, 0.5) * 0.35, rise, pan=0.1)
add(sfx, filt(rumble(1.5, 1.2), "low", 400), rise + 0.3, pan=0.1, gain=0.5)
add(sfx, slurp(1.2), ponds[0] + 1.9, pan=0.15, gain=0.7)
add(sfx, filt(trumpet(1.5), "low", 2300), ponds[0] + 4.05, pan=0.1, gain=0.85)
add(sfx, splash() * 0.6, ponds[0] + 4.2, pan=0.05)
add(sfx, filt(pink(int(1.2 * SR)), "low", 300) * env_ar(int(1.2 * SR), 0.2, 0.6) * 0.28, 52.6, pan=0.1)  # it sinks
# the end: the prasat lit at night, a temple bell and soft plucks as the lamps come on, lanterns rising
add(sfx, filt(bell(262, 4.0, decay=1.2), "low", 2200), today[0] + 0.3, pan=0.0, gain=0.22)
t = today[0] + 0.6
while t < DUR - 3.5:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.35, 0.7)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise_ = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise_ * 0.18, t0, pan=0.1)
    t_, step = t0, 0.24
    while t_ < t1 - 0.05:
        add(sfx, drum(96, 58, 0.25, 0.6), t_, pan=-0.1, gain=0.07 + 0.13 * (t_ - t0) / (t1 - t0))
        t_ += step
        step = max(0.09, step * 0.85)


order = [hero, prasat, army, village, rail, grow, province, market, ponds, today]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.0
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_sakaeo.wav", music, amb, sfx)
print("wrote public/soundtrack_sakaeo.wav", {"hero": round(hero[0], 2), "ponds": round(ponds[0], 2)})
