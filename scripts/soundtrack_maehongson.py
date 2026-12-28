"""Mae Hong Son soundtrack: a Shan hill-valley palette (a plucked lute line, the khlui, a Shan long drum (klong) with
cymbals, a gong chime at the temples and the founding, soft pads for the mist) under a small sound for everything that
appears or moves: the giant tusker's footfalls, trumpet and sink; the wild elephants driven into the pen, the stockade's
posts, the ropes and the mahouts' calls; the Shan families' feet and the oxen's wooden bells; hammers and a temple bell at
the twin temples; the founding's gong, drum and cheer; the town's pops; the airliner's engines, touchdown and rollout;
the trucks grinding up the switchbacks; the ปอยส่างลอง drum, cymbals and crowd; a soft pluck for each jong para lamp; the
legend giant's rumble and trumpet as it rises again at the end; fireworks at the end. All code (no generated audio), kept under ~2.4 kHz.

Run:  node scripts/export_timeline.mjs src/cities/maehongson/timeline.ts out/timeline_maehongson.json
      python3 scripts/soundtrack_maehongson.py
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_maehongson.json"))["duration"])
from synth import *  # noqa: E402,F403
from elephant_voices import trumpet, rumble, blow  # noqa: E402

tl = Timeline("out/timeline_maehongson.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, camp, shan, temples, mueang, grow, airport, road, sanglong, chongpara, today = (
    B("hero"), B("camp"), B("shan"), B("temples"), B("mueang"), B("grow"), B("airport"), B("road"), B("sanglong"),
    B("chongpara"), B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.0  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D minor pentatonic feel, 92 bpm)
BEAT = 60 / 92
PENTA = [50, 53, 55, 57, 60, 62, 65, 67, 69, 72]
Dm, F, C, Gm, Bb = [38, 45, 50, 53], [41, 48, 53, 57], [36, 43, 48, 52], [43, 50, 55, 58], [46, 53, 58, 62]
sections = (
    (0.0, camp[0], Dm, 1.0),
    (camp[0], shan[0], Dm, 1.0),
    (shan[0], temples[0], F, 0.95),
    (temples[0], mueang[0], C, 1.0),
    (mueang[0], grow[0], Bb, 1.05),
    (grow[0], airport[0], F, 1.0),
    (airport[0], road[0], C, 1.0),
    (road[0], sanglong[0], Gm, 0.95),
    (sanglong[0], chongpara[0], F, 1.05),
    (chongpara[0], DUR, [38, 45, 50, 53, 57], 1.0),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1300), t0, gain=0.12 * lvl)
    add(music, filt(khaen(notes[:3], t1 - t0 + 0.6, bright=1500), "low", 1900), t0, gain=0.035 * lvl)


def lute_line(t0, t1, amp, step=BEAT / 2, prob=0.75):
    """a plucked lute line (Shan tayaw-like): pentatonic steps"""
    i = 4
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(PENTA) - 1))
            add(music, filt(pluck(PENTA[i], 1.0, bright=0.7), "low", 2200), t, pan=rng.uniform(-0.35, 0.35), gain=amp)
        t += step


def chime_line(t0, t1, amp, step=BEAT, prob=0.7):
    """a Shan gong chime: soft low gongs walking the scale"""
    i = 3
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
            add(music, filt(gong(mtof(PENTA[i]), 1.6, 0.25), "low", 1800), t, pan=rng.uniform(-0.4, 0.4), gain=amp)
        t += step


def khlui_line(t0, t1, amp):
    t = t0
    i = 4
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 1, 2])
        i = int(np.clip(i + rng.choice([-1, 1, 1, -2, 2]), 0, len(PENTA) - 1))
        add(music, filt(khlui(PENTA[i] - 12, d * 0.95), "low", 2000), t, pan=0.25, gain=amp)
        t += d


def klong(t0, t1, gain, pat=(1.0, 0, 0.5, 0, 0.8, 0.4, 0.6, 0)):
    """the Shan long drum and cymbals"""
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            add(music, drum(rng.uniform(88, 104), 50, 0.26, 0.7), t, pan=-0.2, gain=gain * g)
        if k % 2 == 1:
            add(music, filt(ching(0.3), "low", 2300), t, pan=0.3, gain=gain * 0.45)
        t += BEAT / 2
        k += 1


khlui_line(0.3, hero[1] + 0.4, 0.06)
lute_line(camp[0], camp[1], 0.07, prob=0.6)
klong(camp[0] + 0.5, camp[1], 0.07, pat=(1.0, 0, 0, 0.6, 1.0, 0, 0.5, 0))
khlui_line(shan[0], shan[1], 0.055)
lute_line(shan[0] + 0.5, shan[1], 0.06, prob=0.55)
chime_line(temples[0], temples[1], 0.09, prob=0.75)
lute_line(temples[0] + 1.0, temples[1], 0.06, prob=0.5)
klong(mueang[0], mueang[1], 0.12, pat=(1.0, 0.4, 0.8, 0.4, 1.0, 0.6, 0.8, 0.6))
chime_line(mueang[0], mueang[1], 0.08, step=BEAT / 2, prob=0.8)
lute_line(grow[0], grow[1], 0.09, prob=0.75)
klong(grow[0] + 1.0, grow[1], 0.07)
khlui_line(airport[0], airport[1], 0.05)
lute_line(airport[0] + 0.5, airport[1], 0.07, prob=0.6)
lute_line(road[0], road[1], 0.08, prob=0.7)
klong(road[0] + 0.5, road[1], 0.07, pat=(1.0, 0, 0.7, 0, 1.0, 0, 0.7, 0.5))
klong(sanglong[0], sanglong[1], 0.13, pat=(1.0, 0.5, 0.8, 0.5, 1.0, 0.7, 0.8, 0.7))
khlui_line(sanglong[0] + 0.3, sanglong[1], 0.06)
chime_line(chongpara[0], DUR - 3.0, 0.09, prob=0.7)
khlui_line(chongpara[0] + 0.5, DUR - 3.0, 0.05)
klong(chongpara[0] + 2.0, DUR - 3.0, 0.06)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR
ramp_ = lambda a, b: np.clip((TT - a) / max(1e-3, b - a), 0, 1)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=1.0 if Y[i] < 1950 else 0.5)
    t += rng.exponential(0.9)
# the misty forest air at the cover and the camp; the stream in the gully; the valley wind at the road; the town bed
mist_on = 1 - ramp_(shan[0], shan[0] + 2) * (1 - ramp_(grow[0], grow[0] + 1.5) * (1 - ramp_(airport[0], airport[0] + 1.5)) * 0.5)
add(amb, filt(pink(N), "band", (80, 380)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.12 * TT)) * mist_on * 0.09, 0)
stream_on = ramp_(camp[0], camp[0] + 1.2) * (1 - ramp_(shan[1], shan[1] + 1.5))
add(amb, filt(pink(N), "band", (200, 1100)) * stream_on * 0.07, 0)
wind_on = ramp_(road[0], road[0] + 1.2) * (1 - ramp_(sanglong[0], sanglong[0] + 1.2))
add(amb, filt(pink(N), "band", (90, 500)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.2 * TT)) * wind_on * 0.1, 0)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1950) / 60, 0, 1) * 0.12, 0)


def crickets(dur, gain=1.0):
    n = int(dur * SR)
    out = np.zeros(n)
    k = 0
    while k < n - int(0.2 * SR):
        L = int(0.09 * SR)
        t_ = np.arange(L) / SR
        f = rng.uniform(1700, 2200)
        out[k : k + L] += np.sin(2 * np.pi * f * t_) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 40 * t_))) * env_ar(L, 0.01, 0.05) * 0.03
        k += int(rng.uniform(0.2, 0.7) * SR)
    return filt(out, "low", 2300) * gain


add(amb, crickets(DUR - chongpara[0] - 4), chongpara[0], pan=0.3, gain=0.9)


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


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def knock(gain=1.0):
    n = int(0.14 * SR)
    t_ = np.arange(n) / SR
    return (filt(noise(n), "band", (250, 1400)) * np.exp(-t_ * 60) * 0.6 + np.sin(2 * np.pi * 140 * t_) * np.exp(-t_ * 35) * 0.4) * gain


def footfall(gain=1.0):
    """a giant's footfall: a low thump with a ground shake"""
    n = int(0.6 * SR)
    t_ = np.arange(n) / SR
    return (np.sin(2 * np.pi * 46 * t_) * np.exp(-t_ * 7) * 0.8 + filt(noise(n), "low", 300) * np.exp(-t_ * 14) * 0.4) * gain


def ox_bell(gain=1.0):
    """a wooden ox bell (khlok): a hollow, low clonk"""
    n = int(0.3 * SR)
    t_ = np.arange(n) / SR
    f = rng.uniform(420, 560)
    return (np.sin(2 * np.pi * f * t_) + 0.4 * np.sin(2 * np.pi * 2.7 * f * t_)) * np.exp(-t_ * 18) * 0.25 * gain


def rope(gain=1.0):
    """a rope swung and pulled taut"""
    return filt(whoosh(0.35, 0.6), "band", (200, 1400)) * gain


def engine(dur, f=48, gain=1.0, wob=7.0):
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    return filt(pink(n), "low", 240) * (0.6 + 0.4 * np.sin(2 * np.pi * wob * t_)) * env_ar(n, 0.4, 0.6) * 0.3 * gain + np.sin(
        2 * np.pi * f * t_) * env_ar(n, 0.4, 0.6) * 0.05 * gain


def airliner(dur, gain=1.0):
    """two piston engines coming in, throttled back on the flare, a little roar on the rollout"""
    n = int(dur * SR)
    t_ = np.arange(n) / SR
    f = 62 - 14 * np.clip(t_ / (0.45 * dur), 0, 1)
    buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.1 + np.sign(np.sin(2 * np.pi * np.cumsum(f * 1.02) / SR)) * 0.08
    return filt(buzz, "low", 800) * env_ar(n, 0.8, 0.9) * gain


# the cover: the tusker's footfalls, its trumpet as the trunk goes up, a low gong, the rumble as it sinks
for j, tt in enumerate((0.15, 0.75, 1.35, 1.95, 2.5)):
    add(sfx, footfall(0.9), tt, pan=-0.1 + 0.05 * j)
add(sfx, filt(trumpet(1.3), "low", 2300), 1.45, pan=0.0, gain=0.8)
add(sfx, gong(68, 2.8, 0.24), 1.5, pan=0.0)
add(sfx, filt(rumble(1.3, 1.6), "low", 400), 2.65, pan=0.0, gain=0.7)
add(sfx, filt(pink(int(1.2 * SR)), "low", 280) * env_ar(int(1.2 * SR), 0.2, 0.7) * 0.3, 2.7, pan=0.0)  # it sinks
# the camp: the stockade's posts knocked in, the herd's feet and trumpets, ropes swung, the mahouts' calls, the gate shut
t = camp[0] + 0.1
while t < at(camp, 0.3):
    add(sfx, knock(0.5), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.18, 0.3)
t = at(camp, 0.15)
while t < at(camp, 0.85):
    add(sfx, footstep(0.5), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.3
add(sfx, filt(trumpet(1.0), "low", 2300), at(camp, 0.25), pan=0.3, gain=0.6)
add(sfx, filt(trumpet(0.8), "low", 2300), at(camp, 0.55), pan=-0.2, gain=0.5)
add(sfx, filt(blow(), "low", 1800), at(camp, 0.7), pan=0.2, gain=0.5)
for j in range(5):
    add(sfx, rope(0.4), at(camp, 0.35 + j * 0.1), pan=rng.uniform(-0.5, 0.5))
add(sfx, babble(at(camp, 0.9) - at(camp, 0.3), 0.7), at(camp, 0.3), pan=-0.1, gain=0.18)
add(sfx, thud(0.6, 80), at(camp, 0.88), pan=0.1)  # the gate
add(sfx, filt(rumble(1.0, 1.4), "low", 400), at(camp, 0.9), pan=0.1, gain=0.5)
# the Shan families: feet on the track, the oxen's wooden bells, voices
t = shan[0] + 0.3
while t < shan[1] - 0.2:
    add(sfx, footstep(0.24), t, pan=rng.uniform(-0.4, 0.4))
    if rng.random() < 0.35:
        add(sfx, ox_bell(0.8), t + 0.1, pan=rng.uniform(-0.4, 0.4))
    t += BEAT / 2
add(sfx, babble(shan[1] - shan[0] - 0.4, 0.7), shan[0] + 0.2, pan=0.1, gain=0.16)
# the twin temples: hammers as the tiers go up, a temple bell as each finishes
t = temples[0] + 0.3
while t < at(temples, 0.85):
    add(sfx, knock(0.45), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.2, 0.34)
add(sfx, filt(bell(330, 2.6, decay=1.5), "low", 2200), at(temples, 0.6), pan=-0.2, gain=0.2)
add(sfx, filt(bell(392, 2.6, decay=1.5), "low", 2200), at(temples, 0.8), pan=0.2, gain=0.2)
# the founding: a gong, the howdah elephant's steps and trumpet, the cheer, the small chedi's bell
add(sfx, gong(62, 3.6, 0.35), mueang[0] + 0.05, pan=0.0)
t = mueang[0] + 0.3
while t < mueang[1] - 0.3:
    add(sfx, footstep(0.4), t, pan=0.1)
    t += 0.5
add(sfx, filt(trumpet(1.1), "low", 2300), at(mueang, 0.3), pan=0.1, gain=0.55)
add(sfx, crowd(mueang[1] - mueang[0] - 0.4), mueang[0] + 0.3, pan=-0.1, gain=0.3)
add(sfx, filt(bell(294, 3.0, decay=1.6), "low", 2200), at(mueang, 0.55), pan=-0.3, gain=0.22)
# the grow shot: a pop per block, then the first traffic
t = at(grow, 0.05)
while t < grow[1] - 0.2:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
# the airliner: engines coming in, the touchdown, the rollout, the engines winding down; a little cheer at the terminal
add(sfx, airliner(airport[1] - airport[0] + 0.3, 1.0), airport[0] - 0.2, pan=-0.2)
td = at(airport, 0.4)
add(sfx, thud(0.7, 70), td, pan=0.0)
add(sfx, thud(0.45, 76), td + 0.14, pan=0.1)
n = int(1.4 * SR)
add(sfx, filt(pink(n), "band", (150, 900)) * env_ar(n, 0.05, 1.0) * 0.3, td, pan=0.1)
add(sfx, crowd(1.6), at(airport, 0.8), pan=0.3, gain=0.18)
# the road: the switchbacks cut bend by bend (a low rumble, knocks), the trucks' engines grinding up and down
t = road[0] + 0.2
while t < at(road, 0.45):
    add(sfx, thud(0.35, rng.uniform(60, 80)), t, pan=rng.uniform(-0.3, 0.3))
    t += rng.uniform(0.3, 0.45)
for j in range(3):
    add(sfx, engine(2.6, f=44 + 6 * j, gain=0.9, wob=5 + j), at(road, 0.35) + j * 0.9, pan=-0.4 + 0.4 * j)
# ปอยส่างลอง: the crowd, cymbals, feet in step
add(sfx, crowd(sanglong[1] - sanglong[0]), sanglong[0] + 0.1, pan=0.0, gain=0.22)
add(sfx, babble(sanglong[1] - sanglong[0], 1.0), sanglong[0] + 0.2, pan=0.2, gain=0.18)
t = sanglong[0] + 0.3
while t < sanglong[1] - 0.2:
    add(sfx, footstep(0.2), t, pan=rng.uniform(-0.5, 0.5))
    t += BEAT / 2
# จองพารา: a soft pluck as each lamp lights, the crowd, the tusker's rumble at the callback, a bell from the hill
t = chongpara[0] + 0.3
while t < today[1]:
    add(sfx, filt(pluck(rng.choice(PENTA[4:]), 0.6, bright=0.5), "low", 2000) * 0.5, t, pan=rng.uniform(-0.5, 0.5), gain=0.3)
    t += rng.uniform(0.35, 0.7)
add(sfx, babble(today[1] - chongpara[0], 0.9), chongpara[0], pan=0.2, gain=0.2)
# the legend giant rises out of the mist beyond the town (54.2-56.2 s): its rumble, then the trumpet as the trunk lifts
add(sfx, filt(rumble(1.4, 2.0), "low", 400), 54.3, pan=0.25, gain=0.75)
add(sfx, filt(trumpet(1.4), "low", 2300), 55.1, pan=0.25, gain=0.6)
add(sfx, gong(62, 3.0, 0.22), 55.1, pan=0.0)
add(sfx, filt(bell(262, 3.4, decay=1.8), "low", 2200), at(chongpara, 0.45), pan=0.2, gain=0.2)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.16, t0, pan=0.1)
    t_, step = t0, 0.24
    while t_ < t1 - 0.05:
        add(sfx, drum(92, 54, 0.25, 0.6), t_, pan=-0.1, gain=0.07 + 0.13 * (t_ - t0) / (t1 - t0))
        t_ += step
        step = max(0.09, step * 0.85)


order = [camp, shan, temples, mueang, grow, airport, road, sanglong, chongpara]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(70, 2.6, 0.18), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([98, 131, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 1.8
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_maehongson.wav", music, amb, sfx)
print("wrote public/soundtrack_maehongson.wav", {"hero": round(hero[0], 2), "chongpara": round(chongpara[0], 2)})
