"""Chumphon soundtrack: a southern Thai palette (the pi's reed line, klong thap and ching of the nora, a mong gong, ranat bars
for the modern town) over the gulf, under a small sound for everything that appears or moves: the giant ร.ล.ชุมพร's engines
and horn under the cover; feet, tent pegs and an elephant at the muster on the Tha Taphao; war drums, oars and elephants in
2328 (no gunfire: §3.6a); an ox cart's creak and posts knocked in as the town moves to the river; rails spiked from both
ends and the first train's chuff, whistle and brakes in 2459; the launch's engine, the surf and a slow gong as the flag is
lowered at หาดทรายรี; landing craft and boots and a drum at the bridge in 2484; the town's pops and traffic; trawlers'
engines, a ferry horn and gulls at ปากน้ำ; the shrine's crowd and firecrackers; the squid boats' generators at dusk.
Ambience is a sequence of places: the open gulf, the river camp, the town's birds, the beach at Sai Ri, the bridge's khlong,
the harbour, the evening beach. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/chumphon/timeline.ts out/timeline_chumphon.json
      python3 scripts/soundtrack_chumphon.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_chumphon.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_chumphon.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, muster, war, town, rail, prince, landing, grow, trade, payoff, today = (
    B("hero"), B("muster"), B("war"), B("town"), B("rail"), B("prince"), B("landing"), B("grow"), B("trade"), B("payoff"),
    B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.4  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (A minor pentatonic, 100 bpm)
BEAT = 60 / 100
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, F, C, G, Dm, E = [45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [40, 47, 52, 56]
sections = (
    (0.0, muster[0], Am, 0.9),
    (muster[0], war[0], Dm, 0.9),
    (war[0], town[0], E, 1.0),
    (town[0], rail[0], C, 0.95),
    (rail[0], prince[0], G, 1.0),
    (prince[0], landing[0], Am, 0.85),
    (landing[0], grow[0], Dm, 0.95),
    (grow[0], trade[0], F, 1.0),
    (trade[0], payoff[0], C, 1.0),
    (payoff[0], DUR, [45, 52, 57, 60, 64], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)


def pi_line(t0, t1, amp, start=4):
    """the nora's pi: a reedy line that turns on the pentatonic"""
    t = t0
    i = start
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2, 1]), 0, len(PENTA) - 1))
        add(music, filt(pi_reed(PENTA[i] - 12, d * 1.05), "low", 2100), t, pan=0.2, gain=amp)
        t += d


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.6), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def thap(t0, t1, gain):
    """klong thap and ching: the nora's quick goblet-drum pattern"""
    pat = [1.0, 0, 0.6, 0.5, 0.9, 0, 0.6, 0.3]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(150, 175), 70, 0.16, 0.6), t, pan=-0.2, gain=gain * g)
        if k % 4 == 0:
            add(music, drum(rng.uniform(80, 92), 48, 0.3, 0.8), t, pan=0.1, gain=gain * 0.8)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


pi_line(0.3, hero[1], 0.05)
pi_line(muster[0], muster[1], 0.05)
thap(muster[0] + 0.6, muster[1], 0.06)
pi_line(war[0], war[1], 0.06, start=5)
thap(war[0], war[1], 0.1)
ranat_line(town[0], town[1], 0.08, prob=0.55)
ranat_line(rail[0], rail[1], 0.1, prob=0.7)
thap(rail[0] + 0.5, rail[1], 0.06)
pi_line(prince[0], prince[1], 0.05, start=3)
pi_line(landing[0], landing[1], 0.05)
thap(landing[0] + 0.2, landing[1], 0.08)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
thap(grow[0] + 1.0, grow[1], 0.07)
ranat_line(trade[0], trade[1], 0.1, prob=0.7)
pi_line(payoff[0], DUR - 3.0, 0.05)
ranat_line(payoff[0], DUR - 3.0, 0.12, prob=0.85)
thap(payoff[0] + 0.2, DUR - 3.0, 0.09)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """waves on a beach: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 900)) * sw * gain


def river_bed(gain):
    """a slow river under trees: a low, even burble"""
    return filt(pink(N), "band", (120, 600)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.31 * TT)) * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the open gulf under the cover; the river camp and the war on the Tha Taphao; the town; หาดทรายรี; the khlong at the
# bridge; the harbour at ปากน้ำ; the evening beach; the town bed from the 1950s
add(amb, surf_bed(0.12, 0.09) * on(0, muster[0] + 0.5), 0, pan=0.3)
add(amb, river_bed(0.11) * on(muster[0], rail[0] + 0.3), 0, pan=-0.2)
add(amb, surf_bed(0.15, 0.12) * on(prince[0], landing[0] + 0.3), 0, pan=0.4)
add(amb, river_bed(0.09) * on(landing[0], grow[0] + 0.3), 0, pan=0.1)
add(amb, surf_bed(0.1, 0.1) * on(trade[0], payoff[0] + 0.3), 0, pan=0.3)
add(amb, surf_bed(0.12, 0.08) * on(payoff[0], DUR - 1.0), 0, pan=0.4)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * on(grow[0], trade[0] + 0.5) * 0.14, 0)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if Y[i] < 1950 else 0.35)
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


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def oars(dur, gain=1.0, every=0.85):
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        k = int(t * SR)
        s = filt(noise(int(0.3 * SR)), "band", (200, 900)) * env_ar(int(0.3 * SR), 0.05, 0.22) * 0.3
        out[k : k + len(s)] += s
        t += every
    return out * gain


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def ship_horn(dur, f=82, gain=1.0):
    """a warship's horn: two low reedy partials with a slow swell"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.25 * np.sin(2 * np.pi * f * 2 * t)
    return filt(tone, "low", 900) * env_ar(n, 0.25, 0.6) * 0.18 * gain


def cart_creak(dur, gain=1.0):
    """an ox cart's wooden axle turning: a creak on every half turn, with soft hoof falls"""
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        c = filt(creak(0.35), "low", 1600) * 0.35
        k = int(t * SR)
        out[k : k + len(c)] += c
        t += 0.7
    t = 0.2
    while t < dur:
        h = thud(0.18, 150)
        k = int(t * SR)
        out[k : k + len(h)] += h
        t += 0.45
    return out * gain


# the cover: the giant ship's engines, its horn, the bow wave; the horn again as it steams out (~2.6 s)
add(sfx, engine(3.6, 40, 1.0, 5.0), 0.0, pan=0.1)
add(sfx, ship_horn(1.4, 78), 0.4, pan=0.2)
add(sfx, filt(whoosh(1.4, 0.6), "low", 1200), 0.6, pan=0.3, gain=0.35)
add(sfx, ship_horn(1.0, 78, 0.7), 2.1, pan=0.2)
add(sfx, gong(70, 3.0, 0.25), 2.6, pan=0.0)
# the muster: columns of feet from the north and east, tent pegs knocked in, an elephant, a drum calling the levies
t = muster[0] + 0.4
while t < muster[1] - 0.3:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.5, 0.5))
    t += 0.26
for k in range(8):
    add(sfx, thud(0.3, rng.uniform(110, 140)), at(muster, 0.25 + 0.07 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, filt(trumpet_elephant(), "low", 2000), at(muster, 0.35), pan=0.4, gain=0.35)
add(sfx, filt(trumpet_elephant(), "low", 2000), at(muster, 0.75), pan=-0.3, gain=0.3)
add(sfx, drum(72, 50, 0.6, 0.5), muster[0] + 0.2, pan=0.0)
add(sfx, babble(muster[1] - muster[0] - 1.5, 0.7), muster[0] + 1.0, pan=0.1, gain=0.18)
# 2328: the Wang Na's oars coming up the river, the Burmese column's feet and elephants from the west, war drums,
# the Siamese line forming, the Burmese turning back (no gunfire)
add(sfx, oars(at(war, 0.4) - war[0], 0.9, 0.6), war[0] + 0.2, pan=0.3)
t = at(war, 0.35)
while t < war[1] - 0.2:
    add(sfx, footstep(0.35), t, pan=-0.5 + rng.uniform(-0.1, 0.1))
    t += 0.22
add(sfx, filt(trumpet_elephant(), "low", 2000), at(war, 0.45), pan=-0.5, gain=0.4)
add(sfx, filt(trumpet_elephant(), "low", 2000), at(war, 0.8), pan=-0.6, gain=0.3)
t = at(war, 0.3)
while t < at(war, 0.8):
    add(sfx, drum(64, 46, 0.4, 0.6), t, pan=0.2, gain=0.5)
    t += BEAT
add(sfx, crowd(at(war, 0.85) - at(war, 0.4)), at(war, 0.4), pan=-0.1, gain=0.12)
add(sfx, gong(66, 3.0, 0.25), at(war, 0.82), pan=0.0)
# the town: settlers' feet and an ox cart down the road, posts knocked in as the houses and the seat go up
add(sfx, cart_creak(town[1] - town[0] - 0.6), town[0] + 0.3, pan=-0.2, gain=0.7)
t = town[0] + 0.3
while t < town[1] - 0.3:
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.34
for k in range(10):
    add(sfx, thud(0.28, rng.uniform(100, 140)), at(town, 0.3 + 0.06 * k), pan=rng.uniform(-0.5, 0.5))
    add(sfx, filt(clink(), "low", 2000), at(town, 0.32 + 0.06 * k), pan=rng.uniform(-0.4, 0.4), gain=0.2)
add(sfx, babble(town[1] - town[0] - 1.5, 0.8), town[0] + 1.0, pan=0.1, gain=0.18)
# the boats tie up at the landing (a knock of hull on post, a rope), and a hammer at each house as it goes up
for k in range(3):
    add(sfx, thud(0.3, 95), at(town, 0.62 + 0.06 * k), pan=-0.4)
    add(sfx, filt(creak(0.4), "low", 1500) * 0.25, at(town, 0.64 + 0.06 * k), pan=-0.4)
for j in range(5):
    t = at(town, 0.14 + 0.11 * j)
    for m in range(5):
        add(sfx, filt(clink(), "low", 1900), t + m * 0.18, pan=rng.uniform(-0.3, 0.5), gain=0.22)
# the railway: rails spiked from both edges toward the station, the first train's chuff, whistle and brakes
t = rail[0] + 0.3
k = 0
while t < at(rail, 0.62):
    add(sfx, thud(0.25, 120), t, pan=-0.5 if k % 2 else 0.5)
    add(sfx, filt(clink(), "low", 2200), t + 0.06, pan=-0.5 if k % 2 else 0.5, gain=0.4)
    t += 0.2
    k += 1
add(sfx, gong(88, 2.4, 0.2), at(rail, 0.62), pan=0.0)  # the rails meet
t = at(rail, 0.6)
k = 0
while t < at(rail, 0.9):
    add(sfx, filt(chuff(), "low", 1800), t, pan=-0.3, gain=0.4 * (1.0 - 0.6 * k / 14))
    t += 0.26 + 0.025 * k
    k += 1
add(sfx, filt(steam_whistle(1.2), "low", 1900), at(rail, 0.63), pan=-0.3, gain=0.3)
add(sfx, filt(noise(int(0.8 * SR)), "band", (300, 1200)) * env_ar(int(0.8 * SR), 0.05, 0.6) * 0.12, at(rail, 0.88), pan=0.0)
# หาดทรายรี 2466: the launch's engine and the surf, the party's feet up the sand, the flag lowered, a slow gong
add(sfx, engine(at(prince, 0.6) - prince[0], 52, 0.7, 9.0), prince[0], pan=0.3)
for k in range(3):
    add(sfx, splash() * 0.3, at(prince, 0.55 + 0.04 * k), pan=0.2 - 0.15 * k)
t = at(prince, 0.6)
while t < at(prince, 0.88):
    add(sfx, footstep(0.25), t, pan=0.1 + rng.uniform(-0.1, 0.1))
    t += 0.36
add(sfx, filt(creak(1.0), "low", 1500) * 0.3, at(prince, 0.8), pan=0.2)  # the halyard
add(sfx, gong(62, 3.4, 0.3), at(prince, 0.82), pan=0.0)
add(sfx, filt(bell(330, 2.6, decay=1.8), "low", 2200), at(prince, 0.9), pan=-0.1, gain=0.12)
# 8 Dec 2484: landing craft in the dawn, boots on the road from the south, the cadets' line, a drum; the white flag
add(sfx, engine(at(landing, 0.4) - landing[0], 44, 0.9), landing[0], pan=0.4)
t = at(landing, 0.05)
while t < at(landing, 0.7):
    add(sfx, footstep(0.4), t, pan=0.4 + rng.uniform(-0.1, 0.1))
    t += 0.22
t = at(landing, 0.12)
while t < at(landing, 0.5):
    add(sfx, footstep(0.35), t, pan=-0.3 + rng.uniform(-0.1, 0.1))
    t += 0.3
for k in range(4):
    add(sfx, drum(58, 44, 0.7, 0.5), at(landing, 0.35 + 0.1 * k), pan=0.0, gain=0.6)
add(sfx, filt(whoosh(1.0, 0.4), "low", 1200), at(landing, 0.78), pan=0.1, gain=0.3)  # the white flag
add(sfx, gong(70, 3.0, 0.25), at(landing, 0.82), pan=0.0)
# the grow shot: a pop per block, traffic, a passing train
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22,
    grow[0], pan=-0.3)
add(sfx, engine(3.0, 60, 0.6, 12.0), at(grow, 0.35), pan=-0.5)
add(sfx, filt(steam_whistle(0.8), "low", 1600), at(grow, 0.4), pan=-0.5, gain=0.15)
# ปากน้ำ: the trawlers' engines coming in, ropes thrown, the Ko Tao ferry's horn as it goes out, gulls
for k in range(3):
    add(sfx, engine(2.4, 50 + 4 * k, 0.6, 6.0 + k), at(trade, 0.05 + 0.12 * k), pan=0.4 - 0.2 * k)
    add(sfx, thud(0.25, 130), at(trade, 0.6 + 0.08 * k), pan=0.3 - 0.2 * k)
add(sfx, ship_horn(1.2, 110, 0.7), at(trade, 0.3), pan=0.5)
add(sfx, filt(whoosh(1.6, 0.5), "low", 1200), at(trade, 0.4), pan=0.5, gain=0.25)  # the ferry's wake
for k in range(4):
    add(sfx, filt(chirp_bird(), "low", 2000), at(trade, 0.15 + 0.2 * k), pan=rng.uniform(-0.6, 0.6), gain=0.5)
add(sfx, babble(trade[1] - trade[0] - 1.0, 0.8), trade[0] + 0.5, pan=-0.2, gain=0.15)
# the shrine: the ship raised on the beach (a creak and a thud), the visitors' crowd and feet, firecrackers, a bell
add(sfx, filt(creak(1.2), "low", 1500) * 0.35, at(payoff, 0.05), pan=0.3)
add(sfx, thud(0.4, 70), at(payoff, 0.22), pan=0.3)
add(sfx, babble(today[1] - payoff[0], 1.1), payoff[0] + 0.5, pan=0.2, gain=0.28)
add(sfx, crowd(today[1] - payoff[0]), payoff[0] + 0.6, pan=-0.2, gain=0.16)
t = payoff[0] + 0.8
while t < today[1]:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT
for k in range(3):
    add(sfx, filt(crackle(1.4), "low", 2200), at(payoff, 0.45 + 0.12 * k), pan=rng.uniform(-0.4, 0.4), gain=0.25)
add(sfx, filt(bell(392, 2.6, decay=1.6), "low", 2300), at(payoff, 0.3), pan=0.0, gain=0.14)
add(sfx, gong(74, 3.0, 0.25), at(payoff, 0.7), pan=0.0)
# dusk: the squid boats' generators far out on the gulf
n = int((DUR - today[0]) * SR)
add(sfx, filt(pink(n), "low", 180) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * np.arange(n) / SR)) * env_ar(n, 1.5, 2.0) * 0.12,
    today[0], pan=0.5)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.18, t0, pan=0.1)
    t, step = t0, 0.24
    while t < t1 - 0.05:
        add(sfx, drum(150, 70, 0.18, 0.6), t, pan=-0.1, gain=0.07 + 0.13 * (t - t0) / (t1 - t0))
        t += step
        step = max(0.09, step * 0.85)


order = [hero, muster, war, town, rail, prince, landing, grow, trade, payoff, today]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.18), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.25)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.9
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_chumphon.wav", music, amb, sfx)
print("wrote public/soundtrack_chumphon.wav", {"hero": round(hero[0], 2), "payoff": round(payoff[0], 2)})
