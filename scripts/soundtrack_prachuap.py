"""Prachuap Khiri Khan soundtrack: a central Thai palette (ranat bars, the khlui's breathy line, a pi reed for the royal
beats, klong and ching) over the sea, under a small sound for everything that appears or moves: the telescope's brass
sections sliding and clicking home, the gantry's rope, a hush and a low gong as the sun goes black; oars and the steamer's
whistle at หว้ากอ, the courtiers' voices, a second hush at totality; sails, the porters' feet and posts knocked in at
อ่าวเกาะหลัก; rails dropped and spiked, the first train's chuff and whistle and its brakes at the terminus; the landing craft's
engines and the surf, the airmen's boots, a biplane's engine taking off (no gunfire: §3.6a); the procession's drum and a
temple bell on เขาช่องกระจก; the town's pops, traffic and a passing train; the Science Day crowd; fireworks at the end.
Ambience is a sequence of places: the open shore, the camp's surf, the town beach, the bay of อ่าวมะนาว, the hill's
wind, the town bed. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/prachuap/timeline.ts out/timeline_prachuap.json
      python3 scripts/soundtrack_prachuap.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_prachuap.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_prachuap.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, eclipse, kolak, rail, manao, relics, grow, science, today = (
    B("hero"), B("eclipse"), B("kolak"), B("rail"), B("manao"), B("relics"), B("grow"), B("science"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81]
D, G, Bm, A, Em = [50, 57, 62, 66], [43, 50, 55, 59], [47, 54, 59, 62], [45, 52, 57, 61], [52, 59, 64, 67]
sections = (
    (0.0, eclipse[0], Bm, 0.9),
    (eclipse[0], kolak[0], Em, 0.85),
    (kolak[0], rail[0], D, 1.0),
    (rail[0], manao[0], G, 1.0),
    (manao[0], relics[0], Bm, 0.9),
    (relics[0], grow[0], G, 0.95),
    (grow[0], science[0], D, 1.0),
    (science[0], DUR, [50, 57, 62, 66, 69], 1.05),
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


khlui_line(0.3, hero[1], 0.06)
pi_line(eclipse[0], eclipse[1], 0.06)
klong(eclipse[0] + 0.3, at(eclipse, 0.6), 0.08)
ranat_line(kolak[0], kolak[1], 0.09, prob=0.6)
khlui_line(kolak[0], kolak[1], 0.05)
ranat_line(rail[0], rail[1], 0.1, prob=0.7)
klong(rail[0] + 0.5, rail[1], 0.07)
khlui_line(manao[0], manao[1], 0.06)
klong(manao[0] + 0.4, manao[1], 0.06)
pi_line(relics[0], relics[1], 0.06)
klong(relics[0] + 0.2, relics[1], 0.09)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(science[0], DUR - 3.0, 0.13, prob=0.85)
khlui_line(science[0], DUR - 3.0, 0.05)
klong(science[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """waves on a beach: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 900)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the open shore under the cover; the camp's surf; the town beach; อ่าวมะนาว; the hill's wind; the town bed from the 1960s
add(amb, surf_bed(0.12, 0.09) * on(0, eclipse[0] + 0.5), 0, pan=0.2)
add(amb, surf_bed(0.16, 0.12) * on(eclipse[0], kolak[0] + 0.3), 0, pan=0.4)
add(amb, surf_bed(0.12, 0.1) * on(kolak[0], rail[0] + 0.5), 0, pan=0.3)
add(amb, surf_bed(0.15, 0.13) * on(manao[0], relics[0] + 0.3), 0, pan=-0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(relics[0], grow[0]) * 0.12, 0)
add(amb, surf_bed(0.09, 0.1) * on(science[0], DUR - 1.0), 0, pan=0.4)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1955) / 60, 0, 1) * 0.14, 0)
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


def tick(gain=1.0):
    n = int(0.05 * SR)
    return filt(noise(n), "band", (900, 2200)) * np.exp(-np.arange(n) / SR * 120) * 0.35 * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def brass_slide(dur=0.6, gain=1.0):
    """a brass tube sliding in its sleeve: a soft rising hiss, then a metallic click home"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    hiss = filt(noise(n), "band", (400, 1600)) * np.sin(np.pi * t / dur) * 0.12
    m = int(0.12 * SR)
    tt = np.arange(m) / SR
    click = (np.sin(2 * np.pi * 1180 * tt) * 0.5 + np.sin(2 * np.pi * 1630 * tt) * 0.3) * np.exp(-tt * 45) * 0.5
    out = np.zeros(n + m)
    out[:n] += hiss
    out[n - m // 3 : n - m // 3 + m] += click
    return filt(out, "low", 2300) * gain


def oars(dur, gain=1.0):
    out = np.zeros(int(dur * SR) + SR)
    t = 0.0
    while t < dur:
        k = int(t * SR)
        s = filt(noise(int(0.3 * SR)), "band", (200, 900)) * env_ar(int(0.3 * SR), 0.05, 0.22) * 0.3
        out[k : k + len(s)] += s
        t += 0.85
    return out * gain


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def prop_plane(dur, gain=1.0):
    """a radial engine running up: a buzzing low tone rising in pitch and level"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 55 + 45 * np.clip(t / dur, 0, 1)
    buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.12
    return filt(buzz, "low", 900) * env_ar(n, 0.3, 0.5) * (0.4 + 0.6 * t / dur) * gain


def hush(dur, gain=1.0):
    """the air going still at totality: a low falling swell"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 300) * np.sin(np.pi * t / dur) * 0.35 * gain + np.sin(2 * np.pi * 55 * t) * np.sin(np.pi * t / dur) * 0.08 * gain


# the cover: two sections slide out and click home, the last comes down on the gantry's rope; the tube swings up (a creak);
# the hush and a low gong as the sun goes black (~2.4 s)
add(sfx, brass_slide(0.55, 1.0), 0.0, pan=-0.2)
add(sfx, filt(creak(0.6), "low", 1800) * 0.35, 0.1, pan=0.1)  # the rope
add(sfx, brass_slide(0.6, 1.0), 0.6, pan=-0.1)
add(sfx, brass_slide(0.5, 0.9), 0.85, pan=0.0)
add(sfx, filt(creak(0.9), "low", 1600) * 0.4, 1.05, pan=0.0)  # the tube swinging up
add(sfx, hush(2.4, 0.8), 1.0, pan=0.0)
add(sfx, gong(70, 3.0, 0.3), 2.35, pan=0.0)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 3.3, pan=0.0, gain=0.4)  # the telescope folds away
# the eclipse: the steamer's whistle, oars, the courtiers' voices, the party's feet; the hush and a gong at totality
add(sfx, filt(steam_whistle(1.0), "low", 1800), eclipse[0] + 0.2, pan=-0.4, gain=0.25)
add(sfx, oars(at(eclipse, 0.45) - eclipse[0]), eclipse[0] + 0.3, pan=0.2, gain=0.8)
add(sfx, babble(eclipse[1] - eclipse[0] - 1.0, 0.8), eclipse[0] + 0.5, pan=-0.1, gain=0.25)
t = at(eclipse, 0.36)
while t < at(eclipse, 0.72):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.32
add(sfx, hush(2.2, 0.9), at(eclipse, 0.62), pan=0.0)
add(sfx, gong(66, 3.2, 0.3), at(eclipse, 0.9), pan=0.0)
# อ่าวเกาะหลัก: sails flapping, the hulls grounding, porters' feet, posts knocked in as the seat and houses go up
for k in range(3):
    add(sfx, filt(whoosh(0.5, 0.4), "low", 1300), at(kolak, 0.05 + 0.08 * k), pan=0.3 - 0.3 * k, gain=0.3)
    add(sfx, thud(0.35, 80), at(kolak, 0.48 + 0.04 * k), pan=0.3 - 0.3 * k)
t = at(kolak, 0.45)
while t < kolak[1] - 0.2:
    add(sfx, footstep(0.35), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.3
for k in range(9):
    add(sfx, thud(0.3, rng.uniform(100, 140)), at(kolak, 0.32 + 0.06 * k), pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.5), at(kolak, 0.34 + 0.06 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, babble(kolak[1] - kolak[0] - 1.5, 0.8), kolak[0] + 1.0, pan=0.1, gain=0.22)
# the railway: rails dropped and spiked down the line, then the first train's chuff, whistle and brakes at the terminus
t = rail[0] + 0.2
while t < at(rail, 0.42):
    add(sfx, thud(0.25, 120), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, filt(clink(), "low", 2200), t + 0.06, pan=rng.uniform(-0.3, 0.3), gain=0.4)
    t += 0.22
t = at(rail, 0.42)
k = 0
while t < at(rail, 0.82):
    add(sfx, filt(chuff(), "low", 1800), t, pan=-0.1, gain=0.4 * (1.0 - 0.5 * (t - at(rail, 0.42)) / (at(rail, 0.4) - rail[0] + 1e-6)))
    t += 0.28 + 0.02 * k
    k += 1
add(sfx, filt(steam_whistle(1.2), "low", 1900), at(rail, 0.45), pan=-0.2, gain=0.3)
add(sfx, filt(noise(int(0.8 * SR)), "band", (300, 1200)) * env_ar(int(0.8 * SR), 0.05, 0.6) * 0.12, at(rail, 0.8), pan=0.0)
add(sfx, gong(88, 2.4, 0.2), at(rail, 0.86), pan=0.0)
# อ่าวมะนาว: the landing craft's engines and the surf, the airmen's boots, the biplane running up and climbing out
add(sfx, engine(at(manao, 0.55) - manao[0], 46, 0.9), manao[0], pan=0.3)
for k in range(4):
    add(sfx, splash() * 0.35, at(manao, 0.42 + 0.04 * k), pan=0.2 - 0.15 * k)
t = at(manao, 0.05)
while t < at(manao, 0.38):
    add(sfx, footstep(0.4), t, pan=-0.3 + rng.uniform(-0.1, 0.1))
    t += 0.24
t = at(manao, 0.45)
while t < at(manao, 0.8):
    add(sfx, footstep(0.3), t, pan=0.3)
    t += 0.3
add(sfx, prop_plane(manao[1] - at(manao, 0.45), 1.0), at(manao, 0.45), pan=-0.2)
add(sfx, drum(70, 50, 0.6, 0.5), at(manao, 0.05), pan=0.0)
# the relics: the procession's drum and feet up the stair, a temple bell as the urn reaches the chedi
t = at(relics, 0.14)
while t < at(relics, 0.74):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.34
for k in range(3):
    add(sfx, filt(bell(392 + 49 * k, 2.4, decay=1.8), "low", 2300), at(relics, 0.78 + 0.05 * k), pan=-0.2 + 0.2 * k, gain=0.14)
add(sfx, gong(82, 3.0, 0.25), at(relics, 0.8), pan=0.0)
add(sfx, filt(chirp_bird(), "low", 2000), at(relics, 0.3), pan=0.6, gain=0.5)  # the hill's monkeys and birds
# the grow shot: a pop per block, traffic, a passing train
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
add(sfx, engine(3.0, 60, 0.6, 12.0), at(grow, 0.3), pan=-0.5)
# Science Day: the crowd, the telescope wheeled up and aimed (a slide and click), a bell
add(sfx, babble(today[1] - science[0], 1.2), science[0], pan=0.2, gain=0.3)
add(sfx, crowd(today[1] - science[0]), science[0] + 0.3, pan=-0.2, gain=0.18)
add(sfx, brass_slide(0.6, 0.8), at(science, 0.08), pan=0.1)
add(sfx, brass_slide(0.5, 0.7), at(science, 0.18), pan=0.0)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(science, 0.3), pan=0.0, gain=0.14)
t = science[0] + 0.5
while t < today[1]:
    add(sfx, footstep(0.25), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT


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


order = [eclipse, kolak, rail, manao, relics, grow, science]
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
mix = master("public/soundtrack_prachuap.wav", music, amb, sfx)
print("wrote public/soundtrack_prachuap.wav", {"hero": round(hero[0], 2), "science": round(science[0], 2)})
