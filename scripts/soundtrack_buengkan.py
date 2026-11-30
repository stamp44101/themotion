"""Bueng Kan soundtrack: the Isan-Lao palette of Nong Khai next door (the khaen's chords, the phin, the pong lang played as
wooden bars, a klong and ching) under a small sound for everything that appears or moves: a plank knocked onto its posts for
each step of Phu Tok's walkway on the cover and a temple bell as the sala goes up on the top; paddles, feet and voices as the
bank is settled; the district's boat drums and paddles, a gong as the office and the flag go up; the ferries' paddles and
the market's voices; feet and a hoe for the first rubber; the walkway's planks again with the crew's voices; the town's pops
and the rubber's rustle; the parade's drums, the crowd and the confetti pops; the bridge's spans knocked in from both banks,
a bell as they meet, then traffic and fireworks at the end. The Mekong's water runs under it all. All code (no generated
audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/buengkan/timeline.ts out/timeline_buengkan.json
      python3 scripts/soundtrack_buengkan.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_buengkan.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_buengkan.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, settle, move, trade, rubber, phutok, grow, province, bridge, today = (
    B("hero"), B("settle"), B("move"), B("trade"), B("rubber"), B("phutok"), B("grow"), B("province"), B("bridge"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.8  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below
# the cover's walkway (src/cities/buengkan/actors.ts coverFront): half way at 0 s, at the top by 2.4 s; the sala ~2.4 s
WALK_END = 2.4

# ---------------------------------------------------------------- score (A minor pentatonic, lai yai feel, 100 bpm)
BEAT = 60 / 100
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, Em = [45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [52, 59, 64, 67]
sections = (
    (0.0, settle[0], Am, 1.0),
    (settle[0], move[0], Am, 1.0),
    (move[0], trade[0], C, 1.0),
    (trade[0], rubber[0], G, 0.95),
    (rubber[0], phutok[0], Dm, 0.9),
    (phutok[0], grow[0], Em, 0.95),
    (grow[0], province[0], C, 1.0),
    (province[0], bridge[0], G, 1.0),
    (bridge[0], DUR, [45, 52, 57, 60, 64], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, filt(khaen(notes, t1 - t0 + 0.6, bright=2000), "low", 2300), t0, gain=0.13 * lvl)
    add(music, pad(notes[:3], t1 - t0 + 0.6, bright=1400), t0, gain=0.07 * lvl)


def wood_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the pong lang: running pentatonic on wooden bars"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.5), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def phin_line(t0, t1, amp):
    t = t0
    i = 3
    while t < t1 - 0.3:
        d = BEAT * rng.choice([0.5, 0.5, 1])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pluck(PENTA[i] - 12, 1.2, bright=0.8), "low", 2100), t, pan=0.25, gain=amp)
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



phin_line(0.4, hero[1], 0.07)
phin_line(settle[0], settle[1], 0.07)
klong(move[0], move[1], 0.12)
wood_line(move[0] + 0.5, move[1], 0.06, prob=0.5)
wood_line(trade[0], trade[1], 0.08, prob=0.6)
phin_line(rubber[0], rubber[1], 0.06)
wood_line(phutok[0], phutok[1], 0.08, prob=0.55)
phin_line(phutok[0], phutok[1], 0.05)
wood_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
klong(province[0], province[1], 0.12)
wood_line(province[0], province[1], 0.1, prob=0.8)
wood_line(bridge[0], DUR - 3.0, 0.12, prob=0.8)
phin_line(bridge[0], DUR - 3.0, 0.06)
klong(at(bridge, 0.5), DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
# the Mekong's broad water under the bank shots; the paddy wind on the cover and the grow shot; the town bed from the 1950s
river_on = 0.5 + 0.5 * np.clip((TT - settle[0]) / 1.5, 0, 1) * (1 - 0.7 * np.clip((TT - rubber[0]) / 1.5, 0, 1) * (1 - np.clip((TT - bridge[0]) / 1.5, 0, 1)))
add(amb, filt(pink(N), "band", (110, 650)) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.11 * TT)) * river_on * 0.1, 0)
wind_on = 1 - np.clip((TT - settle[0]) / 2.0, 0, 1) + np.clip((TT - grow[0]) / 1.5, 0, 1) * (1 - np.clip((TT - bridge[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.08, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)


def frogs(dur, gain=1.0):
    """frogs in the paddy ditches: soft low croaks"""
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.2 * SR):
        L = int(0.12 * SR)
        t = np.arange(L) / SR
        f = rng.uniform(260, 420)
        out[k : k + L] += np.sin(2 * np.pi * f * t) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))) * env_ar(L, 0.01, 0.08) * 0.05
        k += int(rng.uniform(0.15, 0.6) * SR)
    return filt(out, "low", 1600) * gain



add(amb, frogs(settle[1] + 1.0), 0.0, pan=-0.3)
add(amb, frogs(phutok[0] - rubber[0]), rubber[0], pan=0.3, gain=0.6)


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


def beater(gain=1.0):
    """the loom's reed banged into the fell: a dry wooden clack with a low body"""
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (500, 1800)) * np.exp(-t * 70) * 0.45 + np.sin(2 * np.pi * 140 * t) * np.exp(-t * 35) * 0.35) * gain


def scrape(dur, gain=1.0):
    """a brush on sandstone"""
    n = int(dur * SR)
    return filt(noise(n), "band", (500, 2000)) * env_ar(n, 0.05, 0.1) * 0.08 * gain


def rumble(dur, gain=1.0):
    n = int(dur * SR)
    return filt(pink(n), "low", 260) * env_ar(n, 0.3, 0.8) * 0.5 * gain



def chop(gain=1.0):
    """the adze biting the log: a dull wooden chok with a crack on top"""
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 118 * t) * np.exp(-t * 30) * 0.5 + filt(noise(n), "band", (450, 1900)) * np.exp(-t * 60) * 0.4) * gain


def paddle(gain=1.0):
    """a paddle dug in together: a short low splash"""
    n = int(0.2 * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (180, 1100)) * np.exp(-t * 22) * 0.35 * gain


def horn(dur=1.2, f=196):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3)) + 0.6 * sum(np.sin(2 * np.pi * f * 1.26 * k * t) / k for k in (1, 2))
    return filt(s, "low", 1400) * env_ar(n, 0.05, 0.25) * 0.12


def engine(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 200) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) * env_ar(n, 0.5, 0.8) * 0.4 * gain


def plank(gain=1.0):
    """a plank dropped onto its posts and knocked home: a hollow wooden knock with a low body"""
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * rng.uniform(150, 190) * t) * np.exp(-t * 28) * 0.45 + filt(noise(n), "band", (400, 1600)) * np.exp(-t * 55) * 0.35) * gain


# the cover: a plank knocked home for every step of the walkway from frame 0 to the top; a temple bell as the sala goes up
t = 0.0
while t < WALK_END:
    add(sfx, plank(0.9), t, pan=-0.3 + 0.6 * t / WALK_END)
    add(sfx, tick(0.35), t + 0.05, pan=rng.uniform(-0.3, 0.3))
    t += 0.2
add(sfx, filt(bell(392, 2.8, decay=1.8), "low", 2300), 2.45, pan=0.0, gain=0.22)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 3.2, pan=0.0, gain=0.35)  # the walkway rewinds as the camera leaves
# settle: canoe paddles, feet on the bank, voices; posts knocked in as the houses go up
t = settle[0] + 0.3
while t < settle[1] - 0.3:
    add(sfx, paddle(0.5), t, pan=rng.uniform(-0.5, 0.5))
    add(sfx, footstep(0.45), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.45, 0.65)
add(sfx, babble(settle[1] - settle[0] - 0.5, 0.9), settle[0] + 0.4, pan=-0.1, gain=0.3)
for k in range(6):
    add(sfx, thud(0.3, rng.uniform(90, 130)), at(settle, 0.4 + 0.07 * k), pan=rng.uniform(-0.4, 0.4))
# move: the boats' drum on every stroke, paddles; feet up the bank; posts and a gong as the office and the flag go up
t = move[0]
while t < at(move, 0.65):
    add(sfx, drum(130, 70, 0.22, 0.7), t, pan=0.1, gain=0.45)
    add(sfx, paddle(0.9), t + 0.12, pan=rng.uniform(-0.3, 0.3))
    t += 1 / 1.7
for k in range(5):
    add(sfx, thud(0.35, rng.uniform(80, 120)), at(move, 0.45 + 0.07 * k), pan=rng.uniform(-0.3, 0.3))
t = at(move, 0.58)
while t < at(move, 0.9):
    add(sfx, footstep(0.4), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.25
add(sfx, gong(74, 3.0, 0.26), at(move, 0.82), pan=0.0)
add(sfx, babble(2.2, 1.0), at(move, 0.6), pan=-0.2, gain=0.22)
# trade: the ferries' paddles, porters' feet, the market's voices
t = trade[0]
while t < trade[1]:
    add(sfx, paddle(0.6), t, pan=rng.uniform(-0.5, 0.5))
    add(sfx, footstep(0.35), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.35, 0.55)
add(sfx, babble(trade[1] - trade[0] - 0.4, 1.4), trade[0] + 0.2, pan=0.1, gain=0.3)
add(sfx, crowd(trade[1] - trade[0] - 0.4), trade[0] + 0.2, pan=-0.2, gain=0.15)
# rubber: the monk's steps, a hoe in the soil for each seed, a soft rise as the seedlings grow
t = at(rubber, 0.1)
while t < at(rubber, 0.35):
    add(sfx, footstep(0.4), t, pan=0.2)
    t += 0.35
for k in range(15):
    add(sfx, thud(0.25, rng.uniform(110, 150)), at(rubber, 0.12 + 0.027 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, filt(whoosh(1.6, 0.6), "low", 1200), at(rubber, 0.6), pan=0.0, gain=0.3)
add(sfx, filt(bell(523, 1.8, decay=2.2), "low", 2300), at(rubber, 0.92), pan=0.0, gain=0.12)
# phutok: the planks again as the walkway winds up, the crew's voices, a bell for the sala at the top
t = at(phutok, 0.05)
while t < at(phutok, 0.9):
    add(sfx, plank(0.75), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.24
add(sfx, babble(phutok[1] - phutok[0] - 0.8, 0.8), phutok[0] + 0.4, pan=-0.2, gain=0.2)
add(sfx, filt(bell(392, 2.8, decay=1.8), "low", 2300), at(phutok, 0.93), pan=0.0, gain=0.2)
# the grow shot: a pop per block, the rubber's rustle, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "band", (300, 1600)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.12, grow[0], pan=0.3)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.2, grow[0], pan=-0.3)
# province: the parade's drums, feet, the crowd; pops as the confetti bursts
t = province[0]
while t < province[1]:
    add(sfx, drum(120, 62, 0.22, 0.7), t, pan=-0.1, gain=0.4)
    add(sfx, footstep(0.4), t + 0.1, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, crowd(province[1] - province[0]), province[0], pan=0.2, gain=0.32)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), at(province, 0.45 + i * 0.08), pan=rng.uniform(-0.5, 0.5), gain=0.25)
# bridge: each pier and deck piece knocked in from both banks, a bell and a gong as the spans meet, then traffic
for k in range(9):
    add(sfx, thud(0.45, rng.uniform(70, 110)), at(bridge, 0.0 + 0.045 * k), pan=-0.5 + 0.12 * k)
add(sfx, filt(bell(392, 2.8, decay=1.6), "low", 2300), at(bridge, 0.42), pan=0.0, gain=0.2)
add(sfx, gong(88, 3.0, 0.24), at(bridge, 0.43), pan=0.0)
add(sfx, engine(bridge[1] - at(bridge, 0.55), 0.5), at(bridge, 0.55), pan=0.2)
add(sfx, crowd(today[1] - at(bridge, 0.5)), at(bridge, 0.5), pan=-0.2, gain=0.22)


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


order = [settle, move, trade, rubber, phutok, grow, province, bridge]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.6
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_buengkan.wav", music, amb, sfx)
print("wrote public/soundtrack_buengkan.wav", {"hero": round(hero[0], 2), "bridge": round(bridge[0], 2)})
