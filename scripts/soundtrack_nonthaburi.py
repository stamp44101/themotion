"""Nonthaburi soundtrack: a central-plains river palette (the ranat, the khlui, a pluck, a klong and ching; a Mon-tinged
khaen drone on Ko Kret) under a small sound for everything that appears or moves: the potter's wheel whirring and the clay
squelching as the giant jar is pulled up, the comb scratching its bands, the jar shrinking away; oars and the market at
Talat Khwan and its hammers; the hoes and baskets of the diggers and the river rushing through the shortcut; Narai's boats,
the settlers' feet, the bricklayers and the fort's cannon; the diggers at Lat Kret and the water in; the kilns' fire, the jars
clinking, the jar boats' oars and the chedi's bell; the durian boats; the hall's launch, the officials' feet and the flag;
the town's pops and traffic; the Purple Line's motors, its door chime and the first day's crowd; candles and a bell at the
leaning chedi at the end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:nonthaburi
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_nonthaburi.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_nonthaburi.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, talat, cut, fort, kret, mon, durian, hall, grow, purple, today = (
    B("hero"), B("talatkhwan"), B("cut"), B("fort"), B("kret"), B("mon"), B("durian"), B("hall"), B("grow"), B("purple"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.6  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 96 bpm)
BEAT = 60 / 96
PENTA = [50, 53, 55, 57, 60, 62, 65, 67, 69]
Dm, F, C, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, talat[0], Dm, 1.0),
    (talat[0], cut[0], F, 0.95),
    (cut[0], fort[0], Dm, 1.0),
    (fort[0], kret[0], Gm, 1.0),
    (kret[0], mon[0], Dm, 1.0),
    (mon[0], durian[0], Bb, 0.95),
    (durian[0], hall[0], F, 1.0),
    (hall[0], grow[0], C, 0.95),
    (grow[0], purple[0], Dm, 1.0),
    (purple[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1600), "low", 2000), t0, gain=0.04 * lvl)


def pluck_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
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


khlui_line(0.4, hero[1], 0.05)
pluck_line(talat[0], talat[1], 0.09, prob=0.65)
khlui_line(talat[0] + 1.0, talat[1], 0.045)
klong(cut[0], cut[1], 0.1, pat=(1.0, 0, 0.6, 0, 1.0, 0, 0.6, 0))  # the hoes' work rhythm
khlui_line(cut[0] + 0.5, cut[1], 0.04)
klong(fort[0], fort[1], 0.1, pat=(1.0, 0.4, 0.8, 0, 1.0, 0.4, 0.8, 0))
khlui_line(fort[0] + 0.5, fort[1], 0.045)
klong(kret[0], kret[1], 0.1, pat=(1.0, 0, 0.6, 0, 1.0, 0, 0.6, 0))
ranat_line(kret[0] + 1.0, kret[1], 0.07, prob=0.5)
add(music, filt(khaen([50, 57, 62], mon[1] - mon[0], bright=1400), "low", 1800), mon[0], gain=0.06)  # Ko Kret: the Mon drone
ranat_line(mon[0], mon[1], 0.09, prob=0.7)
pluck_line(durian[0], durian[1], 0.09, prob=0.7)
khlui_line(durian[0] + 0.5, durian[1], 0.045)
klong(durian[0] + 0.6, durian[1], 0.06)
khlui_line(hall[0] + 0.3, hall[1], 0.05)
pluck_line(hall[0], hall[1], 0.07, prob=0.5)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(purple[0], DUR - 3.0, 0.1, prob=0.8)
klong(purple[0] + 0.5, purple[1], 0.08, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
khlui_line(today[0], DUR - 3.0, 0.05)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover and the grow shot; the river at every water beat (all but the cover and the grow shot);
# the town's bed from the 1950s
wind_on = 1 - ramp_(talat[0], talat[0] + 2) + (ramp_(grow[0], grow[0] + 1.5) - ramp_(purple[0], purple[0] + 1.5)) * 0.6
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = ramp_(talat[0], talat[0] + 1.5) * (1 - ramp_(grow[0], grow[0] + 1.5)) + ramp_(purple[0], purple[0] + 1.5) * 0.6
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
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


add(amb, frogs(durian[1] - durian[0] + 1.0), durian[0], pan=-0.3, gain=0.7)
add(amb, frogs(DUR - today[0] - 2), today[0], pan=0.3, gain=0.9)


# ---------------------------------------------------------------- the small sounds
def big_drum(gain=1.0, f0=78.0):
    """a great temple drum: a sub boom that bends down, the hide's buzz, the shell's wooden ring"""
    n = int(2.4 * SR)
    t_ = np.arange(n) / SR
    f = f0 * (1 + 0.5 * np.exp(-t_ * 18))
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t_ * 1.6)
    body = np.sin(2 * np.pi * np.cumsum(f * 2.3) / SR) * np.exp(-t_ * 5) * 0.25
    hide = filt(noise(n), "band", (120, 700)) * np.exp(-t_ * 14) * 0.5
    slap = filt(noise(n), "band", (400, 1800)) * np.exp(-t_ * 60) * 0.35
    return (boom + body + hide + slap) * gain


def roll(dur, gain=1.0):
    """the drum rolling over the ground: a low, lumpy rumble with the shell knocking each turn"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    lump = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.6 * t_))
    return filt(pink(n), "low", 220) * lump * env_ar(n, 0.25, 0.3) * 0.5 * gain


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


def chant(gain=1.0):
    """a rope team's heave call: a short low voiced 'ho' (formant-filtered)"""
    n = int(0.45 * SR)
    t_ = np.arange(n) / SR
    f = rng.uniform(130, 160) * (1 - 0.15 * t_)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 14))
    v = filt(saw, "band", (300, 900)) + 0.3 * filt(saw, "band", (900, 1800))
    return v * env_ar(n, 0.04, 0.25) * 0.35 * gain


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


def moo(gain=1.0):
    n = int(0.9 * SR)
    t_ = np.arange(n) / SR
    f = 110 + 25 * np.sin(np.pi * t_ / 0.9)
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 10))
    return filt(saw, "band", (150, 700)) * env_ar(n, 0.15, 0.3) * 0.25 * gain


def whir(dur, f=55, gain=1.0):
    """the kick wheel turning: a low hum with a slow wobble and the wood's rumble"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * t_ + 0.6 * np.sin(2 * np.pi * 2.6 * t_)) * 0.3 + filt(pink(n), "low", 180) * 0.5
    return w * env_ar(n, 0.2, 0.5) * gain


def squelch(gain=1.0):
    """wet clay under the hands: a short low smack"""
    n = int(0.22 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (120, 600)) * np.exp(-t_ * 22) + np.sin(2 * np.pi * 90 * t_) * np.exp(-t_ * 30) * 0.3) * 0.6 * gain


def scratch(dur, gain=1.0):
    """the potter's comb cutting a band round the turning jar"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return filt(noise(n), "band", (700, 2200)) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t_)) * env_ar(n, 0.05, 0.1) * 0.18 * gain


def rush(dur, gain=1.0):
    """water breaking through and running into a new channel"""
    n = int(dur * SR)
    return filt(pink(n), "band", (140, 1100)) * env_ar(n, 0.4, 0.9) * 0.45 * gain


def hoe(gain=1.0):
    """a hoe into wet earth"""
    th = thud(0.5, rng.uniform(70, 95))
    n = int(0.08 * SR)
    th[:n] += filt(noise(n), "band", (300, 1200)) * np.exp(-np.arange(n) / SR * 40) * 0.2
    return th * gain


def chime(gain=1.0):
    """the train's door chime: two soft notes"""
    a = filt(bell(659, 1.2, decay=1.2), "low", 2300)
    b = np.pad(filt(bell(523, 1.2, decay=1.2), "low", 2300), (int(0.28 * SR), 0))[: len(a)]
    return (a + b) * 0.5 * gain


def motor(dur, gain=1.0):
    """the electric train's motors winding up and down"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 120 + 160 * np.sin(np.pi * t_ / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * 0.2 + filt(pink(n), "band", (100, 500)) * 0.5) * env_ar(n, 0.6, 0.8) * gain


def putt(dur, gain=1.0):
    """a 1920s launch's engine"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return filt(noise(n), "band", (80, 500)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * t_))) * env_ar(n, 0.3, 0.5) * 0.3 * gain


# the cover: the wheel whirs from the first frame; the clay squelches as the walls go up; the comb scratches the bands;
# the jar shrinks away into the ground
add(sfx, whir(2.9, 52, 1.0), 0.0, pan=0.0)
t = 0.15
while t < 1.9:
    add(sfx, squelch(0.7), t, pan=rng.uniform(-0.2, 0.2))
    t += rng.uniform(0.18, 0.3)
for j in range(4):
    add(sfx, scratch(0.3, 1.0), 1.75 + j * 0.15, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.6), "low", 700), 2.5, pan=0.0, gain=0.3)
add(sfx, thud(0.5, 60), 3.35, pan=0.0)
# talat khwan: oars as the market boats come down, the houses' hammers, the market
t = talat[0] + 0.5
while t < talat[1] - 0.3:
    add(sfx, splash() * 0.12, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.5
t = at(talat, 0.3)
while t < talat[1] - 0.3:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.38)
add(sfx, babble(talat[1] - talat[0] - 1.0, 0.9), talat[0] + 0.8, pan=0.1, gain=0.18)
# cut: the hoes and the baskets thrown, then the river rushing through as the plug opens
t = cut[0] + 0.4
while t < at(cut, 0.85):
    add(sfx, hoe(0.8), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.22, 0.34)
add(sfx, babble(cut[1] - cut[0] - 1.5, 0.6), cut[0] + 0.5, pan=-0.2, gain=0.12)
add(sfx, rush(cut[1] - at(cut, 0.15), 1.0), at(cut, 0.15), pan=0.15)
# fort: the boats' oars, the settlers' feet, the bricklayers' taps, the fort's cannon at the end
t = fort[0] + 0.4
while t < at(fort, 0.55):
    add(sfx, splash() * 0.13, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.45
t = at(fort, 0.42)
while t < at(fort, 0.75):
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
t = at(fort, 0.5)
while t < fort[1] - 0.4:
    add(sfx, knock(0.35), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.16, 0.3)
add(sfx, thud(0.9, 52), fort[1] - 0.6, pan=0.25)
add(sfx, filt(pink(int(0.8 * SR)), "low", 400) * env_ar(int(0.8 * SR), 0.01, 0.7) * 0.4, fort[1] - 0.6, pan=0.25)
# kret: the hoes again, the water in, and the chedi's bell as it goes up on the point
t = kret[0] + 0.4
while t < at(kret, 0.8):
    add(sfx, hoe(0.8), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.22, 0.34)
add(sfx, rush(kret[1] - at(kret, 0.15), 0.9), at(kret, 0.15), pan=-0.15)
add(sfx, filt(bell(440, 2.6, decay=1.6), "low", 2300), at(kret, 0.82), pan=0.0, gain=0.16)
# mon: the kilns' fire, jars set down and clinking, the porters' feet, the jar boats' oars
add(sfx, filt(crackle(mon[1] - mon[0] - 0.5), "low", 2000), mon[0] + 0.5, pan=-0.2, gain=0.3)
t = mon[0] + 0.8
while t < mon[1] - 0.3:
    add(sfx, filt(bell(rng.uniform(300, 420), 0.5, decay=6), "low", 1800), t, pan=rng.uniform(-0.4, 0.4), gain=0.08)
    add(sfx, footstep(0.2), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.35, 0.6)
t = at(mon, 0.45)
while t < mon[1] - 0.2:
    add(sfx, splash() * 0.12, t, pan=0.3)
    t += 0.5
add(sfx, babble(mon[1] - mon[0] - 1.0, 0.7), mon[0] + 0.6, pan=0.1, gain=0.12)
# durian: the boats' paddles down the khlong, the vendors calling
t = durian[0] + 0.3
while t < durian[1] - 0.2:
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, creak(0.5) * 0.18, t + 0.25, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.4, 0.55)
add(sfx, babble(durian[1] - durian[0] - 1.0, 0.8), durian[0] + 0.6, pan=0.2, gain=0.15)
# hall: the launch's engine down to the pier, the officials' feet, a gong as the flag goes up
add(sfx, putt(at(hall, 0.45) - hall[0], 1.0), hall[0], pan=-0.2)
t = at(hall, 0.42)
while t < at(hall, 0.75):
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
n = int(1.2 * SR)
add(sfx, filt(noise(n), "band", (300, 900)) * env_ar(n, 0.1, 0.4) * 0.1, at(hall, 0.66), pan=0.0)  # the halyard
add(sfx, gong(74, 2.6, 0.25), at(hall, 0.9), pan=0.0)
# the grow shot: a pop per block, traffic, the bridges' decks going in (low thuds)
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
for p in (0.6, 0.82):
    add(sfx, thud(0.6, 64), at(grow, p), pan=0.0)
# purple: the train's motors over the river, the door chime at the station, the first day's crowd cheering
add(sfx, motor(at(purple, 0.62) - purple[0], 1.0), purple[0], pan=-0.3)
add(sfx, chime(1.0), at(purple, 0.64), pan=0.1)
add(sfx, crowd(purple[1] - purple[0] - 0.8), purple[0] + 0.4, pan=0.1, gain=0.22)
add(sfx, motor(purple[1] - at(purple, 0.82), 0.8), at(purple, 0.82), pan=0.3)
# the landing: the chedi's bell, candles lit (soft plucks), lanterns
add(sfx, filt(bell(392, 3.2, decay=1.2), "low", 2300), today[0] + 0.2, pan=0.0, gain=0.2)
t = today[0] + 0.4
while t < DUR - 3.5:
    add(sfx, filt(pluck(rng.choice(PENTA[3:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.35, 0.65)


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


order = [talat, cut, fort, kret, mon, durian, hall, grow, purple, today]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.9
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_nonthaburi.wav", music, amb, sfx)
print("wrote public/soundtrack_nonthaburi.wav", {"hero": round(hero[0], 2), "purple": round(purple[0], 2)})
