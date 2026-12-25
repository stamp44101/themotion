"""Samut Sakhon soundtrack: a central-plains palette (ranat bars, khlui, pi reed, klong and ching) over the Tha Chin's mouth,
under a small sound for everything that appears or moves: the giant raker's rake scraping up his mound of salt and the salt
hissing down; the junks' halyards, the paddles and the porters at บ้านท่าจีน; the royal barge's rowing drum, the oars, the
crack of the prow and the splash, a hush and a gong; the diggers' hoes thudding along the cut and the water running in behind
them; the salt-pan windmills creaking, the rakes scraping, the sea wind; the track laid (spikes knocked in), the first train's
chuff, whistle and brakes, the ferry's putter; the trawlers' diesels and the fish landing's voices; the first cars over the
bridge; the town's pops and traffic; at dusk the fleet's engines heading out, the waves at the mouth, the rake (the cover's
callback), the insects. Ambience is a sequence of places: the bay's swell, the river landing, the canal country, the pans'
sea wind, the station and the town, the harbour, the road, the mouth at dusk. All code (no generated audio); kept under
~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:samutsakhon
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_samutsakhon.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_samutsakhon.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, port, barge, canal, salt, rail, fleet, road, grow, dusk, today = (
    B("hero"), B("port"), B("barge"), B("canal"), B("salt"), B("rail"), B("fleet"), B("road"), B("grow"), B("dusk"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.15  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (G major pentatonic, 90 bpm)
BEAT = 60 / 90
PENTA = [55, 57, 59, 62, 64, 67, 69, 71, 74]
G, C, D, Em, Am = [43, 50, 55, 59], [48, 55, 60, 64], [50, 57, 62, 66], [40, 47, 52, 55], [45, 52, 57, 60]
sections = (
    (0.0, port[0], G, 0.95),
    (port[0], barge[0], C, 0.95),
    (barge[0], canal[0], Em, 1.0),
    (canal[0], salt[0], Am, 0.95),
    (salt[0], rail[0], G, 0.95),
    (rail[0], fleet[0], D, 1.0),
    (fleet[0], road[0], C, 0.95),
    (road[0], grow[0], Em, 0.95),
    (grow[0], dusk[0], D, 1.0),
    (dusk[0], DUR, [43, 50, 55, 59, 62], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.6), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def khlui_line(t0, t1, amp):
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i] - 12, d * 1.1), "low", 2200), t, pan=-0.2, gain=amp)
        t += d


def pi_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i] - 12, d * 1.05), "low", 2100), t, pan=0.2, gain=amp)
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


pi_line(0.2, hero[1], 0.07)
ranat_line(port[0], port[1], 0.1, prob=0.75)
khlui_line(port[0] + 0.4, port[1], 0.05)
pi_line(barge[0], barge[1], 0.06)
klong(barge[0] + 0.2, at(barge, 0.6), 0.1)
ranat_line(canal[0], canal[1], 0.08, prob=0.6)
klong(canal[0] + 0.4, canal[1], 0.06)
khlui_line(salt[0], salt[1], 0.07)
ranat_line(salt[0] + 0.5, salt[1], 0.06, prob=0.5)
ranat_line(rail[0], rail[1], 0.1, prob=0.7)
pi_line(fleet[0], fleet[1], 0.05)
ranat_line(fleet[0] + 0.6, fleet[1], 0.07, prob=0.55)
ranat_line(road[0], road[1], 0.09, prob=0.7)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(dusk[0], DUR - 3.0, 0.13, prob=0.85)
khlui_line(dusk[0], DUR - 3.0, 0.05)
klong(dusk[0] + 0.2, DUR - 3.0, 0.09)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the swell on the shore: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


lap = lambda rate: (0.5 + 0.5 * np.sin(2 * np.pi * rate * TT) ** 2)
# the bay under the cover; the river landing; the canal country (leaves); the pans' sea wind; the station and the town; the
# harbour; the road; the mouth at dusk
add(amb, surf_bed(0.12, 0.09) * on(0, port[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.7) * on(port[0], barge[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (300, 1500)) * on(barge[0], salt[0] + 0.3) * 0.05, 0, pan=-0.3)
add(amb, filt(pink(N), "band", (120, 900)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * TT)) * on(salt[0], rail[0] + 0.3) * 0.11, 0, pan=0.3)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(rail[0], fleet[0] + 0.3) * 0.1, 0)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.9) * on(fleet[0], road[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1960) / 60, 0, 1) * on(road[0], dusk[0] + 0.3) * 0.1, 0)
add(amb, surf_bed(0.13, 0.12) * on(dusk[0], DUR - 1.0), 0, pan=0.4)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.6 if barge[0] < t < canal[1] else 0.35)
    t += rng.exponential(1.5)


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


def paddles(dur, gain=1.0, rate=0.55):
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        k = int(t * SR)
        s = filt(noise(int(0.3 * SR)), "band", (200, 900)) * env_ar(int(0.3 * SR), 0.05, 0.22) * 0.3
        out[k : k + len(s)] += s
        t += rate
    return out * gain


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def longtail(dur, gain=1.0):
    return engine(dur, 62, gain, 13.0)


def rope(dur, gain=1.0):
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        s = tick(0.6)
        k = int(t * SR)
        out[k : k + len(s)] += s
        t += rng.uniform(0.05, 0.09)
    return out * gain


def scrape(dur=0.5, gain=1.0):
    """a wooden salt rake drawn over the crust: a soft gritty hiss that swells and falls"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    grit = filt(noise(n), "band", (400, 2000)) * (0.6 + 0.4 * (rng.random(n) > 0.7))
    return grit * np.sin(np.pi * t / dur) ** 1.5 * 0.2 * gain


def pour(dur, gain=1.0):
    """salt running down the side of a heap"""
    n = int(dur * SR)
    return filt(noise(n), "band", (700, 2300)) * env_ar(n, 0.2, 0.5) * 0.1 * gain


def crack(gain=1.0):
    """a carved prow snapping: a sharp low knock with a splintering tail"""
    knock_ = drum(180, 70, 0.4, 1.0)
    n = len(knock_)
    t = np.arange(n) / SR
    splinter = filt(noise(n), "band", (500, 2200)) * np.exp(-t * 18) * (rng.random(n) > 0.6) * 0.5
    return filt(knock_ + splinter, "low", 2300) * 0.8 * gain


def trickle(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (300, 1400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t) ** 2) * env_ar(n, 0.5, 0.6) * 0.1 * gain


def horn(dur=1.4, f=110, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    return filt(w, "low", 900) * env_ar(n, 0.12, 0.4) * 0.12 * gain


def insects(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) ** 2) * env_ar(n, 1.0, 1.0) * 0.05 * gain


# the cover: the giant rake scrapes up the mound on each stroke (rakeK = sin(4.4 t): a push every ~1.43 s), the salt hisses
# down its flank, a low gong; the giant and the mound sink into the pans
STROKE = 2 * np.pi / 4.4
t = 0.05
while t < 2.7:
    add(sfx, scrape(0.55, 1.0), t, pan=0.25)
    add(sfx, pour(0.7, 0.8), t + 0.35, pan=0.05)
    add(sfx, thud(0.35, 70), t + 0.5, pan=0.25)
    t += STROKE
add(sfx, gong(62, 3.0, 0.28), 1.6, pan=0.0)
add(sfx, filt(whoosh(1.2, 0.5), "low", 1400), 2.6, pan=0.0, gain=0.4)  # sinking away
add(sfx, pour(1.2, 1.2), 2.9, pan=0.0)
# ราว 2091: the junk sails in and its halyards rattle as the sail comes down; paddles; the porters' steps and voices
add(sfx, filt(whoosh(1.4, 0.4), "low", 900), at(port, 0.05), pan=0.3, gain=0.3)
for k in range(3):
    add(sfx, rope(0.8, 0.7), at(port, 0.42) + 0.2 * k, pan=0.3 - 0.15 * k)
add(sfx, paddles(port[1] - port[0] - 0.4, 0.5, 0.7), port[0] + 0.2, pan=-0.3)
t = at(port, 0.15)
while t < port[1] - 0.3:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.3, 0.4))
    t += 0.32
add(sfx, babble(port[1] - port[0] - 0.6, 1.1), port[0] + 0.4, pan=0.1, gain=0.28)
# สาครบุรี raised: a post knocked in for each stockade post as it goes up, the hall's roof beams, a gong for the new town;
# the second junk's halyards as it strikes its sail
for j in range(24):
    ty = tl.t_of(1546.4 + (j / 24) * 2.6 + 0.25)
    if port[0] < ty < port[1]:
        add(sfx, thud(0.32, rng.uniform(120, 160)), ty, pan=rng.uniform(-0.3, 0.3))
        add(sfx, tick(0.4), ty + 0.05, pan=rng.uniform(-0.3, 0.3))
for k in range(3):
    add(sfx, thud(0.3, 100), tl.t_of(1549.2) + 0.25 * k, pan=0.1)
add(sfx, gong(74, 2.2, 0.22), tl.t_of(1550.2), pan=0.0)
for k in range(2):
    add(sfx, rope(0.7, 0.6), at(port, 0.84) + 0.2 * k, pan=0.4)
# ราว 2247: the rowing drum and the oars in time, the crack of the prow on the bough, the splash, a hush, a low gong
t = barge[0] + 0.1
while t < at(barge, 0.6):
    add(sfx, drum(rng.uniform(88, 98), 54, 0.28, 0.8), t, pan=-0.1, gain=0.5)
    add(sfx, paddles(0.4, 0.8, 0.5), t + 0.12, pan=0.2)
    t += BEAT
brk = at(barge, 0.6)
add(sfx, crack(1.0), brk, pan=0.1)
add(sfx, splash() * 0.9, brk + 0.35, pan=0.1)
add(sfx, babble(1.2, 1.4), brk + 0.4, pan=-0.1, gain=0.22)
add(sfx, gong(55, 3.0, 0.26), brk + 0.9, pan=0.0)
# ราว 2248: hoes thud into the bank along the cut, the diggers call, water runs in behind them
t = canal[0] + 0.2
while t < canal[1] - 0.2:
    add(sfx, thud(0.3, rng.uniform(80, 120)), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.35), t + 0.04, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.18, 0.34)
add(sfx, babble(canal[1] - canal[0] - 0.4, 1.2), canal[0] + 0.2, pan=0.0, gain=0.24)
add(sfx, trickle(canal[1] - canal[0], 1.0), canal[0] + 0.2, pan=0.3)
# the salt pans: the windmills creak round, rakes scrape, a heap runs, the salt boats' paddles
t = salt[0]
while t < salt[1]:
    add(sfx, creak(0.6), t, pan=rng.uniform(-0.5, 0.5), gain=0.8)
    t += rng.uniform(0.6, 1.0)
t = salt[0] + 0.3
while t < salt[1] - 0.3:
    add(sfx, scrape(0.45, 0.6), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.35, 0.6)
for j in range(8):
    ty = tl.t_of(1796 + j * 9 + 3)
    if salt[0] < ty < salt[1]:
        add(sfx, pour(0.6, 0.7), ty, pan=rng.uniform(-0.4, 0.4))
add(sfx, paddles(salt[1] - salt[0] - 0.5, 0.35, 0.8), salt[0] + 0.3, pan=-0.5)
# ราว 2447: spikes knocked into the sleepers as the track is laid; the train chuffs in, whistles, brakes; steps to the pier; the
# ferry putters across
t = rail[0] + 0.1
while t < tl.t_of(1904.6):
    add(sfx, tick(0.6), t, pan=0.3)
    add(sfx, thud(0.2, 160), t + 0.03, pan=0.3)
    t += 0.22
arrive = tl.t_of(1904.3)
t = arrive
k = 0
while t < at(rail, 0.86):
    add(sfx, chuff(), t, pan=0.2, gain=0.9)
    t += 0.18 + 0.02 * k
    k += 1
add(sfx, filt(steam_whistle(1.2), "low", 1500), arrive + 0.2, pan=0.2, gain=0.6)
add(sfx, filt(noise(int(1.2 * SR)), "band", (400, 1800)) * env_ar(int(1.2 * SR), 0.1, 0.8) * 0.08, at(rail, 0.84), pan=0.2)
t = at(rail, 0.86)
while t < rail[1] + 0.3:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.26
add(sfx, longtail(rail[1] - at(rail, 0.4), 0.45), at(rail, 0.4), pan=-0.4)
# the fishing fleet: the trawlers' diesels come up the river, voices at the landing, baskets set down, a gull or two
add(sfx, engine(fleet[1] - fleet[0], 40, 0.9, 6.0), fleet[0], pan=0.2)
add(sfx, horn(1.2, 123, 0.7), at(fleet, 0.3), pan=0.3)
add(sfx, babble(fleet[1] - at(fleet, 0.3), 1.3), at(fleet, 0.3), pan=-0.1, gain=0.28)
t = at(fleet, 0.4)
while t < fleet[1] - 0.2:
    add(sfx, thud(0.25, 140), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.3, 0.6)
for k in range(3):
    add(sfx, filt(chirp_bird(), "low", 2000), at(fleet, 0.2 + 0.25 * k), pan=rng.uniform(-0.6, 0.6), gain=0.5)
# 2516: Rama II opens: a ribbon-cutting gong, the first cars over the bridge, a soft horn
add(sfx, gong(82, 2.4, 0.22), road[0] + 0.1, pan=0.0)
for i in range(6):
    add(sfx, engine(1.6, 52 + 4 * i, 0.5, 9.0), at(road, 0.08 + 0.12 * i), pan=-0.6 + 0.24 * i)
add(sfx, horn(0.6, 220, 0.5), at(road, 0.55), pan=0.2)
# the grow shot: a pop per block, the traffic thickening
t = at(grow, 0.05)
while t < grow[1]:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.18, grow[0], pan=-0.3)
# the mouth at dusk: the raker's strokes (the cover's callback), salt running, the fleet heading out, insects, a bell
t = dusk[0] + 0.3
while t < DUR - 0.6:
    add(sfx, scrape(0.5, 0.7), t, pan=0.25)
    add(sfx, pour(0.5, 0.5), t + 0.3, pan=0.2)
    t += STROKE
add(sfx, engine(DUR - dusk[0] - 0.2, 42, 0.7, 5.0), dusk[0] + 0.2, pan=-0.4)
add(sfx, horn(1.4, 110, 0.6), at(dusk, 0.5), pan=-0.4)
add(sfx, insects(DUR - at(dusk, 0.3), 1.0), at(dusk, 0.3), pan=0.0)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(dusk, 0.3), pan=0.0, gain=0.12)
add(sfx, babble(today[1] - dusk[0], 0.9), dusk[0] + 0.6, pan=0.3, gain=0.16)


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


order = [port, barge, canal, salt, rail, fleet, road, grow, dusk]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([98, 131, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 4.7
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_samutsakhon.wav", music, amb, sfx)
print("wrote public/soundtrack_samutsakhon.wav", {"hero": round(hero[0], 2), "dusk": round(dusk[0], 2)})
