"""Phang Nga soundtrack: a southern palette (the nora's pi reed and klong, ching, ranat bars) over the Andaman, under a small
sound for everything that appears or moves: the mallet ringing on the chisel down เกาะตาปู, chips falling into the sea, stone
grinding as the block becomes the nail's waist, a longtail's engine round its foot; the refugees' poles and footsteps and the
huts' posts knocked in; the governor's drums and the crowd; the shovels, baskets and running water of the sluices; the
dredge's engine and the bucket chain's clank; the longtails leaving ท่าด่าน; the dredge winding down at the crash; the town's
pops and traffic; the tour boats and the crowd at เขาพิงกัน; fireworks at the end. Ambience is a sequence of places: the bay's
swell, the river landing, the valley forest, the mine's water, the mangrove channel, the town bed, the bay again. All code
(no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/phangnga/timeline.ts out/timeline_phangnga.json
      python3 scripts/soundtrack_phangnga.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_phangnga.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_phangnga.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, refuge, found, tin, dredge, park, crash, grow, tapu, today = (
    B("hero"), B("refuge"), B("found"), B("tin"), B("dredge"), B("park"), B("crash"), B("grow"), B("tapu"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81]
D, G, Bm, A, Em = [50, 57, 62, 66], [43, 50, 55, 59], [47, 54, 59, 62], [45, 52, 57, 61], [52, 59, 64, 67]
sections = (
    (0.0, refuge[0], Bm, 0.9),
    (refuge[0], found[0], Em, 0.95),
    (found[0], tin[0], D, 1.0),
    (tin[0], dredge[0], G, 0.95),
    (dredge[0], park[0], A, 1.0),
    (park[0], crash[0], D, 0.95),
    (crash[0], grow[0], Bm, 0.9),
    (grow[0], tapu[0], G, 1.0),
    (tapu[0], DUR, [50, 57, 62, 66, 69], 1.05),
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
pi_line(refuge[0], refuge[1], 0.05)
khlui_line(refuge[0] + 0.4, refuge[1], 0.04)
klong(found[0] + 0.1, found[1], 0.11)
pi_line(found[0], found[1], 0.06)
ranat_line(tin[0], tin[1], 0.1, prob=0.7)
klong(tin[0] + 0.6, tin[1], 0.06)
ranat_line(dredge[0], dredge[1], 0.1, prob=0.75)
klong(dredge[0] + 0.2, dredge[1], 0.08)
khlui_line(park[0], park[1], 0.07)
ranat_line(park[0], park[1], 0.07, prob=0.5)
pi_line(crash[0], crash[1], 0.06)
ranat_line(crash[0] + 1.0, crash[1], 0.06, prob=0.45)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(tapu[0], DUR - 3.0, 0.13, prob=0.85)
pi_line(tapu[0], DUR - 3.0, 0.05)
klong(tapu[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the bay's swell on the mangrove and the karst: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the bay under the cover; the river landing (a soft lapping); the valley forest under the hall (wind); the mine's water;
# the mangrove channel; the town bed from the 1960s; the bay again at เกาะตาปู
add(amb, surf_bed(0.13, 0.09) * on(0, refuge[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * TT) ** 2) * on(refuge[0], found[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(found[0], tin[0] + 0.3) * 0.11, 0)
add(amb, filt(pink(N), "band", (300, 1500)) * on(tin[0], park[0] + 0.3) * 0.07, 0, pan=0.3)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * TT) ** 2) * on(park[0], crash[0] + 0.3) * 0.11, 0, pan=-0.3)
add(amb, surf_bed(0.12, 0.1) * on(tapu[0], DUR - 1.0), 0, pan=0.4)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1955) / 60, 0, 1) * 0.12, 0)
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



def chisel(gain=1.0):
    """a mallet on a chisel into stone: a dull knock and a short ring"""
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    ring = (np.sin(2 * np.pi * 980 * t) * 0.4 + np.sin(2 * np.pi * 1420 * t) * 0.25) * np.exp(-t * 30)
    knock_ = filt(noise(n), "band", (300, 1500)) * np.exp(-t * 70) * 0.5
    return filt(ring + knock_, "low", 2300) * 0.6 * gain


def grind(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (120, 700)) * (0.6 + 0.4 * np.sin(2 * np.pi * 5 * t)) * np.sin(np.pi * t / dur) * 0.25 * gain


def longtail(dur, gain=1.0):
    """a longtail's car engine on its long shaft: a raspy putter"""
    return engine(dur, 62, gain, 13.0)


def water_run(dur, gain=1.0):
    n = int(dur * SR)
    return filt(noise(n), "band", (400, 1800)) * (0.7 + 0.3 * filt(noise(n), "low", 6)) * env_ar(n, 0.3, 0.5) * 0.12 * gain


# the cover: the mallet rings on the chisel down the nail, chips patter into the sea, the stone grinds as the block becomes
# the waist; a longtail putters round its foot; a low gong as it stands finished
t = 0.05
while t < 1.9:
    add(sfx, chisel(0.9), t, pan=-0.1 + 0.2 * t / 1.9)
    add(sfx, tick(0.5), t + 0.07, pan=0.0)
    if rng.random() < 0.5:
        add(sfx, splash() * 0.15, t + 0.25, pan=-0.1)
    t += 0.35
add(sfx, grind(1.8, 0.8), 0.1, pan=0.0)
add(sfx, gong(70, 3.0, 0.28), 1.95, pan=0.0)
add(sfx, longtail(1.8, 0.6), 1.5, pan=-0.3)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 3.3, pan=0.0, gain=0.4)  # the giant folds away
# the refugees: the boats' poles and splashes, hulls on the landing, footsteps, the huts' posts knocked in, voices
for k in range(4):
    add(sfx, splash() * 0.22, at(refuge, 0.05 + 0.08 * k), pan=0.3)
    add(sfx, thud(0.3, 85), at(refuge, 0.42 + 0.03 * k), pan=0.2)
t = at(refuge, 0.33)
while t < refuge[1] - 0.2:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.22
for k in range(7):
    add(sfx, thud(0.3, rng.uniform(110, 150)), at(refuge, 0.48 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.5), at(refuge, 0.5 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, babble(2.4, 0.9), at(refuge, 0.5), pan=0.0, gain=0.25)
# 2383: the governor's boat, the drums of the procession, the hall's posts, the crowd, a gong when he reaches it
add(sfx, oars(1.6, 0.8), found[0] + 0.1, pan=0.3)
t = at(found, 0.28)
while t < at(found, 0.85):
    add(sfx, drum(rng.uniform(90, 110), 56, 0.25, 0.7), t, pan=-0.1, gain=0.5)
    add(sfx, footstep(0.3), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
for k in range(5):
    add(sfx, thud(0.3, rng.uniform(90, 130)), at(found, 0.02 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, crowd(found[1] - at(found, 0.2)), at(found, 0.2), pan=0.1, gain=0.18)
add(sfx, gong(74, 2.6, 0.24), at(found, 0.86), pan=0.0)
# the sluices: shovels in the pit, the baskets tipped into the trough, the water running
add(sfx, water_run(tin[1] - tin[0], 1.0), tin[0], pan=0.2)
t = tin[0] + 0.2
while t < tin[1] - 0.2:
    add(sfx, thud(0.25, rng.uniform(140, 190)), t, pan=rng.uniform(-0.5, 0.0))
    if rng.random() < 0.5:
        m = int(0.25 * SR)
        add(sfx, filt(noise(m), "band", (300, 1200)) * env_ar(m, 0.02, 0.2) * 0.2, t + 0.2, pan=0.3)
    t += 0.42
add(sfx, babble(2.0, 1.0), at(tin, 0.4), pan=-0.2, gain=0.2)
# the dredge: the pond dug (thuds), the hull floated (a splash), the works hammered on, then the engine and the bucket clank
for k in range(5):
    add(sfx, thud(0.3, rng.uniform(70, 100)), at(dredge, 0.02 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
add(sfx, splash() * 0.5, at(dredge, 0.22), pan=0.0)
for k in range(8):
    add(sfx, filt(clink(), "low", 2100), at(dredge, 0.3 + 0.04 * k), pan=rng.uniform(-0.4, 0.4), gain=0.45)
add(sfx, engine(dredge[1] + 0.4 - at(dredge, 0.42), 40, 0.8, 3.0), at(dredge, 0.42), pan=-0.2)
t = at(dredge, 0.45)
while t < dredge[1]:
    add(sfx, filt(clink(), "low", 1900), t, pan=-0.1, gain=0.28)
    t += 0.5
# the park: the longtails leave the pier, the mangrove's birds
add(sfx, longtail(park[1] - park[0] - 0.4, 0.9), park[0] + 0.2, pan=0.2)
add(sfx, babble(1.4, 0.9), park[0] + 0.3, pan=-0.3, gain=0.2)
for k in range(3):
    add(sfx, filt(chirp_bird(), "low", 2200), at(park, 0.25 + 0.2 * k), pan=rng.uniform(-0.6, 0.6), gain=0.6)
# the crash: the dredge's engine winds down, the bucket chain slows and stops (clanks spreading out), a last hiss, a low gong;
# footsteps going away
n = int(1.6 * SR)
tt = np.arange(n) / SR
add(sfx, engine(1.6, 40, 0.8, 3.0) * np.linspace(1, 0, n), crash[0], pan=-0.2)
t, step = crash[0] + 0.2, 0.5
while t < crash[0] + 1.6:
    add(sfx, filt(clink(), "low", 1700), t, pan=-0.1, gain=0.25)
    t += step
    step *= 1.35
n = int(1.2 * SR)
add(sfx, filt(pink(n), "band", (200, 900)) * np.linspace(1, 0, n) * 0.18, crash[0] + 1.4, pan=0.0)
add(sfx, gong(62, 3.0, 0.26), crash[0] + 1.6, pan=0.0)
t = crash[0] + 2.0
while t < crash[0] + 4.6:
    add(sfx, footstep(0.22 * (1 - (t - crash[0] - 2.0) / 3.0)), t, pan=0.3)
    t += 0.36
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# เกาะตาปู: the tour boats' engines, the crowd on the beach, a bell
add(sfx, longtail(tapu[1] - tapu[0], 0.7), tapu[0], pan=-0.3)
add(sfx, babble(today[1] - tapu[0], 1.2), tapu[0] + 0.6, pan=0.2, gain=0.3)
add(sfx, crowd(today[1] - tapu[0]), tapu[0] + 0.8, pan=-0.2, gain=0.18)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(tapu, 0.3), pan=0.0, gain=0.14)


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


order = [refuge, found, tin, dredge, park, crash, grow, tapu]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 3.3
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_phangnga.wav", music, amb, sfx)
print("wrote public/soundtrack_phangnga.wav", {"hero": round(hero[0], 2), "tapu": round(tapu[0], 2)})
