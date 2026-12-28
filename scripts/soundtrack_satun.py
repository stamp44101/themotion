"""Satun soundtrack: a southern Malay palette (the serunai reed, gambus plucks, rebana frame drums, the nobat's big drum and gong)
over the Andaman, in a hijaz-flavoured mode, under a small sound for everything that appears or moves: the giant trilobite's
legs clicking and its shell scraping as it crawls through the bay, then sinking; the settlers' paddles, voices and a post
knocked in for each stilt house; the raja's barge rowed up the canal to the nobat; hammers and saws on Ku Den mansion; the
Siamese launch, boots and the flag rope, the crowd; the park's longtail, the forest birds and the visitors; a pop per block as
the town spreads; the speedboats to Ko Lipe; the longtails at the fossil bay, the visitors' voices, the trilobite's clicking
legs (the cover's callback), the evening insects; lanterns rising at the end. Ambience is a sequence of places: the open bay, the
canal, the town, the river mouth, the island forest, the town again, the open sea, the karst islands at dusk. All code (no
generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:satun
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_satun.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_satun.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, settle, raja, kuden, treaty, tarutao, grow, islands, geopark, today = (
    B("hero"), B("settle"), B("raja"), B("kuden"), B("treaty"), B("tarutao"), B("grow"), B("islands"), B("geopark"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D hijaz, 88 bpm)
BEAT = 60 / 88
# D Eb F# G A Bb C D Eb F#
MODE = [50, 51, 54, 55, 57, 58, 60, 62, 63, 66]
Dm, Gm, Eb, Cm, D = [38, 45, 50, 53], [43, 50, 55, 58], [39, 46, 51, 55], [36, 43, 48, 51], [38, 45, 50, 54]
sections = (
    (0.0, settle[0], D, 0.95),
    (settle[0], raja[0], Dm, 0.95),
    (raja[0], kuden[0], D, 1.0),
    (kuden[0], treaty[0], Gm, 0.95),
    (treaty[0], tarutao[0], D, 1.0),
    (tarutao[0], grow[0], Eb, 0.95),
    (grow[0], islands[0], Cm, 1.0),
    (islands[0], geopark[0], Gm, 0.95),
    (geopark[0], DUR, [38, 45, 50, 54, 57], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)


def serunai(t0, t1, amp, base=0):
    """the serunai (the Malay shawm, a reed like the pi): a winding line in the mode"""
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([0.5, 1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -1, 2, -2]), 0, len(MODE) - 1))
        add(music, filt(pi_reed(MODE[i] - 12 + base, d * 1.05, vib=6.0), "low", 2100), t, pan=0.15, gain=amp)
        t += d


def gambus(t0, t1, amp, step=BEAT / 2, prob=0.7):
    """the gambus (the Malay lute): plucked runs"""
    t = t0
    i = 3
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, 1, 1, 2]), 0, len(MODE) - 1))
            add(music, filt(pluck(MODE[i] - 12, 1.2, 0.8), "low", 2200), t, pan=rng.uniform(-0.4, 0.1), gain=amp)
        t += step


def rebana(t0, t1, gain):
    """frame drums: a dum-tak pattern"""
    pat = [1.0, 0, 0.45, 0.6, 0, 0.45, 0.8, 0.3]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            lo = k % 4 == 0
            add(music, drum(rng.uniform(150, 175) if lo else rng.uniform(260, 300), 90 if lo else 180, 0.16, 0.7), t,
                pan=-0.25 if lo else 0.25, gain=gain * g)
        t += BEAT / 2
        k += 1


def nobat(t0, t1, gain):
    """the nobat's big drum on the beat, a gong every bar"""
    t = t0
    k = 0
    while t < t1:
        add(music, drum(rng.uniform(80, 92), 46, 0.45, 0.9), t, pan=-0.1, gain=gain * (1.0 if k % 2 == 0 else 0.6))
        if k % 4 == 0:
            add(music, gong(73, 2.4, 0.4), t, pan=0.1, gain=gain * 0.9)
        t += BEAT
        k += 1


serunai(0.2, hero[1], 0.06)
gambus(settle[0], settle[1], 0.09, prob=0.6)
rebana(settle[0] + 0.5, settle[1], 0.07)
serunai(raja[0], raja[1], 0.07)
nobat(raja[0] + 0.2, raja[1], 0.11)
rebana(raja[0] + 0.2, raja[1], 0.06)
gambus(kuden[0], kuden[1], 0.08, prob=0.55)
serunai(treaty[0], treaty[1], 0.05)
rebana(treaty[0] + 0.4, treaty[1], 0.08)
gambus(tarutao[0], tarutao[1], 0.07, prob=0.45)
gambus(grow[0], islands[1], 0.1, prob=0.75)
rebana(grow[0] + 1.0, islands[1], 0.08)
serunai(islands[0], islands[1], 0.04)
gambus(geopark[0], DUR - 3.0, 0.12, prob=0.85)
serunai(geopark[0] + 0.5, DUR - 3.0, 0.05)
rebana(geopark[0] + 0.2, DUR - 3.0, 0.09)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the swell on the shore: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


lap = lambda rate: (0.5 + 0.5 * np.sin(2 * np.pi * rate * TT) ** 2)
# the open bay under the cover; the canal (a soft lapping) for the settlers and the raja; the town (wind in the trees) for the
# mansion and the treaty; the island forest and its bay; the town spreading; the open sea; the karst islands at dusk
add(amb, surf_bed(0.13, 0.08) * on(0, settle[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.6) * on(settle[0], kuden[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(kuden[0], tarutao[0] + 0.3) * 0.11, 0)
add(amb, surf_bed(0.1, 0.12) * on(tarutao[0], grow[0] + 0.3), 0, pan=-0.3)
add(amb, filt(pink(N), "band", (300, 1500)) * on(tarutao[0], grow[0] + 0.3) * 0.05, 0, pan=0.3)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1960) / 40, 0, 1) * on(grow[0], islands[0] + 0.3) * 0.1, 0)
add(amb, surf_bed(0.11, 0.07) * on(islands[0], geopark[0] + 0.3), 0, pan=0.2)
add(amb, surf_bed(0.13, 0.12) * on(geopark[0], DUR - 1.0), 0, pan=0.4)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2 and not (islands[0] < t < islands[1]):
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if tarutao[0] < t < tarutao[1] else 0.4)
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
    """a longtail's car engine on its long shaft: a raspy putter"""
    return engine(dur, 62, gain, 13.0)


def speedboat(dur, gain=1.0):
    """an outboard speedboat: a higher, smoother whine over the hull's slap"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    whine = filt(pink(n), "band", (180, 900)) * (0.7 + 0.3 * np.sin(2 * np.pi * 21 * t)) * 0.25
    slap = filt(noise(n), "band", (200, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 2.2 * t) ** 8) * 0.15
    return (whine + slap) * env_ar(n, 0.5, 0.8) * gain


def rope(dur, gain=1.0):
    """a halyard running through its block: quick soft ticks"""
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        s = tick(0.6)
        k = int(t * SR)
        out[k : k + len(s)] += s
        t += rng.uniform(0.05, 0.09)
    return out * gain


def legs(dur, gain=1.0, rate=0.07):
    """the trilobite's legs on the seabed: a rippling patter of soft clicks, front to back"""
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    k = 0
    while t < dur:
        n = int(0.04 * SR)
        f0 = 700 + 300 * np.sin(k * 0.8)
        s = filt(noise(n), "band", (f0, f0 + 600)) * np.exp(-np.arange(n) / SR * 140) * 0.3
        i = int(t * SR)
        out[i : i + n] += s
        t += rate * rng.uniform(0.7, 1.3)
        k += 1
    return out * gain


def scrape(dur, gain=1.0):
    """the shell dragging on sand: a low hiss that swells with each stride"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (120, 600)) * (0.4 + 0.6 * np.sin(np.pi * t * 1.3) ** 2) * env_ar(n, 0.3, 0.5) * 0.25 * gain


def saw(dur, gain=1.0):
    """a hand saw: strokes of band noise"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (500, 1800)) * np.abs(np.sin(2 * np.pi * 2.4 * t)) ** 1.5 * env_ar(n, 0.1, 0.2) * 0.12 * gain


def horn(dur=1.4, f=110, gain=1.0):
    """a ship's horn: two low tones, soft attack"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    return filt(w, "low", 900) * env_ar(n, 0.12, 0.4) * 0.12 * gain


def insects(dur, gain=1.0):
    """the evening insects: a soft pulsing band, kept low"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) ** 2) * env_ar(n, 1.0, 1.0) * 0.05 * gain


def spray(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (500, 2200)) * np.sin(np.pi * t / dur) * 0.22 * gain


# the cover: the giant trilobite's legs patter and its shell scrapes as it crawls through the bay, the swell breaks on its
# rim, a low gong; it sinks away
add(sfx, legs(3.4, 1.0), 0.05, pan=-0.15)
add(sfx, scrape(3.4, 1.0), 0.1, pan=-0.1)
for k in range(3):
    add(sfx, splash() * 0.45, 0.4 + k * 1.1, pan=rng.uniform(-0.4, 0.2))
add(sfx, gong(62, 3.2, 0.3), 1.6, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1300), 3.2, pan=0.0, gain=0.45)  # it sinks away
add(sfx, splash() * 0.6, 3.9, pan=0.0)
# ราว 2351: the settlers' boats paddled up the canal, their voices, a post knocked in for each stilt house as it rises, steps
add(sfx, paddles(at(settle, 0.4), 0.9, 0.5), settle[0] - 0.2, pan=0.2)
add(sfx, babble(2.5, 1.0), at(settle, 0.3), pan=-0.1, gain=0.25)
for j in range(8):
    ty = settle[0] + (0.3 + j * 0.07 + 0.06) * (settle[1] - settle[0])
    add(sfx, thud(0.4, rng.uniform(110, 160)), ty, pan=-0.3 + 0.08 * j)
    add(sfx, thud(0.3, rng.uniform(110, 160)), ty + 0.22, pan=-0.3 + 0.08 * j)
    add(sfx, tick(0.5), ty + 0.1, pan=-0.3 + 0.08 * j)
t = at(settle, 0.3)
while t < settle[1] - 0.3:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.5, 0.0))
    t += 0.3
# ราว 2386: the raja's barge rowed up the canal to the nobat, the bank's voices, his walk to the istana, a gong as he arrives
add(sfx, paddles(at(raja, 0.5), 1.0, 0.42), raja[0], pan=0.2)
add(sfx, crowd(raja[1] - at(raja, 0.25)), at(raja, 0.25), pan=-0.1, gain=0.18)
t = at(raja, 0.5)
while t < at(raja, 0.92):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.2, 0.3))
    t += 0.32
add(sfx, gong(73, 2.8, 0.3), at(raja, 0.85), pan=0.0)
# ราว 2441: the mansion goes up: hammers, saws, timbers thrown down, the builders' calls
t = at(kuden, 0.05)
while t < at(kuden, 0.75):
    add(sfx, thud(0.35, rng.uniform(150, 210)), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.6), t + 0.02, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.25, 0.45)
add(sfx, saw(1.6, 1.0), at(kuden, 0.2), pan=0.3)
add(sfx, saw(1.4, 0.8), at(kuden, 0.5), pan=-0.3)
for k in range(3):
    add(sfx, thud(0.5, 80), at(kuden, 0.15 + 0.2 * k), pan=0.2)
add(sfx, babble(2.0, 0.8), at(kuden, 0.35), pan=0.1, gain=0.18)
add(sfx, filt(whoosh(0.8, 0.4), "low", 1200), at(kuden, 0.8), pan=0.0, gain=0.3)  # the scaffold comes down
# 2452: the Siamese launch chugs up and whistles, boots on the landing, the flag rope, the crowd, a gong as the flag tops out
add(sfx, engine(at(treaty, 0.35) - treaty[0] + 0.6, 44, 0.8, 5.0), treaty[0] - 0.3, pan=0.3)
add(sfx, filt(steam_whistle(1.0), "low", 1500), at(treaty, 0.15), pan=0.3, gain=0.45)
t = at(treaty, 0.32)
while t < at(treaty, 0.62):
    add(sfx, footstep(0.4), t, pan=rng.uniform(-0.2, 0.3))
    add(sfx, footstep(0.3), t + 0.12, pan=rng.uniform(-0.2, 0.3))
    t += 0.34
add(sfx, crowd(treaty[1] - at(treaty, 0.15)), at(treaty, 0.15), pan=-0.1, gain=0.2)
add(sfx, rope(1.2, 1.0), at(treaty, 0.6), pan=-0.1)
add(sfx, gong(73, 2.6, 0.28), at(treaty, 0.79), pan=0.0)
# 2517: the park's longtail to the pier on เกาะตะรุเตา, the visitors' voices and steps, the forest birds
add(sfx, longtail(at(tarutao, 0.45) - tarutao[0] + 0.4, 0.8), tarutao[0] - 0.2, pan=0.3)
add(sfx, babble(2.2, 0.9), at(tarutao, 0.45), pan=-0.1, gain=0.22)
t = at(tarutao, 0.45)
while t < tarutao[1] - 0.3:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.4, 0.2))
    t += 0.28
for k in range(5):
    add(sfx, filt(chirp_bird(), "low", 2200), at(tarutao, 0.1 + 0.18 * k), pan=rng.uniform(-0.6, 0.6), gain=0.6)
# the grow shot: a pop per block, a post knocked in for each shophouse and the market, traffic, the mosque's dome rising
for j in range(10):
    add(sfx, thud(0.35, rng.uniform(130, 180)), grow[0] + (0.08 + (j // 2) * 0.05 + 0.08) * (grow[1] - grow[0]) + 0.05 * (j % 2), pan=-0.3 + 0.06 * j)
add(sfx, thud(0.45, 110), grow[0] + 0.38 * (grow[1] - grow[0]), pan=0.3)
t = at(grow, 0.05)
while t < grow[1]:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.18, grow[0], pan=-0.3)
add(sfx, filt(whoosh(2.2, 0.5), "low", 900), tl.t_of(1976), pan=0.0, gain=0.35)
# the speedboats out of ปากบารา: engines, horns, spray as they pass
for k in range(5):
    add(sfx, speedboat(islands[1] - islands[0] - k * 0.6, 0.9 - 0.14 * k), islands[0] + k * 0.6, pan=-0.4 + 0.2 * k)
    add(sfx, spray(0.9, 0.6), at(islands, 0.2 + 0.15 * k), pan=-0.4 + 0.2 * k)
add(sfx, horn(1.2, 147, 0.6), at(islands, 0.1), pan=0.2)
add(sfx, babble(1.6, 0.9), at(islands, 0.05), pan=-0.2, gain=0.15)
# the payoff and the landing: longtails in the fossil bay, the visitors, the trilobite's legs (the cover's callback), insects
add(sfx, longtail(geopark[1] - geopark[0], 0.55), geopark[0], pan=0.4)
add(sfx, babble(today[1] - at(geopark, 0.2), 1.1), at(geopark, 0.2), pan=0.2, gain=0.25)
add(sfx, legs(2.0, 0.7), at(geopark, 0.35), pan=-0.1)
add(sfx, filt(clink(), "low", 2200), at(geopark, 0.36), pan=-0.1, gain=0.6)
add(sfx, gong(62, 3.0, 0.22), at(geopark, 0.36), pan=0.0)
add(sfx, longtail(today[1] - today[0], 0.5), today[0], pan=-0.4)
add(sfx, insects(DUR - at(geopark, 0.5), 1.0), at(geopark, 0.5), pan=0.0)
add(sfx, crowd(today[1] - today[0]), today[0], pan=-0.2, gain=0.12)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.18, t0, pan=0.1)
    t, step = t0, 0.24
    while t < t1 - 0.05:
        add(sfx, drum(150, 90, 0.18, 0.6), t, pan=-0.1, gain=0.07 + 0.13 * (t - t0) / (t1 - t0))
        t += step
        step = max(0.09, step * 0.85)


order = [settle, raja, kuden, treaty, tarutao, grow, islands, geopark, today]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(73, 2.6, 0.2), b_[0], pan=0.05)
# the finale's lanterns go up behind เกาะเขาใหญ่: a soft flame whoosh for each wave, a small bell as they lift
for i in range(8):
    tt = DUR - 5.0 + i * 0.55 + rng.uniform(0, 0.15)
    add(sfx, filt(whoosh(0.9, 0.4), "low", 1400), tt, pan=rng.uniform(-0.6, 0.6), gain=0.16)
    add(sfx, bell(rng.choice([1175, 1319, 1568]), 1.6), tt + 0.2, pan=rng.uniform(-0.5, 0.5), gain=0.05)
for i in range(4):
    add(music, gong(rng.choice([98, 110, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 4.7
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_satun.wav", music, amb, sfx)
print("wrote public/soundtrack_satun.wav", {"hero": round(hero[0], 2), "today": round(today[0], 2)})
