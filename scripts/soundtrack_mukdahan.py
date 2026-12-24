"""Mukdahan soundtrack: an Isan-Lao palette (the khaen's chords, the phin, the pong lang played as wooden bars, a klong and
ching) under a small sound for everything that appears or moves: a glassy shimmer as the gem rises out of the seven-crowned
palm, night insects under it; the dugout's paddle and the hunter's steps through the ruins; paddles and voices as the
founders' boats cross, posts knocked in as the stilt houses go up; the elephants' bells, feet and a trumpet, a gong at the
ruler's hall; the ferries' engines and the landing's voices; the town's pops on the grow shot; the province's parade (drums
and a crowd); the tower's pieces knocked in and the gem's shimmer coming back as it settles (the cover's sound); the bridge's
spans knocked in from both banks, a bell as they meet, then trucks; the night market's voices and soft lantern whooshes.
The Mekong's water runs under it all. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/mukdahan/timeline.ts out/timeline_mukdahan.json
      python3 scripts/soundtrack_mukdahan.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_mukdahan.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_mukdahan.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, hunter, found, thonburi, trade, grow, province, tower, bridge, night, today = (
    B("hero"), B("hunter"), B("found"), B("thonburi"), B("trade"), B("grow"), B("province"), B("tower"), B("bridge"),
    B("night"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.8  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic, lam feel, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81]
Dm, F, C, Gm, Am = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [55, 62, 67, 70], [57, 64, 69, 72]
sections = (
    (0.0, hunter[0], Dm, 0.95),
    (hunter[0], found[0], Dm, 1.0),
    (found[0], thonburi[0], F, 1.0),
    (thonburi[0], trade[0], C, 0.95),
    (trade[0], grow[0], Dm, 0.95),
    (grow[0], province[0], F, 1.0),
    (province[0], tower[0], C, 1.0),
    (tower[0], bridge[0], Am, 1.0),
    (bridge[0], night[0], Gm, 1.0),
    (night[0], DUR, [50, 57, 62, 65, 69], 1.05),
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
phin_line(hunter[0], hunter[1], 0.07)
klong(found[0], found[1], 0.11)
wood_line(found[0] + 0.5, found[1], 0.06, prob=0.5)
klong(thonburi[0], thonburi[1], 0.1)
phin_line(trade[0], trade[1], 0.07)
wood_line(trade[0], trade[1], 0.06, prob=0.5)
wood_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
klong(province[0], province[1], 0.11)
phin_line(tower[0], tower[1], 0.06)
wood_line(bridge[0], bridge[1], 0.09, prob=0.6)
wood_line(night[0], DUR - 3.0, 0.13, prob=0.85)
phin_line(night[0], DUR - 3.0, 0.06)
klong(night[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
# the Mekong's broad water under the bank shots (less on the wide grow shot); the forest wind on the cover; the town bed later
river_on = 0.5 + 0.5 * np.clip((TT - hunter[0]) / 1.5, 0, 1) * (1 - 0.6 * np.clip((TT - grow[0]) / 1.5, 0, 1) * (1 - np.clip((TT - province[0]) / 1.5, 0, 1)))
add(amb, filt(pink(N), "band", (110, 650)) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.11 * TT)) * river_on * 0.1, 0)
wind_on = 1 - np.clip((TT - hunter[0]) / 2.0, 0, 1) + np.clip((TT - grow[0]) / 1.5, 0, 1) * (1 - np.clip((TT - province[0]) / 1.5, 0, 1))
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.08, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)


def insects(dur, gain=1.0):
    """night insects: a soft pulsing trill, kept low"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * 1900 * t) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * t))) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t))
    return filt(s, "low", 2300) * env_ar(n, 0.4, 0.8) * 0.012 * gain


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


add(amb, insects(hunter[0] + 1.0), 0.0, pan=0.2)
add(amb, frogs(found[1] - hunter[0]), hunter[0], pan=-0.3, gain=0.7)
add(amb, frogs(grow[0] - trade[0]), trade[0], pan=0.3, gain=0.5)
add(amb, insects(DUR - night[0] - 2.0, 0.8), night[0], pan=-0.2)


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


def paddle(gain=1.0):
    """a paddle dug in: a short low splash"""
    n = int(0.2 * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (180, 1100)) * np.exp(-t * 22) * 0.35 * gain


def engine(dur, gain=1.0, rate=7):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 200) * (0.6 + 0.4 * np.sin(2 * np.pi * rate * t)) * env_ar(n, 0.5, 0.8) * 0.4 * gain


def shimmer(dur, gain=1.0, rise=True):
    """the gem: soft glassy partials, gliding up as it rises (down as it settles), low-passed so it never gets sharp"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    g = np.linspace(0, 1, n) if rise else np.linspace(1, 0, n)
    s = np.zeros(n)
    for k, (f, a) in enumerate(((523.25, 1.0), (784.0, 0.6), (1046.5, 0.35), (1318.5, 0.2))):
        ph = 2 * np.pi * np.cumsum(f * (1 + 0.06 * g)) / SR
        s += a * np.sin(ph + k) * (0.7 + 0.3 * np.sin(2 * np.pi * (3.1 + k) * t))
    return filt(s, "low", 2300) * env_ar(n, 0.35, 0.9) * 0.06 * gain


def elephant_bell(gain=1.0):
    return filt(bell(rng.choice([330, 370, 392]), 1.0, decay=3.2), "low", 2200) * 0.12 * gain


# the cover: the gem's shimmer rising out of the crowns from frame 0, a low gong under it; it folds away at ~3 s
add(sfx, shimmer(3.2, 1.0), 0.0, pan=0.0)
add(sfx, filt(bell(392, 3.0, decay=1.4), "low", 2200), 0.05, pan=-0.1, gain=0.14)
add(sfx, gong(74, 3.2, 0.2), 0.3, pan=0.0)
add(sfx, filt(whoosh(0.9, 0.5), "low", 1400), at(hero, 0.98), pan=0.1, gain=0.35)
# hunter: the dugout's paddle across, then steps through the ruins, a soft surprised bell at the palm
t = at(hunter, 0.12)
while t < at(hunter, 0.6):
    add(sfx, paddle(0.8), t, pan=0.3 - 0.5 * (t - hunter[0]) / (hunter[1] - hunter[0]))
    t += 0.55
t = at(hunter, 0.58)
while t < hunter[1] - 0.3:
    add(sfx, footstep(0.45), t, pan=rng.uniform(-0.3, 0.1))
    t += 0.36
add(sfx, filt(bell(523, 1.8, decay=2.2), "low", 2300), at(hunter, 0.85), pan=-0.1, gain=0.12)
# found: paddles of seven boats, the drum, voices landing, posts knocked in for each house and the sim
t = found[0]
while t < at(found, 0.6):
    add(sfx, drum(130, 70, 0.22, 0.7), t, pan=0.1, gain=0.4)
    add(sfx, paddle(0.9), t + 0.12, pan=rng.uniform(-0.4, 0.4))
    t += 1 / 1.6
add(sfx, babble(found[1] - found[0] - 0.6, 1.1), at(found, 0.35), pan=-0.1, gain=0.28)
for k in range(9):
    add(sfx, thud(0.35, rng.uniform(90, 130)), at(found, 0.6 + 0.04 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, filt(bell(440, 2.4, decay=2.0), "low", 2300), at(found, 0.86), pan=0.0, gain=0.14)
# thonburi: elephant bells and heavy feet along the street, a trumpet, the waiting crowd, a gong at the ruler's hall
t = thonburi[0] + 0.2
while t < at(thonburi, 0.85):
    add(sfx, elephant_bell(0.9), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, thud(0.3, 62), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += 0.5
add(sfx, trumpet_elephant(1.2), at(thonburi, 0.3), pan=-0.2, gain=0.35)
add(sfx, babble(2.6, 1.0), at(thonburi, 0.55), pan=0.2, gain=0.25)
add(sfx, gong(82, 3.0, 0.26), at(thonburi, 0.82), pan=0.0)
# trade: the ferries' engines across, the landing's voices and the cargo knocked down
add(sfx, engine(trade[1] - trade[0] - 0.4, 0.55, rate=9), trade[0] + 0.2, pan=0.3)
add(sfx, babble(trade[1] - trade[0] - 0.8, 0.8), trade[0] + 0.4, pan=-0.2, gain=0.22)
t = at(trade, 0.15)
while t < trade[1] - 0.4:
    add(sfx, thud(0.25, rng.uniform(100, 140)), t, pan=rng.uniform(-0.5, 0.5))
    add(sfx, paddle(0.4), t + 0.3, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.6, 1.0)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# province: the parade's drum and feet, a crowd, the hall going up (knocks), a gong
t = province[0] + 0.1
while t < at(province, 0.85):
    add(sfx, footstep(0.45), t, pan=-0.2)
    add(sfx, footstep(0.4), t + 0.05, pan=0.2)
    t += BEAT / 2
add(sfx, crowd(province[1] - province[0] - 0.4), province[0] + 0.2, pan=0.1, gain=0.3)
for k in range(6):
    add(sfx, thud(0.3, rng.uniform(90, 130)), at(province, 0.1 + 0.07 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, gong(88, 3.0, 0.24), at(province, 0.7), pan=0.0)
# tower: its pieces knocked up, then the cover's shimmer coming back as the gem flies in and settles; a bell on the top
for k in range(8):
    add(sfx, thud(0.32, 80 + 8 * k), at(tower, 0.02 + 0.05 * k), pan=rng.uniform(-0.3, 0.3))
add(sfx, shimmer(3.0, 1.0, rise=False), at(tower, 0.28), pan=0.2)
add(sfx, filt(bell(392, 2.6, decay=1.6), "low", 2300), at(tower, 0.76), pan=0.0, gain=0.2)
# bridge: each pier and deck piece knocked in from both banks, a bell as the spans meet, then trucks
for k in range(10):
    add(sfx, thud(0.42, rng.uniform(70, 110)), at(bridge, 0.0 + 0.05 * k), pan=-0.5 + 0.11 * k)
add(sfx, filt(bell(392, 2.8, decay=1.6), "low", 2300), at(bridge, 0.52), pan=0.0, gain=0.2)
add(sfx, gong(88, 3.0, 0.22), at(bridge, 0.53), pan=0.0)
add(sfx, engine(bridge[1] - at(bridge, 0.6), 0.55), at(bridge, 0.6), pan=0.2)
# night: the market's voices and strollers' steps, soft whooshes as lanterns go up, clinks at the stalls
add(sfx, crowd(today[1] - night[0]), night[0], pan=-0.2, gain=0.3)
add(sfx, babble(today[1] - night[0], 1.3), night[0], pan=0.2, gain=0.26)
for k in range(10):
    add(sfx, clink(), at(night, 0.05 + 0.09 * k), pan=rng.uniform(-0.5, 0.5), gain=0.35)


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


order = [hunter, found, thonburi, trade, grow, province, tower, bridge, night]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the finale: lanterns rise over the river (soft whooshes), gongs, the gem's shimmer once more
for i in range(6):
    add(sfx, filt(whoosh(1.0, 0.35), "low", 1100), DUR - 4.6 + i * 0.55 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
add(sfx, shimmer(2.6, 0.7), DUR - 3.6, pan=0.0)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.4
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_mukdahan.wav", music, amb, sfx)
print("wrote public/soundtrack_mukdahan.wav", {"hero": round(hero[0], 2), "night": round(night[0], 2)})
