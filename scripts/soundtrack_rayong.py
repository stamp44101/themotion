"""Rayong soundtrack: a central Thai palette (ranat bars, the khlui's breathy line, the pi reed: Phra Aphai Mani's pipe
opens the clip, klong and ching) over the gulf, under a small sound for everything that appears or moves: the chisel and
mallet ringing on the mermaid's rock, chips falling, a stone grinding as the block becomes a tail, the fin's slap and
splash; Phraya Tak's march (the elephant's tread, the drum, feet), the camp's posts knocked in, the men's drill calls;
the poet's footsteps and the ferry's pole; the river town's boats, porters and market voices; the pipe barge's engine,
the winch, the valve and the flare's roar at มาบตาพุด; the estate's cranes and clanks, a ship's horn; the town's pops and
traffic; the ferries' engines and the beach crowd at หาดทรายแก้ว; fireworks at the end. Ambience is a sequence of places:
the open shore, the town by the river, the river landing, the beach at มาบตาพุด, the industrial hum, the town bed, the
island's surf. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/rayong/timeline.ts out/timeline_rayong.json
      python3 scripts/soundtrack_rayong.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_rayong.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_rayong.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, taksin, sunthorn, oldtown, gas, estate, grow, samet, today = (
    B("hero"), B("taksin"), B("sunthorn"), B("oldtown"), B("gas"), B("estate"), B("grow"), B("samet"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.9  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 96 bpm)
BEAT = 60 / 96
PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81]
D, G, Bm, A, Em = [50, 57, 62, 66], [43, 50, 55, 59], [47, 54, 59, 62], [45, 52, 57, 61], [52, 59, 64, 67]
sections = (
    (0.0, taksin[0], Bm, 0.9),
    (taksin[0], sunthorn[0], Em, 0.95),
    (sunthorn[0], oldtown[0], D, 0.9),
    (oldtown[0], gas[0], G, 1.0),
    (gas[0], estate[0], Bm, 0.95),
    (estate[0], grow[0], A, 1.0),
    (grow[0], samet[0], D, 1.0),
    (samet[0], DUR, [50, 57, 62, 66, 69], 1.05),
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


pi_line(0.2, hero[1], 0.07)  # Phra Aphai Mani's pipe under the mermaid
pi_line(taksin[0], taksin[1], 0.06)
klong(taksin[0] + 0.2, taksin[1], 0.1)
khlui_line(sunthorn[0], sunthorn[1], 0.07)
ranat_line(oldtown[0], oldtown[1], 0.1, prob=0.7)
khlui_line(oldtown[0], oldtown[1], 0.04)
ranat_line(gas[0], gas[1], 0.08, prob=0.55)
klong(gas[0] + 0.4, gas[1], 0.06)
ranat_line(estate[0], estate[1], 0.1, prob=0.75)
klong(estate[0] + 0.2, estate[1], 0.08)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
ranat_line(samet[0], DUR - 3.0, 0.13, prob=0.85)
pi_line(samet[0], DUR - 3.0, 0.05)
klong(samet[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """waves on a beach: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 900)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


# the open shore under the cover; the fields round วัดลุ่ม (wind); the river (a soft lapping); the river landing; the beach
# at มาบตาพุด; the estate's hum; the island's surf; the town bed from the 1960s
add(amb, surf_bed(0.13, 0.09) * on(0, taksin[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(taksin[0], sunthorn[0] + 0.3) * 0.11, 0)
add(amb, filt(pink(N), "band", (150, 700)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * TT) ** 2) * on(sunthorn[0], gas[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, surf_bed(0.14, 0.12) * on(gas[0], estate[0] + 0.3), 0, pan=0.3)
add(amb, filt(pink(N), "low", 220) * on(estate[0], grow[0] + 0.5) * 0.13, 0, pan=-0.3)
add(amb, surf_bed(0.12, 0.1) * on(samet[0], DUR - 1.0), 0, pan=0.4)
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


# the cover: the mallet rings on the chisel down the tail, chips patter, the stone grinds as the block becomes a tail; the
# fin lifts (a whoosh) and slaps the shallows (a splash and a low gong)
t = 0.05
while t < 1.9:
    add(sfx, chisel(0.9), t, pan=0.1 + 0.3 * t / 1.9)
    add(sfx, tick(0.5), t + 0.07, pan=0.2)
    t += 0.35
add(sfx, grind(1.8, 0.8), 0.1, pan=0.2)
add(sfx, filt(whoosh(0.6, 0.5), "low", 1400), 1.95, pan=0.3, gain=0.5)
add(sfx, splash() * 0.8, 2.35, pan=0.4)
add(sfx, gong(70, 3.0, 0.28), 2.4, pan=0.0)
add(sfx, filt(whoosh(0.8, 0.5), "low", 1400), 3.3, pan=0.0, gain=0.4)  # the mermaid folds away
# Phraya Tak's army: the elephant's heavy tread and the drum, the men's feet; the camp's posts; the drill calls
t = taksin[0] + 0.3
while t < at(taksin, 0.58):
    add(sfx, thud(0.45, 62), t, pan=-0.2)
    t += 0.62
t = taksin[0] + 0.2
while t < at(taksin, 0.58):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.18
add(sfx, drum(70, 50, 0.6, 0.5), taksin[0] + 0.1, pan=0.0)
for k in range(6):
    add(sfx, thud(0.3, rng.uniform(100, 140)), at(taksin, 0.47 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
    add(sfx, tick(0.5), at(taksin, 0.49 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))
t = at(taksin, 0.75)
while t < taksin[1] - 0.2:
    add(sfx, babble(0.35, 1.4), t, pan=0.0, gain=0.3)  # the drill call
    add(sfx, footstep(0.5), t + 0.4, pan=-0.2)
    add(sfx, footstep(0.5), t + 0.42, pan=0.2)
    t += 0.9
_n = int(0.9 * SR)
_tt = np.arange(_n) / SR
_trumpet = np.sign(np.sin(2 * np.pi * np.cumsum(180 + 120 * np.sin(np.pi * _tt / 0.9)) / SR)) * np.sin(np.pi * _tt / 0.9) * 0.1
add(sfx, filt(_trumpet, "low", 1200), at(taksin, 0.2), pan=-0.3, gain=0.35)  # the elephant
# the poet: footsteps, the ferryman's pole in the water, birds
t = sunthorn[0] + 0.2
while t < sunthorn[1] - 0.2:
    k = (t - sunthorn[0]) / (sunthorn[1] - sunthorn[0])
    if not 0.44 < k < 0.66:
        add(sfx, footstep(0.3), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.34
for k in range(3):
    add(sfx, splash() * 0.25, at(sunthorn, 0.47 + 0.06 * k), pan=0.2)
add(sfx, filt(chirp_bird(), "low", 2000), at(sunthorn, 0.2), pan=0.6, gain=0.6)
# the river town: the boats' poles, hulls bumping the landing, the porters, market voices
for k in range(3):
    add(sfx, splash() * 0.2, at(oldtown, 0.1 + 0.1 * k), pan=-0.3)
    add(sfx, thud(0.3, 85), at(oldtown, 0.45 + 0.06 * k), pan=-0.2)
for k in range(5):
    add(sfx, thud(0.25, rng.uniform(110, 150)), at(oldtown, 0.02 + 0.05 * k), pan=rng.uniform(-0.4, 0.4))  # shophouses go up
t = at(oldtown, 0.4)
while t < oldtown[1] - 0.2:
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += 0.3
add(sfx, babble(oldtown[1] - oldtown[0] - 0.8, 1.0), oldtown[0] + 0.4, pan=0.1, gain=0.28)
# มาบตาพุด: the barge's engine, the winch hauling the pipe, the guests, the valve, the flare's roar
add(sfx, engine(at(gas, 0.45) - gas[0], 44, 1.0), gas[0], pan=0.3)
add(sfx, filt(creak(1.4), "low", 1600) * 0.4, at(gas, 0.4), pan=0.0)
add(sfx, babble(1.6, 1.2), at(gas, 0.52), pan=-0.1, gain=0.25)
add(sfx, filt(clink(), "low", 2200), at(gas, 0.7), pan=0.0, gain=0.6)
n = int(2.0 * SR)
add(sfx, filt(pink(n), "low", 260) * env_ar(n, 0.15, 0.8) * 0.5, at(gas, 0.72), pan=-0.1)
# the estate: cranes and clanks as the tanks go up, the tanker's horn
for k in range(10):
    add(sfx, filt(clink(), "low", 2100), at(estate, 0.05 + 0.08 * k), pan=rng.uniform(-0.5, 0.5), gain=0.45)
    add(sfx, thud(0.3, rng.uniform(70, 110)), at(estate, 0.07 + 0.08 * k), pan=rng.uniform(-0.5, 0.5))
add(sfx, engine(2.2, 52, 0.5, 4.0), at(estate, 0.35), pan=0.3)
add(sfx, filt(steam_whistle(1.4), "low", 900), at(estate, 0.6), pan=0.3, gain=0.22)  # the ship's horn, low
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.22, grow[0], pan=-0.3)
# หาดทรายแก้ว: the ferries' engines, the crowd on the sand, a bell
add(sfx, engine(at(samet, 0.5) - samet[0], 58, 0.7, 9.0), samet[0], pan=-0.3)
add(sfx, babble(today[1] - samet[0], 1.2), samet[0] + 0.6, pan=0.2, gain=0.3)
add(sfx, crowd(today[1] - samet[0]), samet[0] + 0.8, pan=-0.2, gain=0.18)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(samet, 0.3), pan=0.0, gain=0.14)
t = samet[0] + 2.5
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


order = [taksin, sunthorn, oldtown, gas, estate, grow, samet]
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
mix = master("public/soundtrack_rayong.wav", music, amb, sfx)
print("wrote public/soundtrack_rayong.wav", {"hero": round(hero[0], 2), "samet": round(samet[0], 2)})
