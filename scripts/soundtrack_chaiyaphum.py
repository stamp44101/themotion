"""Chaiyaphum soundtrack: an Isan palette (the khaen's drone and chords, a phin-like pluck, the pong lang's wooden bars, a
klong and ching) under a small sound for everything that appears or moves: the gilt giant's tread, the sword raised (a
whoosh) and pointed down (a gong), his sinking; laterite blocks set on ปรางค์กู่ and the ox carts; the column's feet, carts,
the lead elephant and the log bridge; hammers at Ban Luang and the pond's frogs; gold clinking into chests, the caravan's
bells; the army's drum and feet that halt, then a single gong and a temple bell as the shrine appears (no fighting is shown
or heard); the town's pops and traffic; the crane's whine and the statue set down, applause; wind over the tulip field and
a soft pluck for the bloom; the festival's elephants, crowd and khaen band; soft bells over the lanterns at the end. All
code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/chaiyaphum/timeline.ts out/timeline_chaiyaphum.json
      python3 scripts/soundtrack_chaiyaphum.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_chaiyaphum.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble  # noqa: E402

tl = Timeline("out/timeline_chaiyaphum.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, khmer, migrate, banluang, tribute, anouvong, grow, monument, tulip, festival, today = (
    B("hero"), B("khmer"), B("migrate"), B("banluang"), B("tribute"), B("anouvong"), B("grow"), B("monument"), B("tulip"),
    B("festival"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (lam-style A minor pentatonic, 104 bpm)
BEAT = 60 / 104
PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76]
Am, C, G, Dm, F = [45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 65], [53, 60, 65, 69]
sections = (
    (0.0, khmer[0], Am, 1.0),
    (khmer[0], migrate[0], Dm, 0.95),
    (migrate[0], banluang[0], Am, 1.0),
    (banluang[0], tribute[0], C, 1.0),
    (tribute[0], anouvong[0], G, 1.0),
    (anouvong[0], grow[0], Dm, 1.05),
    (grow[0], monument[0], C, 1.0),
    (monument[0], tulip[0], F, 1.0),
    (tulip[0], festival[0], C, 0.95),
    (festival[0], DUR, [45, 52, 57, 60, 64], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.09 * lvl)
    # the khaen carries the whole clip: a drone and the section's chord
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1700), "low", 2100), t0, gain=0.07 * lvl)


def phin_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    """a plucked lute line (phin-like): pentatonic steps, a little bright"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 0.9, bright=0.8), "low", 2300), t, pan=rng.uniform(-0.35, 0.35), gain=amp)
        t += step


def ponglang_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the pong lang's wooden bars (a ranat voice, darker)"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i] - 12, 0.5), "low", 1800), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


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


phin_line(0.4, hero[1], 0.05, prob=0.5)
ponglang_line(khmer[0], khmer[1], 0.07, prob=0.55)
klong(migrate[0], migrate[1], 0.09, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
phin_line(migrate[0] + 0.5, migrate[1], 0.06, prob=0.6)
phin_line(banluang[0], banluang[1], 0.08, prob=0.7)
klong(banluang[0] + 1.0, banluang[1], 0.06)
ponglang_line(tribute[0], tribute[1], 0.08, prob=0.7)
klong(tribute[0], tribute[1], 0.07)
klong(anouvong[0], at(anouvong, 0.62), 0.11, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.6, 0))
phin_line(at(anouvong, 0.66), anouvong[1], 0.05, step=BEAT, prob=0.6)
ponglang_line(grow[0], grow[1], 0.1, prob=0.8)
klong(grow[0] + 0.6, grow[1], 0.08)
phin_line(monument[0], monument[1], 0.08, prob=0.65)
klong(monument[0] + 0.5, monument[1], 0.06)
phin_line(tulip[0], tulip[1], 0.07, prob=0.55)
ponglang_line(festival[0], DUR - 3.0, 0.1, prob=0.8)
phin_line(festival[0] + 0.5, DUR - 3.0, 0.07, prob=0.7)
klong(festival[0], DUR - 3.0, 0.09, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the forest's wind at the cover and the prang; the plain's wind on the tulip field; the town bed from the grow shot
wind_on = (1 - ramp_(migrate[0], migrate[0] + 2)) + ramp_(tulip[0], tulip[0] + 1.0) * (1 - ramp_(festival[0], festival[0] + 1.2))
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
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


add(amb, frogs(anouvong[1] - banluang[0]), banluang[0], pan=-0.3, gain=0.8)  # Nong Pla Thao
add(amb, frogs(DUR - festival[0] - 4), festival[0], pan=0.3, gain=0.5)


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


def stone(gain=1.0):
    """a laterite block set down: a dull low knock with grit"""
    n = int(0.2 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 75 * t_) * np.exp(-t_ * 28) * 0.7 + filt(noise(n), "band", (180, 900)) * np.exp(-t_ * 45) * 0.5) * gain


def hum(dur, f=100, gain=1.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t_) + 0.3 * np.sin(2 * np.pi * 2 * f * t_)) * env_ar(n, 0.6, 0.8) * 0.05 * gain


def cowbell(gain=1.0):
    """a wooden ox/elephant bell (kalo): a hollow two-tone knock"""
    n = int(0.3 * SR)
    t_ = np.arange(n) / SR
    v = np.sin(2 * np.pi * 420 * t_) * np.exp(-t_ * 14) + 0.6 * np.sin(2 * np.pi * 610 * t_) * np.exp(-t_ * 18)
    return filt(v, "low", 1800) * 0.3 * gain


def applause(dur, gain=1.0):
    n = int(dur * SR)
    claps = np.zeros(n)
    k = 0
    while k < n - 400:
        claps[k] += rng.uniform(0.3, 1.0)
        k += int(rng.exponential(0.006) * SR) + 1
    v = filt(claps, "band", (500, 2200))
    return filt(v, "low", 2300) * env_ar(n, 0.3, 0.9) * 0.4 * gain


# the cover: the giant's tread shakes the forest, the sword goes up (a whoosh), it points down (a gong, a shimmer on the
# ring of light), he sinks into the forest (a low rumble over 1 s)
add(sfx, thud(1.0, 62), 0.08, pan=0.0)
add(sfx, filt(pink(int(0.6 * SR)), "low", 260) * env_ar(int(0.6 * SR), 0.02, 0.5) * 0.35, 0.1, pan=0.0)
add(sfx, filt(whoosh(1.1, 0.6), "low", 1400), 0.15, pan=-0.1, gain=0.55)
add(sfx, filt(whoosh(0.7, 0.4), "low", 1400), 1.75, pan=0.1, gain=0.5)
add(sfx, gong(74, 2.8, 0.28), 2.35, pan=0.0)
add(sfx, filt(bell(523, 2.0, decay=1.6), "low", 2300), 2.45, pan=0.15, gain=0.14)
add(sfx, filt(pink(int(1.2 * SR)), "low", 280) * env_ar(int(1.2 * SR), 0.3, 0.7) * 0.32, 2.7, pan=0.0)
# ปรางค์กู่: ox carts creak in, blocks set down course by course, the builders' voices
t = khmer[0] + 0.3
while t < khmer[1] - 0.2:
    add(sfx, stone(0.5), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.4:
        add(sfx, creak(0.5) * 0.25, t + 0.12, pan=0.35)
    if rng.random() < 0.3:
        add(sfx, cowbell(0.6), t + 0.2, pan=0.4)
    t += rng.uniform(0.32, 0.5)
add(sfx, babble(khmer[1] - khmer[0] - 0.6, 0.6), khmer[0] + 0.3, pan=-0.1, gain=0.12)
# the migration: feet, carts, the lead elephant's rumble and call, the log bridge knocking underfoot
t = migrate[0] + 0.3
k = 0
while t < migrate[1] - 0.2:
    add(sfx, footstep(0.26), t, pan=rng.uniform(-0.4, 0.4))
    if k % 3 == 0:
        add(sfx, creak(0.45) * 0.2, t + 0.1, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
    k += 1
add(sfx, filt(rumble(1.2), "low", 400), at(migrate, 0.15), pan=0.0, gain=0.5)
add(sfx, filt(trumpet(1.0), "low", 2300), at(migrate, 0.45), pan=-0.2, gain=0.45)
for j in range(6):
    add(sfx, knock(0.4), at(migrate, 0.25) + j * 0.22, pan=-0.1 + j * 0.04)
add(sfx, babble(migrate[1] - migrate[0] - 0.4, 0.6), migrate[0] + 0.2, pan=0.2, gain=0.12)
# Ban Luang: each hut goes up with hammers; voices; the pond's frogs (ambience)
t = at(banluang, 0.1)
while t < banluang[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
add(sfx, babble(banluang[1] - at(banluang, 0.1), 0.9), at(banluang, 0.1), pan=0.1, gain=0.2)
add(sfx, filt(bell(440, 2.4, decay=1.6), "low", 2300), banluang[0] + 0.1, pan=0.0, gain=0.14)
# the tribute: the pillar raised (a thud), gold clinks into chests, the elephants' bells and a trumpet as they set off
add(sfx, thud(0.6, 70), at(tribute, 0.05), pan=0.0)
t = at(tribute, 0.08)
while t < at(tribute, 0.35):
    add(sfx, filt(clink(), "low", 2300), t, pan=rng.uniform(-0.3, 0.3), gain=0.5)
    t += rng.uniform(0.15, 0.3)
add(sfx, filt(trumpet(0.9), "low", 2300), at(tribute, 0.32), pan=0.2, gain=0.45)
t = at(tribute, 0.3)
while t < tribute[1] - 0.2:
    add(sfx, cowbell(0.8), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, footstep(0.3), t + 0.2, pan=rng.uniform(-0.3, 0.3))
    t += BEAT
# 2369: the army's war drum and feet come down from the north and halt; silence; then a gong and a temple bell as the
# shrine appears (the story says he gave his life; nothing violent is shown or heard)
halt = at(anouvong, 0.62)
t = anouvong[0] + 0.2
while t < halt:
    add(sfx, footstep(0.4), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, footstep(0.3), t + 0.08, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, filt(rumble(1.4), "low", 400), anouvong[0] + 0.8, pan=-0.2, gain=0.6)
add(sfx, filt(trumpet(1.2), "low", 2300), at(anouvong, 0.3), pan=-0.3, gain=0.5)
add(sfx, drum(110, 50, 0.6, 1.0), halt, pan=0.0, gain=0.5)
add(sfx, gong(66, 4.0, 0.36), at(anouvong, 0.7), pan=0.0)
add(sfx, filt(bell(392, 3.2, decay=1.4), "low", 2300), at(anouvong, 0.8), pan=0.1, gain=0.2)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the monument: the plinth poured (low thuds), the crane's whine as it lowers, the statue set (a heavy knock and a gong),
# the watchers' applause
for j in range(3):
    add(sfx, thud(0.4, 70), monument[0] + 0.2 + j * 0.3, pan=-0.1 + j * 0.1)
add(sfx, hum(at(monument, 0.75) - at(monument, 0.2), 130, 1.4), at(monument, 0.2), pan=-0.3)
t = at(monument, 0.25)
while t < at(monument, 0.72):
    add(sfx, tick(0.5), t, pan=-0.3)
    t += 0.3
add(sfx, stone(0.9), at(monument, 0.75), pan=0.0)
add(sfx, gong(82, 2.6, 0.25), at(monument, 0.76), pan=0.0)
add(sfx, applause(monument[1] - at(monument, 0.78) + 0.4, 0.8), at(monument, 0.78), pan=0.1)
# the tulip field: wind (ambience), a soft rising pluck as the bloom spreads, the visitors' feet and voices
t = tulip[0] + 0.2
k = 0
while t < at(tulip, 0.6):
    add(sfx, filt(pluck(PENTA[min(len(PENTA) - 1, 3 + k % 6)], 0.6, bright=0.5), "low", 2100) * 0.5, t, pan=rng.uniform(-0.6, 0.6), gain=0.35)
    t += 0.22
    k += 1
add(sfx, filt(bell(659, 2.4, decay=1.8), "low", 2300), tulip[0] + 0.1, pan=-0.1, gain=0.1)
t = at(tulip, 0.2)
while t < tulip[1] - 0.2:
    add(sfx, footstep(0.18), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT
add(sfx, babble(tulip[1] - at(tulip, 0.2), 0.5), at(tulip, 0.2), pan=0.2, gain=0.1)
# the festival: the elephants' heavy feet and calls round the ring, the crowd, the baisri bells, through the end
t = festival[0] + 0.3
while t < today[1]:
    add(sfx, thud(0.25, rng.uniform(55, 70)), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.35:
        add(sfx, cowbell(0.6), t + 0.1, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.35, 0.55)
for p in (0.1, 0.45, 0.8):
    add(sfx, filt(trumpet(rng.uniform(0.8, 1.2)), "low", 2300), at(festival, p), pan=rng.uniform(-0.4, 0.4), gain=0.4)
add(sfx, babble(today[1] - festival[0], 1.1), festival[0], pan=0.2, gain=0.24)
add(sfx, crowd(today[1] - festival[0]), festival[0] + 0.3, pan=-0.2, gain=0.14)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(festival, 0.3), pan=0.0, gain=0.16)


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


order = [khmer, migrate, banluang, tribute, anouvong, grow, monument, tulip, festival]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the lanterns at the end: soft bells rising
for i in range(6):
    add(music, filt(bell(rng.choice([392, 440, 523, 587]), 2.6, decay=1.6), "low", 2200), DUR - 5.0 + i * 0.7, pan=rng.uniform(-0.5, 0.5), gain=0.12)
for i in range(3):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 3.6 + i * 0.9, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_chaiyaphum.wav", music, amb, sfx)
print("wrote public/soundtrack_chaiyaphum.wav", {"hero": round(hero[0], 2), "festival": round(festival[0], 2)})
