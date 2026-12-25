"""Pathum Thani soundtrack: a central-Thai riverside palette with a Mon colour (the ranat's wooden runs, a pi reed, a khlui,
a klong and ching, the khong gong) under a small sound for everything that appears or moves: a bell and a rising shimmer as
the giant lotus opens, a water swell as it sinks; oars and the river as the Mon boats come down to Sam Khok, voices and feet up
the mounds, houses knocked together; kiln fire and clay knocks, a boat creak as the jar boat leaves; feet and carts down the
bank; the royal barge's drum and oar chant, the bank's welcome and a gong on 2358; hoes and splashes as the canal is dug;
water, frogs and a steam whistle in the Rangsit field; a bell and students' voices at Thammasat; the Red Line's electric hum
and a station chime; the monks' boats, the crowd and bells at the festival; soft chimes as the lotus lights at night.
All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  node scripts/export_timeline.mjs src/cities/pathumthani/timeline.ts out/timeline_pathumthani.json
      python3 scripts/soundtrack_pathumthani.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_pathumthani.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_pathumthani.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, mon, jars, wave, rename, canal, grow, tu, redline, fest, today = (
    B("hero"), B("mon"), B("jars"), B("wave"), B("rename"), B("canal"), B("grow"), B("tu"), B("redline"), B("fest"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.4  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D major pentatonic, 84 bpm, a slow river sway)
BEAT = 60 / 84
PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81]
D, G, A, Bm, Em = [50, 57, 62, 66], [43, 50, 55, 59], [45, 52, 57, 61], [47, 54, 59, 62], [40, 47, 52, 55]
sections = (
    (0.0, mon[0], D, 1.0),
    (mon[0], jars[0], Bm, 1.0),
    (jars[0], wave[0], G, 1.0),
    (wave[0], rename[0], Em, 0.95),
    (rename[0], canal[0], D, 1.05),
    (canal[0], grow[0], A, 1.0),
    (grow[0], tu[0], G, 1.0),
    (tu[0], redline[0], Bm, 1.0),
    (redline[0], fest[0], A, 1.0),
    (fest[0], DUR, [50, 57, 62, 66, 69], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)


def ranat_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the ranat ek: wooden runs up and down the scale, a note doubled now and then"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(ranat(PENTA[i], 0.8), "low", 2200), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
            if rng.random() < 0.25:
                add(music, filt(ranat(PENTA[i], 0.6), "low", 2200), t + step / 2, pan=rng.uniform(-0.4, 0.4), gain=amp * 0.6)
        t += step


def reed_line(t0, t1, amp, lo=2, hi=7):
    """the pi: a long-breathed reed melody (the Mon pi mon colour)"""
    t = t0
    while t < t1 - 0.6:
        d = BEAT * rng.choice([1, 2, 2])
        add(music, filt(pi_reed(rng.choice(PENTA[lo:hi]) - 12, d * 0.92), "low", 1900), t, pan=-0.15, gain=amp)
        t += d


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
            add(music, drum(rng.uniform(95, 115), 54, 0.24, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


khlui_line(0.4, hero[1] + 0.5, 0.06)
reed_line(mon[0], mon[1], 0.05)
klong(mon[0] + 0.3, mon[1], 0.07)
ranat_line(jars[0], jars[1], 0.08, prob=0.6)
klong(jars[0] + 0.4, jars[1], 0.06)
khlui_line(wave[0], wave[1], 0.055)
ranat_line(wave[0] + 1.0, wave[1], 0.06, prob=0.5)
klong(rename[0], rename[1], 0.11, pat=(1.0, 0, 0.6, 0, 1.0, 0.5, 0.7, 0))  # the barge drum
reed_line(rename[0] + 0.4, rename[1], 0.055, lo=1, hi=6)
ranat_line(canal[0], canal[1], 0.08, prob=0.65)
klong(canal[0] + 0.4, canal[1], 0.08)
ranat_line(grow[0], grow[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.08)
khlui_line(tu[0], tu[1], 0.05)
ranat_line(tu[0], tu[1], 0.08, prob=0.6)
ranat_line(redline[0], redline[1], 0.1, prob=0.7)
klong(redline[0], redline[1], 0.06)
ranat_line(fest[0], DUR - 3.0, 0.13, prob=0.85)
reed_line(fest[0], DUR - 3.0, 0.045)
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
# the plain's wind at the cover and the wide grow shot; the Chao Phraya at Sam Khok and at the town; the canal's water;
# the town bed from 1950; the Red Line's hum
wind_on = 1 - ramp_(mon[0], mon[0] + 2.0) + ramp_(grow[0], grow[0] + 1.5) * (1 - ramp_(tu[0], tu[0] + 1.5)) * 0.5
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * wind_on * 0.1, 0)
river_on = (ramp_(mon[0], mon[0] + 1.5) * (1 - ramp_(canal[0], canal[0] + 1.5))
            + ramp_(canal[0], canal[0] + 1.0) * (1 - ramp_(grow[1], grow[1] + 1.0)) * 0.6
            + ramp_(fest[0], fest[0] + 1.5))
add(amb, filt(pink(N), "band", (150, 900)) * river_on * 0.09, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.15, 0)
hum_on = ramp_(redline[0], redline[0] + 1.0) * (1 - ramp_(redline[1], redline[1] + 1.0))
add(amb, filt(np.sin(2 * np.pi * 100 * TT) + 0.5 * np.sin(2 * np.pi * 150 * TT), "low", 400) * hum_on * 0.025, 0)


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


add(amb, frogs(wave[1] - mon[0]), mon[0], pan=-0.3, gain=0.7)
add(amb, frogs(grow[1] - grow[0] + 1.0), grow[0], pan=0.3)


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
    """clay or timber set down: a dull thock"""
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t * 60) * 0.6 + np.sin(2 * np.pi * 150 * t) * np.exp(-t * 35) * 0.4) * gain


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


def swell(dur, gain=1.0):
    """water closing over something big: a low rising-and-falling rush"""
    n = int(dur * SR)
    return filt(pink(n), "band", (60, 500)) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5 * 0.5 * gain


def hum(dur, f0=90.0, f1=180.0, gain=1.0):
    """an electric train: a motor whine sliding with the speed"""
    n = int(dur * SR)
    f = np.linspace(f0, f1, n)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return filt(np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * filt(noise(n), "low", 600), "low", 1200) * env_ar(n, 0.4, 0.6) * 0.3 * gain


# the cover: the lotus opening (0 -> 2.8 s): a temple bell, a rising shimmer; a swell and a low settle as it sinks
add(sfx, filt(bell(294, 3.5, decay=1.2), "low", 2200), 0.05, pan=0.0, gain=0.22)
add(sfx, shimmer(2.7, 0.16), 0.2, pan=-0.1)
add(sfx, gong(82, 3.0, 0.2), 0.1, pan=0.0)
add(sfx, swell(1.6, 0.9), 3.0, pan=0.0)
add(sfx, filt(whoosh(1.0, 0.5), "low", 1400), 3.1, pan=0.0, gain=0.4)
# mon: oars down the river, the voices on the boats, the families' feet up the mounds, houses knocked together
t = mon[0] + 0.6
while t < mon[0] + 5.2:
    add(sfx, splash() * 0.15, t, pan=0.25)
    t += BEAT
add(sfx, babble(mon[1] - at(mon, 0.3), 0.9), at(mon, 0.3), pan=-0.1, gain=0.2)
t = at(mon, 0.55)
while t < mon[1] + 1.0:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
t = at(mon, 0.5)
while t < jars[1] - 0.5:
    add(sfx, knock(0.35), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.5, 0.9)
# jars: the kilns' fire, clay knocks as each jar comes out, the potters' feet, the jar boat's creak and oars
add(sfx, crackle(jars[1] - jars[0]), jars[0], pan=-0.3, gain=0.35)
for k in range(27):
    add(sfx, knock(0.4), jars[0] + 0.2 + k * (jars[1] - jars[0] - 0.6) / 27, pan=rng.uniform(-0.4, 0.2))
t = jars[0] + 0.3
while t < jars[1]:
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, creak(0.9) * 1.2, at(jars, 0.32), pan=0.3)
t = at(jars, 0.36)
while t < jars[1]:
    add(sfx, splash() * 0.12, t, pan=0.35)
    t += BEAT
# wave: feet and voices down the bank, a cart, houses going up
t = wave[0] + 0.3
while t < wave[1]:
    add(sfx, footstep(0.24), t, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, babble(wave[1] - wave[0] - 0.4, 1.0), wave[0] + 0.3, pan=0.1, gain=0.2)
add(sfx, creak(1.4) * 0.8, at(wave, 0.2), pan=-0.2)
t = at(wave, 0.25)
while t < wave[1] - 0.3:
    add(sfx, knock(0.4), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.35, 0.6)
# rename: the barge's oars in time with its drum, the bank's welcome, a gong on 2358, small boats' splashes with the lotuses
t = rename[0] + 0.3
while t < at(rename, 0.6):
    add(sfx, splash() * 0.18, t, pan=0.15)
    t += BEAT
add(sfx, gong(92, 3.2, 0.28), rename[0] + 0.15, pan=0.0)
add(sfx, babble(rename[1] - rename[0] - 0.4, 1.2), rename[0] + 0.3, pan=-0.2, gain=0.24)
add(sfx, crowd(rename[1] - at(rename, 0.4)), at(rename, 0.4), pan=0.2, gain=0.12)
t = at(rename, 0.45)
while t < rename[1]:
    add(sfx, splash() * 0.1, t, pan=rng.uniform(-0.2, 0.5))
    t += rng.uniform(0.3, 0.6)
add(sfx, shimmer(1.2, 0.12), at(rename, 0.55), pan=0.1)
# canal: hoes biting and earth thrown, splashes as the water follows the cut, the diggers' voices
t = canal[0] + 0.3
while t < canal[1]:
    add(sfx, tick(0.6), t, pan=rng.uniform(-0.5, 0.5))
    if rng.random() < 0.5:
        add(sfx, knock(0.4), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.32)
t = canal[0] + 1.0
while t < canal[1]:
    add(sfx, splash() * 0.1, t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.6, 1.0)
add(sfx, babble(canal[1] - canal[0] - 0.4, 0.8), canal[0] + 0.3, pan=-0.1, gain=0.18)
# grow: the railway opens (2439) with a whistle and chuffs, the barges' oars, a pop per block, the paddies' wind
add(sfx, steam_whistle(1.2), grow[0] + 0.5, pan=0.4, gain=0.8)
t = grow[0] + 0.7
step = 0.18
while t < grow[0] + 3.2:
    add(sfx, chuff() * 0.8, t, pan=0.4)
    t += step
    step = min(0.4, step * 1.05)
t = grow[0] + 0.5
while t < grow[1] - 0.5:
    add(sfx, splash() * 0.08, t, pan=-0.3)
    t += BEAT * 1.5
t = at(grow, 0.35)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.45), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.2)
# tu: a bell, the blocks going up, students' voices and feet
add(sfx, filt(bell(392, 2.6, decay=1.6), "low", 2300), tu[0] + 0.2, pan=0.0, gain=0.2)
t = tu[0] + 0.3
while t < at(tu, 0.6):
    add(sfx, blip(rng.uniform(260, 400), 0.5), t, pan=rng.uniform(-0.6, 0.6))
    t += 0.3
add(sfx, babble(tu[1] - at(tu, 0.2), 1.3), at(tu, 0.2), pan=0.1, gain=0.22)
t = at(tu, 0.2)
while t < tu[1]:
    add(sfx, footstep(0.16), t, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 3
# redline: the electric train sliding in and slowing, the rails' ticks, a station chime as it parks
add(sfx, hum(3.4, 220, 90, 1.0), redline[0] + 0.4, pan=-0.2)
for k in range(14):
    add(sfx, tick(0.5), redline[0] + 0.6 + k * (0.12 + k * 0.012), pan=0.1)
for k, m in enumerate([74, 78, 81, 74]):
    add(sfx, filt(bell(mtof(m), 1.4, decay=2.6), "low", 2300), at(redline, 0.72) + k * 0.28, pan=0.2, gain=0.12)
# fest: the monks' boats, the crowd, bells; a shimmer as the lotus rises again
add(sfx, babble(today[1] - fest[0], 1.1), fest[0], pan=0.2, gain=0.24)
add(sfx, crowd(today[1] - fest[0]), fest[0] + 0.3, pan=-0.2, gain=0.14)
t = fest[0] + 0.3
while t < fest[1]:
    add(sfx, splash() * 0.12, t, pan=rng.uniform(0.0, 0.5))
    t += BEAT
add(sfx, shimmer(1.8, 0.16), 50.8, pan=-0.2)
add(sfx, gong(88, 3.0, 0.26), fest[0] + 2.0, pan=0.0)
add(sfx, filt(bell(330, 3.0, decay=1.6), "low", 2300), at(fest, 0.7), pan=0.1, gain=0.2)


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


order = [mon, jars, wave, rename, canal, grow, tu, redline, fest]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
# the lit lotus and the lanterns at the end: soft chimes, a last gong
# the lantern boats drifting in to moor off the pond (53.4-55 s): soft water laps and a creak each
for i in range(6):
    add(sfx, splash() * 0.06, 53.5 + i * 0.25 + rng.uniform(0, 0.1), pan=rng.uniform(-0.5, 0.5))
    add(sfx, knock(0.25), 53.6 + i * 0.25, pan=rng.uniform(-0.4, 0.4), gain=0.5)
# the company boats following the cut in (25-32 s): a slow oar stroke
t = canal[0] + 0.8
while t < canal[1]:
    add(sfx, splash() * 0.05, t, pan=0.2)
    t += 1.3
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
mix = master("public/soundtrack_pathumthani.wav", music, amb, sfx)
print("wrote public/soundtrack_pathumthani.wav", {"hero": round(hero[0], 2), "fest": round(fest[0], 2)})
