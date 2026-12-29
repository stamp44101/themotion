"""Nong Bua Lamphu soundtrack: an Isan-Lan Xang palette (the khaen's chords, the phin's plucked lines, the pong lang's wooden
bars, a klong and ching, the khong gong) under a small sound for everything that appears or moves: King Naresuan's giant war
elephant stamping in place to a war drum, its trumpet as the trunk goes up, a gong, a rumble as it sinks into the plain; the settlers' feet and ox carts with their
wooden bells, huts knocked up; the army's feet, three elephants' trumpets, tents pegged, a gong at the prince's parasol; posts
rammed in for the stockade; Vientiane's drums at the north gate, the smoke's crackle, the people's carts creaking away; the
Siamese drums and feet, an elephant, the banner run up; the town's pops and traffic; the hall's pops and the flag; the
pilgrims' steps up the stair and a temple bell under the Buddha; the fair's crowd, khaen and drums, a shimmer as the lotus opens
on the pond again; lanterns at the end. All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:nongbualamphu
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_nongbualamphu.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_nongbualamphu.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, found, camp, wota, fall, anou, grow, prov, erawan, fest, today = (
    B("hero"), B("found"), B("camp"), B("wota"), B("fall"), B("anou"), B("grow"), B("prov"), B("erawan"), B("fest"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic, a lai sutsanaen sway, 96 bpm)
BEAT = 60 / 96
PENTA = [57, 60, 62, 65, 67, 69, 72, 74, 77]
Dm, F, C, Am, Gm, Bb = [50, 57, 62, 65], [53, 60, 65, 69], [48, 55, 60, 64], [45, 52, 57, 60], [55, 62, 67, 70], [46, 53, 58, 62]
sections = (
    (0.0, found[0], Dm, 1.0),
    (found[0], camp[0], F, 1.0),
    (camp[0], wota[0], C, 1.0),
    (wota[0], fall[0], Dm, 0.95),
    (fall[0], anou[0], Am, 0.92),
    (anou[0], grow[0], Gm, 0.95),
    (grow[0], prov[0], F, 1.0),
    (prov[0], erawan[0], C, 1.0),
    (erawan[0], fest[0], Bb, 0.95),
    (fest[0], DUR, [50, 57, 62, 65, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, filt(khaen(notes, t1 - t0 + 0.6, bright=2000), "low", 2300), t0, gain=0.12 * lvl)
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
    """the phin: a plucked lute line a register below"""
    t = t0
    i = 3
    while t < t1 - 0.4:
        d = BEAT * rng.choice([0.5, 1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(pluck(PENTA[i] - 12, 1.2, bright=0.8), "low", 2100), t, pan=0.25, gain=amp)
        t += d


def klong(t0, t1, gain, pat=(1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0)):
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(95, 115), 54, 0.24, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


phin_line(0.4, hero[1] + 0.5, 0.06)
phin_line(found[0], found[1], 0.06)
wood_line(found[0] + 1.0, found[1], 0.05, prob=0.5)
klong(camp[0], camp[1], 0.1, pat=(1.0, 0, 0.6, 0, 0.9, 0, 0.6, 0.4))  # the army's march
phin_line(camp[0] + 0.5, camp[1], 0.05)
wood_line(wota[0], wota[1], 0.08, prob=0.7)
klong(wota[0] + 0.4, wota[1], 0.07)
phin_line(fall[0], fall[1], 0.05)
klong(fall[0], fall[1], 0.09, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
klong(anou[0], anou[1], 0.12, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))  # war drums
phin_line(anou[0] + 0.5, anou[1], 0.05)
wood_line(grow[0], grow[1], 0.1, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
wood_line(prov[0], prov[1], 0.09, prob=0.7)
klong(prov[0], prov[1], 0.07)
phin_line(erawan[0], erawan[1], 0.07)
wood_line(erawan[0] + 0.8, erawan[1], 0.05, prob=0.45)
wood_line(fest[0], DUR - 3.0, 0.12, prob=0.85)
phin_line(fest[0], DUR - 3.0, 0.06)
klong(fest[0] + 0.2, DUR - 3.0, 0.11)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.45)
    t += rng.exponential(1.0)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
# the plain's wind at the cover, the wide shot and the cliff; the pond lapping by the settlers, the camp and the fair; the
# town bed from 1950
wind_on = (1 - ramp_(found[0], found[0] + 2.0) + ramp_(grow[0], grow[0] + 1.5) * (1 - ramp_(prov[0], prov[0] + 1.5)) * 0.5
           + ramp_(erawan[0], erawan[0] + 1.0) * (1 - ramp_(fest[0], fest[0] + 1.0)) * 0.8)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
pond_on = (ramp_(0.0, 0.5) * (1 - ramp_(wota[0], wota[0] + 1.5)) + ramp_(fest[0], fest[0] + 1) * 0.7)
add(amb, filt(pink(N), "band", (150, 800)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.4 * TT)) * pond_on * 0.07, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)


def frogs(dur, gain=1.0):
    """frogs at the lotus pond: soft low croaks"""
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


add(amb, frogs(camp[1] + 1.0), 0.0, pan=-0.3)
add(amb, frogs(DUR - fest[0] - 1.0), fest[0], pan=0.3, gain=0.7)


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


def knock(gain=1.0):
    """a post rammed in / a hut's frame pegged: a dull wooden thock"""
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t * 60) * 0.6 + np.sin(2 * np.pi * 150 * t) * np.exp(-t * 35) * 0.4) * gain


def cowbell(gain=1.0):
    """the wooden bell on an ox (kalo): a hollow low clonk"""
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 420 * t) + 0.5 * np.sin(2 * np.pi * 640 * t)) * np.exp(-t * 18) * 0.25 * gain


def shimmer(dur, gain=1.0):
    """a soft shimmer: a rising run of bell-like plucks"""
    out = np.zeros(int((dur + 1.5) * SR))
    steps = int(dur / 0.11)
    for k in range(steps):
        m = PENTA[k % len(PENTA)] + 12 * (k // len(PENTA))
        s = filt(bell(mtof(min(m, 84)), 1.2, decay=3.0), "low", 2300)
        i = int(k * 0.11 * SR)
        out[i : i + len(s)] += s[: len(out) - i] * (0.5 + 0.5 * k / max(1, steps))
    return out * gain


# the cover: the giant elephant's footfalls (heavy, on its walk in place), its trumpet as the trunk rises (by 1.2 s), a gong;
# a low rumble as it sinks into the plain (2.9 -> 4.0 s)
t = 0.1
while t < 2.9:
    add(sfx, drum(48, 30, 0.4, 0.8), t, pan=rng.uniform(-0.2, 0.2), gain=0.5)
    t += 0.49  # the legs swing on sin(3.2 t), a 1.96 s stride: a foot comes down about every 0.49 s
add(sfx, filt(trumpet_elephant(1.6), "low", 2300), 0.7, pan=0.1, gain=0.75)
add(sfx, gong(87, 3.0, 0.24), 0.05, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1400), 2.9, pan=0.0, gain=0.5)
n_ = int(1.3 * SR)
add(sfx, filt(pink(n_), "low", 180) * env_ar(n_, 0.3, 0.8) * 0.6, 2.9, pan=0.0)
# found: the settlers' feet, the carts' creak and the oxen's wooden bells, the huts knocked up as they arrive
t = found[0] + 0.2
while t < found[1] - 0.2:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
for k in range(6):
    add(sfx, cowbell(0.9), found[0] + 0.6 + k * 0.8 + rng.uniform(0, 0.2), pan=rng.uniform(-0.3, 0.3))
add(sfx, creak(1.4) * 0.9, found[0] + 1.0, pan=0.2)
add(sfx, creak(1.2) * 0.8, found[0] + 3.2, pan=-0.2)
t = at(found, 0.55)
while t < found[1]:
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.25, 0.45)
add(sfx, babble(found[1] - at(found, 0.5), 0.8), at(found, 0.5), pan=-0.15, gain=0.18)
# camp: marching feet, three elephants as they come by, tents pegged, a gong as the prince's parasol stands
t = camp[0] + 0.1
while t < at(camp, 0.7):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
for k, p in enumerate((0.2, 0.36, 0.52)):
    add(sfx, filt(trumpet_elephant(1.1), "low", 2300), at(camp, p), pan=-0.3 + k * 0.3, gain=0.5 - k * 0.06)
t = at(camp, 0.5)
while t < camp[1] - 0.2:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.35)
add(sfx, gong(78, 2.8, 0.24), at(camp, 0.62), pan=0.0)
add(sfx, babble(camp[1] - at(camp, 0.55), 0.8), at(camp, 0.55), pan=0.2, gain=0.16)
# wota: posts rammed in round the stockade, the builders' calls, a gong as the gate towers stand
t = wota[0] + 0.3
while t < wota[1] - 0.2:
    add(sfx, knock(0.55), t, pan=rng.uniform(-0.6, 0.6))
    if rng.random() < 0.4:
        add(sfx, tick(0.5), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.18, 0.3)
add(sfx, babble(wota[1] - wota[0] - 0.5, 0.8), wota[0] + 0.3, pan=-0.1, gain=0.16)
add(sfx, gong(74, 2.6, 0.22), at(wota, 0.85), pan=0.0)
# fall: Vientiane's feet at the north gate, the smoke's crackle, the people's carts creaking away, oxen bells, a murmur
t = fall[0]
while t < at(fall, 0.5):
    add(sfx, footstep(0.26), t, pan=-0.4 + rng.uniform(-0.2, 0.2))
    t += BEAT / 2
add(sfx, filt(crackle(fall[1] - at(fall, 0.35)), "low", 2200), at(fall, 0.35), pan=-0.3, gain=0.5)
for k in range(3):
    add(sfx, creak(1.3) * 0.8, at(fall, 0.15 + k * 0.25), pan=0.3)
    add(sfx, cowbell(0.8), at(fall, 0.22 + k * 0.25), pan=0.35)
t = at(fall, 0.05)
while t < fall[1]:
    add(sfx, footstep(0.18), t, pan=0.3 + rng.uniform(-0.2, 0.2))
    t += BEAT / 2
add(sfx, babble(fall[1] - fall[0], 0.6), fall[0], pan=0.3, gain=0.14)
# anou: the Siamese column's feet, two elephants, the defenders drawing back, the banner run up with a gong
t = anou[0]
while t < at(anou, 0.7):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, filt(trumpet_elephant(1.2), "low", 2300), at(anou, 0.25), pan=-0.3, gain=0.55)
add(sfx, filt(trumpet_elephant(1.0), "low", 2300), at(anou, 0.45), pan=0.3, gain=0.45)
add(sfx, filt(whoosh(0.8, 0.4), "low", 1400), at(anou, 0.66), pan=0.1, gain=0.35)
add(sfx, gong(70, 2.8, 0.26), at(anou, 0.74), pan=0.0)
# grow: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.25, grow[0], pan=-0.3)
# prov: the hall and offices go up with a pop each, the flag runs up, the officials gather
t = prov[0] + 0.3
while t < at(prov, 0.55):
    add(sfx, blip(rng.uniform(240, 380), 0.5), t, pan=rng.uniform(-0.6, 0.6))
    t += 0.14
add(sfx, filt(whoosh(0.9, 0.4), "low", 1500), at(prov, 0.6), pan=0.2, gain=0.3)
add(sfx, gong(82, 2.8, 0.22), at(prov, 0.68), pan=0.0)
add(sfx, babble(prov[1] - at(prov, 0.5), 0.8), at(prov, 0.5), pan=-0.2, gain=0.16)
t = at(prov, 0.5)
while t < prov[1]:
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
# erawan: the Buddha rises with a bell, the pilgrims' steps up the stair
add(sfx, filt(bell(294, 3.2, decay=1.4), "low", 2200), erawan[0] + 0.5, pan=-0.1, gain=0.2)
t = erawan[0] + 0.3
while t < erawan[1]:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT * 0.75
add(sfx, filt(bell(392, 2.8, decay=1.6), "low", 2300), at(erawan, 0.75), pan=0.1, gain=0.18)
# fest: the crowd, the fair's khaen and drums, a shimmer and a far trumpet as the king's statue is floodlit (the callback), bells
add(sfx, babble(today[1] - fest[0], 1.2), fest[0], pan=0.2, gain=0.28)
add(sfx, crowd(today[1] - fest[0]), fest[0] + 0.3, pan=-0.2, gain=0.16)
add(sfx, shimmer(2.4, 0.16), fest[0] + 0.9, pan=0.0)
add(sfx, filt(trumpet_elephant(1.2), "low", 1800), fest[0] + 1.2, pan=-0.2, gain=0.3)
add(sfx, gong(88, 3.0, 0.26), fest[0] + 2.0, pan=0.0)
add(sfx, filt(bell(392, 3.0, decay=1.6), "low", 2300), at(fest, 0.7), pan=-0.1, gain=0.2)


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


order = [found, camp, wota, fall, anou, grow, prov, erawan, fest]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the lanterns going up at the end: soft chimes, a last gong
for i in range(8):
    add(sfx, filt(bell(mtof(rng.choice(PENTA[3:])), 1.6, decay=2.4), "low", 2200), DUR - 4.6 + i * 0.45 + rng.uniform(0, 0.15), pan=rng.uniform(-0.6, 0.6), gain=0.12)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 2.0
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_nongbualamphu.wav", music, amb, sfx)
print("wrote public/soundtrack_nongbualamphu.wav", {"hero": round(hero[0], 2), "fest": round(fest[0], 2)})
