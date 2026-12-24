"""Phatthalung soundtrack: the Nora ensemble (the thap goblet drums, the klong tuk, the paired mong gongs, the ching and the
trae clappers, the pi) carries the clip at the cover and the payoff; between them a southern lake palette (a pad, the pi
and a plucked line, the ranat at the town's growth). Under it a small sound for everything that appears or moves: the
giant dancer's rise and stamp; the builders' baskets and rammers at Chaiburi; the Burmese drums, the feet and the
standoff at Tha Samet; oars and hammers at Lampam; the palace carpenters, sails and the lake; the train's chuff and
whistle and the families' feet; the town's pops; the bridge's piers and its traffic, the birds of Thale Noi; the crowd
at the Nora stage; lanterns at the end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp
highs).

Run:  node scripts/export_timeline.mjs src/cities/phatthalung/timeline.ts out/timeline_phatthalung.json
      python3 scripts/soundtrack_phatthalung.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_phatthalung.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_phatthalung.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, chaiburi, war, lampam, wang, rail, grow, bridge, nora, today = (
    B("hero"), B("chaiburi"), B("war"), B("lampam"), B("wang"), B("rail"), B("grow"), B("bridge"), B("nora"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 120 bpm: the Nora pulse)
BEAT = 60 / 120
PENTA = [62, 65, 67, 69, 72, 74, 77, 79, 81]
Dm, F, C, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, chaiburi[0], Dm, 1.0),
    (chaiburi[0], war[0], F, 0.95),
    (war[0], lampam[0], Gm, 1.05),
    (lampam[0], wang[0], Dm, 0.95),
    (wang[0], rail[0], Bb, 0.95),
    (rail[0], grow[0], C, 1.0),
    (grow[0], bridge[0], F, 1.0),
    (bridge[0], nora[0], C, 1.0),
    (nora[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1500), t0, gain=0.11 * lvl)


def thap(gain=1.0, high=True):
    """the thap: a small goblet drum, a tight high 'tak' or an open low 'tum'"""
    if high:
        n = int(0.12 * SR)
        t_ = np.arange(n) / SR
        return (np.sin(2 * np.pi * 330 * t_) * np.exp(-t_ * 45) * 0.5 + filt(noise(n), "band", (600, 2000)) * np.exp(-t_ * 80) * 0.35) * gain
    return drum(170, 110, 0.3, 0.8) * gain


def mong(gain=1.0, f=98.0):
    return filt(gong(f, 1.6, 0.9), "low", 1200) * gain


def trae(gain=1.0):
    n = int(0.06 * SR)
    return filt(noise(n), "band", (700, 2200)) * np.exp(-np.arange(n) / SR * 90) * 0.4 * gain


def nora_band(t0, t1, gain, pi=True):
    """the Nora pulse: thap tak-tak-tum, the mong on the beat's ends, the ching off-beats, the trae, the pi above"""
    t = t0
    k = 0
    pat = (1, 1, 0, 1, 2, 0, 1, 1)  # 1 = tak, 2 = tum
    while t < t1:
        p = pat[k % len(pat)]
        if p:
            add(music, thap(1.0, p == 1), t, pan=-0.25, gain=gain * (0.7 if p == 1 else 1.0))
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.4)
        if k % 8 == 0:
            add(music, mong(1.0, 98 if (k // 8) % 2 == 0 else 110), t, pan=0.05, gain=gain * 0.8)
        if k % 4 == 2:
            add(music, trae(1.0), t, pan=0.4, gain=gain * 0.6)
        t += BEAT / 2
        k += 1
    if pi:
        t = t0 + 0.2
        i = 4
        while t < t1 - 0.4:
            d = BEAT * rng.choice([1, 1, 2, 0.5])
            i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
            add(music, filt(pi_reed(PENTA[i] - 12, d * 0.95), "low", 2200), t, pan=0.2, gain=gain * 0.55)
            t += d


def pluck_line(t0, t1, amp, step=BEAT / 2, prob=0.7):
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


def klong_tuk(t0, t1, gain, pat=(1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0)):
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(100, 120), 56, 0.22, 0.7), t, pan=-0.2, gain=gain * g)
        t += BEAT / 2
        k += 1


nora_band(0.2, hero[1] + 0.3, 0.13)
pluck_line(chaiburi[0], chaiburi[1], 0.08, prob=0.6)
klong_tuk(chaiburi[0] + 0.5, chaiburi[1], 0.07)
klong_tuk(war[0], war[1], 0.13, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
pluck_line(lampam[0], lampam[1], 0.08, prob=0.55)
pluck_line(wang[0], wang[1], 0.09, prob=0.7)
klong_tuk(wang[0] + 1.0, wang[1], 0.06)
ranat_line(rail[0], rail[1], 0.08, prob=0.55)
klong_tuk(rail[0], rail[1], 0.07, pat=(1.0, 0, 0.6, 0, 1.0, 0, 0.6, 0.4))
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong_tuk(grow[0] + 1.0, grow[1], 0.08)
ranat_line(bridge[0], bridge[1], 0.09, prob=0.65)
nora_band(nora[0], DUR - 3.0, 0.13)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind (the cover, Chaiburi, the stand); the lake shore (Lampam, the palaces, the bridge); the town bed
wind_on = 1 - ramp_(lampam[0], lampam[0] + 2) + ramp_(rail[0], rail[0] + 1.5) * (1 - ramp_(bridge[0], bridge[0] + 1.5)) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
lake_on = ramp_(lampam[0], lampam[0] + 1.5) * (1 - ramp_(rail[0], rail[0] + 1.5)) + ramp_(bridge[0], bridge[0] + 1.0) * (1 - ramp_(nora[0], nora[0] + 1.5))
add(amb, filt(pink(N), "band", (120, 800)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.4 * TT)) * lake_on * 0.1, 0)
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


add(amb, frogs(lampam[1] - lampam[0] + 1.0), lampam[0], pan=-0.3, gain=0.8)
add(amb, frogs(DUR - nora[0] - 4), nora[0], pan=0.3, gain=0.7)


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


def jingle(gain=1.0):
    """the dancer's bead and bell ornaments: a soft shimmer, kept low"""
    n = int(0.35 * SR)
    t_ = np.arange(n) / SR
    return filt(noise(n), "band", (1200, 2300)) * np.exp(-t_ * 12) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t_)) * 0.25 * gain


# the cover: the giant kneels (a low swell), rises with the arms opening (a whoosh, the ornaments), stamps into the dance
n = int(1.4 * SR)
add(sfx, filt(pink(n), "low", 260) * np.linspace(0.2, 1, n) * env_ar(n, 0.3, 0.3) * 0.35, 0.2, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1400), 0.6, pan=-0.1, gain=0.5)
add(sfx, jingle(1.0), 0.9, pan=-0.3)
add(sfx, jingle(0.9), 1.2, pan=0.3)
for j, tt in enumerate((1.6, 1.95, 2.3, 2.65)):
    add(sfx, thud(0.9, 70), tt, pan=-0.2 if j % 2 else 0.2)
    add(sfx, jingle(0.7), tt + 0.03, pan=-0.3 if j % 2 else 0.3)
add(sfx, gong(78, 2.6, 0.22), 1.6, pan=0.0)
add(sfx, filt(pink(int(1.0 * SR)), "low", 300) * env_ar(int(1.0 * SR), 0.2, 0.6) * 0.3, 2.9, pan=0.0)  # it sinks
# Chaiburi: baskets of earth set down, the rammers on the walls, hammers on the houses, voices
t = chaiburi[0] + 0.4
while t < chaiburi[1] - 0.2:
    add(sfx, thud(0.35, rng.uniform(70, 95)), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.5:
        add(sfx, knock(0.4), t + 0.17, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.28, 0.42)
add(sfx, babble(chaiburi[1] - chaiburi[0] - 0.6, 0.7), chaiburi[0] + 0.3, pan=0.1, gain=0.16)
# the stand: the Burmese war drums coming, their feet, the townsmen's shout at the canal, the standoff, they fall back
t = war[0] + 0.3
while t < at(war, 0.55):
    add(sfx, drum(85, 50, 0.3, 0.7), t, pan=-0.3, gain=0.22)
    add(sfx, footstep(0.3), t + 0.12, pan=rng.uniform(-0.4, 0.2))
    t += BEAT / 2
add(sfx, crowd(war[1] - war[0] - 0.6), war[0] + 0.4, pan=0.15, gain=0.3)
add(sfx, gong(70, 2.6, 0.3), at(war, 0.5), pan=0.0)
add(sfx, filt(clash(), "low", 2400), at(war, 0.52), pan=-0.1, gain=0.45)
t = at(war, 0.72)
while t < war[1] - 0.1:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.5, -0.1))
    t += BEAT / 2
# Lampam: oars, the boats in at the mouth, the families' feet, hammers on the stilt houses, voices; the temple bell
t = lampam[0] + 0.8
while t < at(lampam, 0.7):
    add(sfx, splash() * 0.14, t, pan=rng.uniform(-0.4, 0.4))
    t += 0.42
for j in range(4):
    add(sfx, thud(0.3, 80), at(lampam, 0.66) + j * 0.12, pan=-0.2 + j * 0.1)
t = at(lampam, 0.5)
while t < lampam[1] - 0.2:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.32)
add(sfx, babble(lampam[1] - at(lampam, 0.6), 0.9), at(lampam, 0.6), pan=0.1, gain=0.2)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(lampam, 0.66), pan=-0.2, gain=0.16)  # Wat Wang
# the palaces: carpenters (knocks, a saw), sails filling, rigging creaks, the landing's voices
t = wang[0] + 0.4
while t < wang[1] - 0.3:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.4, 0.2))
    if rng.random() < 0.4:
        add(sfx, creak(0.5) * 0.25, t + 0.2, pan=rng.uniform(0.1, 0.6))
    t += rng.uniform(0.3, 0.5)
for j in range(3):
    add(sfx, filt(whoosh(0.9, 0.5), "low", 1200), at(wang, 0.15 + j * 0.25), pan=0.4, gain=0.25)
add(sfx, babble(wang[1] - at(wang, 0.3), 0.8), at(wang, 0.3), pan=0.2, gain=0.18)
# the railway: the train's chuff as it comes down the line and the whistle under the mountain, the families walking in
t = rail[0] + 1.2
while t < rail[0] + 5.6:
    add(sfx, chuff(), t, pan=-0.4 + 0.8 * (t - rail[0] - 1.2) / 4.4, gain=0.8)
    t += 0.2
add(sfx, steam_whistle(1.3), rail[0] + 2.4, pan=0.0, gain=0.8)
t = at(rail, 0.35)
while t < rail[1]:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, babble(rail[1] - at(rail, 0.4), 0.7), at(rail, 0.4), pan=-0.1, gain=0.14)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# the bridge: the deck set span by span from both shores (thuds and ticks), a gong at the opening, cars over it, the birds
t = bridge[0] + 0.2
while t < at(bridge, 0.45):
    add(sfx, thud(0.35, rng.uniform(70, 90)), t, pan=rng.uniform(-0.5, 0.5))
    add(sfx, tick(0.5), t + 0.1, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.16, 0.26)
add(sfx, gong(66, 3.0, 0.3), at(bridge, 0.46), pan=0.0)
n = int((bridge[1] - at(bridge, 0.45)) * SR)
add(sfx, filt(pink(n), "low", 180) * env_ar(n, 0.6, 0.6) * 0.3, at(bridge, 0.45), pan=0.1)
t = bridge[0] + 0.3
while t < bridge[1]:
    add(sfx, filt(chirp_bird(), "low", 2200), t, pan=rng.uniform(-0.8, 0.8), gain=0.7)
    t += rng.exponential(0.35)
# the payoff: the crowd at the stage, the giant rising (a swell, the ornaments), its stamps; the lanterns' hush at the end
add(sfx, babble(today[1] - nora[0], 1.0), nora[0], pan=0.2, gain=0.24)
add(sfx, crowd(nora[1] - nora[0] - 1.0), nora[0] + 0.5, pan=-0.2, gain=0.16)
n = int(1.6 * SR)
add(sfx, filt(pink(n), "low", 260) * np.linspace(0.2, 1, n) * env_ar(n, 0.3, 0.3) * 0.35, 46.4, pan=0.2)
add(sfx, gong(74, 3.0, 0.3), 47.0, pan=0.0)
for k in range(6):
    tt = 48.8 + k * 0.9
    add(sfx, thud(0.6, 72), tt, pan=0.25)
    add(sfx, jingle(0.6), tt + 0.03, pan=0.3)
add(sfx, filt(bell(440, 3.0, decay=1.6), "low", 2300), today[0] + 0.2, pan=0.0, gain=0.18)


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


order = [chaiburi, war, lampam, wang, rail, grow, bridge, nora]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_phatthalung.wav", music, amb, sfx)
print("wrote public/soundtrack_phatthalung.wav", {"hero": round(hero[0], 2), "nora": round(nora[0], 2)})
