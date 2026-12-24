"""Ranong soundtrack: a southern Andaman palette with a Hokkien colour (plucked zither lines, ranat bars, khlui, small gongs
and ching) over the estuary, under a small sound for everything that appears or moves: the giant miner's pan swirling and the
water sloshing off it, his footfall as he sinks; the miners' steps, picks and pans in the creek; the governor's drums, gong and
parasol procession; the shophouses' posts knocked in, coolies' poles creaking, ingots clinking into the tin boats; Rama V's
procession with drums, the crowd and a conch-like reed; the hot spring's bubbling and hiss, the bathers' voices; the town's
pops, traffic, the trawlers' engines and the longtails crossing to Kawthaung; the mangrove's birds, crabs' clicks and the
visitors' longtail; then rain on the roofs, thunder far off, the trawlers' engines going out at dusk and the giant's pan again
(the cover's callback). Ambience is a sequence of places: the estuary, the creek valley, the town street, the hill, the spring,
the port, the mangrove, the rain. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:ranong
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_ranong.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_ranong.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, mines, governor, trade, royal, spring, grow, mangrove, rain, today = (
    B("hero"), B("mines"), B("governor"), B("trade"), B("royal"), B("spring"), B("grow"), B("mangrove"), B("rain"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.3  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 88 bpm)
BEAT = 60 / 88
PENTA = [50, 52, 54, 57, 59, 62, 64, 66, 69]
D, G, A, Bm, Em = [38, 45, 50, 54], [43, 50, 55, 59], [45, 52, 57, 61], [47, 54, 59, 62], [40, 47, 52, 55]
sections = (
    (0.0, mines[0], D, 0.95),
    (mines[0], governor[0], Bm, 1.0),
    (governor[0], trade[0], G, 0.95),
    (trade[0], royal[0], D, 1.0),
    (royal[0], spring[0], A, 1.0),
    (spring[0], grow[0], Em, 0.9),
    (grow[0], mangrove[0], G, 1.0),
    (mangrove[0], rain[0], Bm, 0.95),
    (rain[0], DUR, [38, 45, 50, 54, 57], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)


def zither_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """a plucked zither (the Hokkien colour): pentatonic steps with a little grace note now and then"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 0.9), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
            if rng.random() < 0.2 and i + 1 < len(PENTA):
                add(music, filt(pluck(PENTA[i + 1], 0.4), "low", 2200), t - 0.06, pan=0.1, gain=amp * 0.5)
        t += step


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i] + 12, 0.6), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def khlui_line(t0, t1, amp):
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i], d * 1.1), "low", 2200), t, pan=-0.2, gain=amp)
        t += d


def pi_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i], d * 1.05), "low", 2100), t, pan=0.2, gain=amp)
        t += d


def klong(t0, t1, gain):
    pat = [1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(105, 125), 58, 0.22, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


zither_line(0.2, hero[1], 0.09, prob=0.6)
zither_line(mines[0], mines[1], 0.1, prob=0.75)
khlui_line(mines[0] + 0.5, mines[1], 0.05)
klong(governor[0] + 0.2, governor[1], 0.1)
pi_line(governor[0], governor[1], 0.06)
zither_line(trade[0], trade[1], 0.11, prob=0.8)
ranat_line(trade[0] + 0.5, trade[1], 0.06, prob=0.5)
klong(royal[0] + 0.1, royal[1], 0.11)
pi_line(royal[0], royal[1], 0.07)
ranat_line(royal[0], royal[1], 0.08, prob=0.7)
khlui_line(spring[0], spring[1], 0.07)
zither_line(spring[0] + 0.4, spring[1], 0.06, prob=0.45)
ranat_line(grow[0], grow[1], 0.11, prob=0.8)
klong(grow[0] + 1.0, grow[1], 0.08)
khlui_line(mangrove[0], mangrove[1], 0.07)
zither_line(mangrove[0], mangrove[1], 0.07, prob=0.5)
zither_line(rain[0], DUR - 3.0, 0.12, prob=0.85)
khlui_line(rain[0], DUR - 3.0, 0.05)
klong(rain[0] + 0.2, DUR - 3.0, 0.09)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the estuary's swell: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


lap = lambda rate: (0.5 + 0.5 * np.sin(2 * np.pi * rate * TT) ** 2)
# the estuary under the cover; the creek valley (running water); the town street (wind in the trees); the hill; the spring
# (bubbling); the port (lapping, gulls of engines); the mangrove (lapping, insects); the rain
add(amb, surf_bed(0.12, 0.09) * on(0, mines[0] + 0.5), 0, pan=-0.3)
add(amb, filt(pink(N), "band", (300, 1600)) * lap(1.3) * on(mines[0], governor[0] + 0.3) * 0.07, 0, pan=0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(governor[0], spring[0] + 0.3) * 0.1, 0)
add(amb, filt(pink(N), "band", (200, 900)) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 2.3 * TT))) * on(spring[0], grow[0] + 0.3) * 0.08, 0, pan=0.1)
add(amb, surf_bed(0.1, 0.12) * on(grow[0], mangrove[0] + 0.3), 0, pan=-0.2)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.6) * on(mangrove[0], rain[0] + 0.3) * 0.1, 0, pan=-0.3)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1960) / 60, 0, 1) * on(grow[0], mangrove[0] + 0.3) * 0.1, 0)
# the rain: a broad soft hiss that swells in over 1.5 s with the picture's rain, drops on the roofs on top
rain_env = np.clip((TT - 47.3) / 1.5, 0, 1) * (1 - np.clip((TT - (DUR - 0.8)) / 0.8, 0, 1))
add(amb, filt(noise(N), "band", (400, 2200)) * rain_env * 0.11, 0, pan=0.0)
add(amb, filt(pink(N), "band", (120, 600)) * rain_env * 0.08, 0, pan=0.0)
t = 0.3
while t < 46.5:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if mangrove[0] < t < mangrove[1] else 0.4)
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


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def longtail(dur, gain=1.0):
    """a longtail's car engine on its long shaft: a raspy putter"""
    return engine(dur, 62, gain, 13.0)


def slosh(dur, gain=1.0, rate=2.2):
    """water swirling round a pan: a soft band of noise circling at the swirl's rate"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (250, 1200)) * (0.35 + 0.65 * np.sin(np.pi * rate * t) ** 2) * env_ar(n, 0.2, 0.4) * 0.2 * gain


def pick(gain=1.0):
    """a pick into gravel: a dull knock with a short grit tail"""
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    out = filt(noise(n), "band", (400, 1800)) * np.exp(-t * 40) * 0.4
    d = filt(drum(150, 90, 0.1, 0.5), "low", 900)[:n]
    out[: len(d)] += d
    return out * gain


def bubble(gain=1.0):
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    f = rng.uniform(260, 520)
    return np.sin(2 * np.pi * np.cumsum(f * (1 + 2.5 * t / 0.09)) / SR) * np.sin(np.pi * t / 0.09) * 0.12 * gain


def thunder(gain=1.0):
    """far thunder: a long low rumble, no crack"""
    n = int(3.0 * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "low", 160) * (np.exp(-t * 1.2) * (1 - np.exp(-t * 6))) * 0.5 * gain


def drop(gain=1.0):
    n = int(0.04 * SR)
    return filt(noise(n), "band", (700, 2100)) * np.exp(-np.arange(n) / SR * 140) * 0.25 * gain


def insects(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) ** 2) * env_ar(n, 1.0, 1.0) * 0.05 * gain


# the cover: the giant's pan swirls and the water sloshes off it, a stone of ore rattles in it, a low gong; he sinks away
add(sfx, slosh(3.2, 1.2, 2.2 * 1.6), 0.1, pan=0.2)
for k in range(5):
    add(sfx, tick(0.8), 0.35 + k * 0.55 + rng.uniform(0, 0.1), pan=0.2)
add(sfx, splash() * 0.5, 1.6, pan=0.25)
add(sfx, gong(62, 3.0, 0.26), 1.9, pan=0.0)
add(sfx, filt(whoosh(1.1, 0.5), "low", 1400), 3.2, pan=0.1, gain=0.4)  # the giant sinks away
add(sfx, thud(0.7, 55), 4.2, pan=0.1)
# 2387: the miners' steps up the trail, picks into the pits, pans in the creek
t = at(mines, 0.05)
while t < at(mines, 0.75):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.24
t = at(mines, 0.45)
while t < mines[1]:
    add(sfx, pick(rng.uniform(0.4, 0.7)), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.45)
add(sfx, slosh(at(mines, 1) - at(mines, 0.3), 0.6, 2.0), at(mines, 0.3), pan=-0.3)
add(sfx, babble(2.0, 0.8), at(mines, 0.6), pan=0.1, gain=0.2)
# the flume's running water and the wheel's creak at its head; the porters' steps back down the trail
n = int((mines[1] - mines[0]) * SR)
add(sfx, filt(noise(n), "band", (400, 1500)) * env_ar(n, 1.0, 0.8) * 0.05, mines[0] + 0.3, pan=0.3)
t = at(mines, 0.1)
while t < mines[1]:
    add(sfx, filt(creak(0.5), "low", 1600), t, pan=0.4, gain=0.18)
    t += 4.5 / 1.4  # one creak a turn of the wheel
t = at(mines, 0.4)
while t < mines[1]:
    add(sfx, footstep(0.22), t, pan=-0.3)
    t += 0.3
# ราว 2397: the governor's procession: drums, steps, the parasol bearers, a gong as he reaches the residence
t = at(governor, 0.05)
while t < at(governor, 0.8):
    add(sfx, drum(rng.uniform(85, 100), 54, 0.28, 0.8), t, pan=-0.2, gain=0.45)
    add(sfx, footstep(0.3), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, crowd(governor[1] - at(governor, 0.3)), at(governor, 0.3), pan=0.1, gain=0.16)
add(sfx, gong(74, 2.6, 0.24), at(governor, 0.82), pan=0.0)
# the flag rope as the banner goes up the pole
t = at(governor, 0.55)
while t < at(governor, 0.85):
    add(sfx, tick(0.5), t, pan=0.2)
    t += rng.uniform(0.05, 0.09)
# the tin town: a post knocked in for each shophouse as it goes up (on the year it appears), the coolies' poles creak, ingots
# clink into the boats, the street's voices
shops = 16
for j in range(shops):
    ty = tl.t_of(1858 + (j / shops) * 24 + 2)
    if trade[0] - 0.6 < ty < trade[1]:
        add(sfx, thud(0.3, rng.uniform(120, 170)), ty, pan=rng.uniform(-0.5, 0.5))
        add(sfx, tick(0.5), ty + 0.08, pan=rng.uniform(-0.5, 0.5))
t = at(trade, 0.1)
while t < trade[1] - 0.3:
    add(sfx, filt(creak(), "low", 1800), t, pan=rng.uniform(-0.4, 0.4), gain=0.25)
    add(sfx, filt(clink(), "low", 2300), t + 0.4, pan=-0.3, gain=0.3)
    t += rng.uniform(0.7, 1.1)
add(sfx, babble(trade[1] - trade[0] - 0.6, 1.1), trade[0] + 0.4, pan=0.1, gain=0.26)
# 2433: Rama V's procession: drums and the reed, the crowd lining the road, steps; a gong as the pavilion is reached
t = at(royal, 0.05)
while t < at(royal, 0.8):
    add(sfx, drum(rng.uniform(90, 110), 56, 0.25, 0.7), t, pan=-0.2, gain=0.45)
    add(sfx, footstep(0.3), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, crowd(royal[1] - at(royal, 0.15)), at(royal, 0.15), pan=0.1, gain=0.22)
add(sfx, gong(70, 2.8, 0.26), at(royal, 0.8), pan=0.0)
add(sfx, thud(0.4, 130), at(royal, 0.05), pan=0.2)  # the pavilion's posts
add(sfx, thud(0.4, 150), at(royal, 0.1), pan=-0.2)
# 2510: the hot spring bubbling and hissing, the bathers' voices and splashes
n = int((spring[1] - spring[0]) * SR)
add(sfx, filt(noise(n), "band", (300, 1400)) * env_ar(n, 0.8, 0.8) * 0.06, spring[0], pan=0.1)
t = spring[0]
while t < spring[1]:
    add(sfx, bubble(rng.uniform(0.6, 1.0)), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.exponential(0.09)
add(sfx, babble(spring[1] - spring[0] - 0.8, 0.9), spring[0] + 0.5, pan=-0.2, gain=0.22)
for k in range(4):
    add(sfx, splash() * 0.25, at(spring, 0.2 + 0.18 * k), pan=rng.uniform(-0.4, 0.4))
# the grow shot: a pop per block, traffic, the trawlers' engines, a longtail crossing to Kawthaung
t = at(grow, 0.05)
while t < grow[1]:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.16, grow[0], pan=-0.3)
add(sfx, engine(grow[1] - grow[0], 42, 0.6, 3.0), grow[0], pan=-0.4)
add(sfx, longtail(3.0, 0.5), at(grow, 0.4), pan=-0.5)
# 2540: the mangrove: the visitors' longtail, birds, crabs clicking in the mud
add(sfx, longtail(mangrove[1] - mangrove[0], 0.6), mangrove[0], pan=0.2)
t = mangrove[0]
while t < mangrove[1]:
    add(sfx, tick(0.4), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.3)
for k in range(5):
    add(sfx, filt(chirp_bird(), "low", 2200), at(mangrove, 0.1 + 0.18 * k), pan=rng.uniform(-0.6, 0.6), gain=0.6)
# the rain: drops on the roofs, far thunder, the trawlers' engines going out at dusk, umbrellas' voices at the spring; the
# giant's pan swirls again (the cover's callback) with a low gong
t = 47.6
while t < DUR - 1.0:
    add(sfx, drop(rng.uniform(0.4, 1.0)), t, pan=rng.uniform(-0.8, 0.8))
    t += rng.exponential(0.05)
add(sfx, thunder(0.8), at(rain, 0.15), pan=-0.4)
add(sfx, thunder(0.6), at(rain, 0.7), pan=0.4)
for k in range(3):
    add(sfx, engine(3.0, 44 + 4 * k, 0.5, 3.0 + k), at(rain, 0.05) + k * 0.9, pan=-0.3 + 0.2 * k)
add(sfx, babble(2.0, 0.8), at(rain, 0.35), pan=0.2, gain=0.18)
add(sfx, filt(whoosh(1.4, 0.6), "low", 1400), 51.3, pan=0.1, gain=0.45)  # he rises
add(sfx, slosh(DUR - 52.4, 1.0, 2.2 * 1.6), 52.4, pan=0.1)
add(sfx, gong(62, 3.4, 0.28), 53.0, pan=0.0)
add(sfx, insects(DUR - at(rain, 0.5), 0.8), at(rain, 0.5), pan=0.0)
add(sfx, filt(bell(440, 2.6, decay=1.6), "low", 2300), today[0], pan=0.0, gain=0.12)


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


order = [mines, governor, trade, royal, spring, grow, mangrove, rain]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([98, 131, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.4
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_ranong.wav", music, amb, sfx)
print("wrote public/soundtrack_ranong.wav", {"hero": round(hero[0], 2), "rain": round(rain[0], 2)})
