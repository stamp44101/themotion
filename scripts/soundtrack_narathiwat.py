"""Narathiwat soundtrack: a southern palette (gambus plucks, the serunai reed, rebana frame drums and gongs) over the gulf,
under a small sound for everything that appears or moves: the giant kolek's sail cracking full, its hull creaking on the
swell; the villagers' footsteps, timbers laid down and pegs knocked into the mosque, each stage set; the fishing village's
posts, paddles and sails as the kolek run out; the steam launch, the procession's feet, the crowd and the flag rope in 2458;
hammers on the Buddha's scaffold, the temple bell as the gold goes on, the pilgrims' steps; the palace's builders and the
royal cars; the town's pops and traffic; the beach's surf, the casuarinas, children and the kite; the fleet coming home at
dusk, voices on the bank, lamps lit, the evening insects; fireworks at the end. Ambience is a sequence of places: the open
gulf, the forest under the Budo hills, the river mouth, the town, the hill, the shore road, the beach, the mouth at dusk.
All code (no generated audio); kept under ~2.4 kHz (the owner dislikes sharp highs).

Run:  npm run audio:narathiwat
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_narathiwat.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_narathiwat.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, mosque, fishing, rename, buddha, palace, grow, narathat, payoff, today = (
    B("hero"), B("mosque"), B("fishing"), B("rename"), B("buddha"), B("palace"), B("grow"), B("narathat"), B("payoff"),
    B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 2.7  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (D, a Malay-flavoured mode: D E F# G A Bb C, 96 bpm)
BEAT = 60 / 96
MODE = [50, 52, 54, 55, 57, 58, 60, 62, 64, 66, 67, 69]
Dm, Gm, A7, Bb, C = [38, 45, 50, 54], [43, 50, 55, 58], [45, 52, 57, 61], [46, 53, 58, 62], [48, 55, 60, 64]
sections = (
    (0.0, mosque[0], Dm, 0.95),
    (mosque[0], fishing[0], Gm, 0.95),
    (fishing[0], rename[0], Dm, 1.0),
    (rename[0], buddha[0], Bb, 0.95),
    (buddha[0], palace[0], Gm, 0.95),
    (palace[0], grow[0], C, 0.95),
    (grow[0], narathat[0], Dm, 1.0),
    (narathat[0], payoff[0], Bb, 0.95),
    (payoff[0], DUR, [38, 45, 50, 54, 57], 1.05),
)
for t0, t1, notes, lvl in sections:
    add(music, pad(notes, t1 - t0 + 0.6, bright=1400), t0, gain=0.11 * lvl)


def gambus_line(t0, t1, amp, step=BEAT / 2, prob=0.8):
    """the gambus (the Malay lute): plucked runs that step through the mode"""
    i = 6
    t = t0
    while t < t1:
        if rng.random() < prob:
            i = int(np.clip(i + rng.choice([-2, -1, -1, 1, 1, 2]), 0, len(MODE) - 1))
            add(music, filt(pluck(MODE[i], 1.1, 0.8), "low", 2200), t, pan=rng.uniform(-0.4, 0.2), gain=amp)
        t += step


def serunai_line(t0, t1, amp):
    """the serunai (the southern shawm) over it"""
    t = t0
    i = 5
    while t < t1 - 0.4:
        d = BEAT * rng.choice([1, 2, 2])
        i = int(np.clip(i + rng.choice([-1, 1, -2, 2, 1]), 0, len(MODE) - 1))
        add(music, filt(pi_reed(MODE[i], d * 1.05, vib=6.0), "low", 2100), t, pan=0.25, gain=amp)
        t += d


def rebana(t0, t1, gain):
    """rebana frame drums: a deep open stroke and a slapped rim, interlocking"""
    pat = [1.0, 0, 0.45, 0.6, 0, 0.45, 0.8, 0.4]
    t = t0
    k = 0
    while t < t1:
        g = pat[k % len(pat)]
        if g:
            deep = k % 4 == 0
            add(music, drum(rng.uniform(150, 170) if deep else rng.uniform(260, 300), 80 if deep else 180, 0.18, 0.7), t,
                pan=-0.25 if deep else 0.25, gain=gain * g)
        t += BEAT / 2
        k += 1


def gongs(t0, t1, gain):
    """the gong on the bar"""
    t = t0
    while t < t1:
        add(music, gong(73.4, 2.4, 0.5), t, pan=0.0, gain=gain)
        t += BEAT * 4


serunai_line(0.2, hero[1], 0.07)
gongs(0.0, hero[1], 0.1)
gambus_line(mosque[0], mosque[1], 0.08, prob=0.6)
serunai_line(mosque[0] + 1.2, mosque[1], 0.04)
gambus_line(fishing[0], fishing[1], 0.11, prob=0.8)
rebana(fishing[0] + 0.4, fishing[1], 0.08)
rebana(rename[0], rename[1], 0.11)
serunai_line(rename[0] + 0.4, rename[1], 0.06)
gongs(rename[0], rename[1], 0.08)
gambus_line(buddha[0], buddha[1], 0.07, prob=0.5)
serunai_line(buddha[0], buddha[1], 0.04)
gambus_line(palace[0], palace[1], 0.08, prob=0.6)
rebana(palace[0] + 0.6, palace[1], 0.06)
gambus_line(grow[0], grow[1], 0.12, prob=0.8)
rebana(grow[0] + 1.0, grow[1], 0.08)
gambus_line(narathat[0], narathat[1], 0.09, prob=0.55)
serunai_line(narathat[0] + 0.6, narathat[1], 0.04)
gambus_line(payoff[0], DUR - 3.0, 0.13, prob=0.85)
serunai_line(payoff[0], DUR - 3.0, 0.06)
rebana(payoff[0] + 0.2, DUR - 3.0, 0.1)
gongs(payoff[0], DUR - 3.0, 0.07)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the swell on the shore: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


lap = lambda rate: (0.5 + 0.5 * np.sin(2 * np.pi * rate * TT) ** 2)
# the open gulf under the cover; the forest under the Budo hills; the river mouth; the town; the hill of เขากง (wind); the
# shore road; the town's hum (grow); the beach; the mouth at dusk
add(amb, surf_bed(0.13, 0.08) * on(0, mosque[0] + 0.5), 0, pan=0.2)
add(amb, filt(pink(N), "band", (300, 1500)) * on(mosque[0], fishing[0] + 0.3) * 0.06, 0, pan=-0.3)
add(amb, surf_bed(0.1, 0.12) * on(fishing[0], rename[0] + 0.3), 0, pan=0.3)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.7) * on(rename[0], buddha[0] + 0.3) * 0.09, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(buddha[0], palace[0] + 0.3) * 0.11, 0)
add(amb, surf_bed(0.09, 0.1) * on(palace[0], grow[0] + 0.3), 0, pan=-0.3)
add(amb, filt(pink(N), "low", 450) * on(grow[0], narathat[0] + 0.3) * 0.1, 0)
add(amb, surf_bed(0.13, 0.13) * on(narathat[0], payoff[0] + 0.3), 0, pan=0.4)
add(amb, surf_bed(0.11, 0.09) * on(payoff[0], DUR - 1.0), 0, pan=0.2)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2:
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if mosque[0] < t < mosque[1] else 0.4)
    t += rng.exponential(1.4)


# ---------------------------------------------------------------- the small sounds
def blip(f=None, gain=1.0):
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    f0 = f or rng.uniform(320, 620)
    tone = np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t * 9)) / SR) * np.exp(-t * 26)
    knock_ = filt(noise(n), "band", (600, 2200)) * np.exp(-t * 90) * 0.25
    return (tone + knock_) * 0.55 * gain


def babble(dur, density=1.0, lo=250, hi=1100):
    n = int(dur * SR)
    syl = np.zeros(n)
    k = 0
    while k < n:
        L = int(rng.uniform(0.08, 0.22) * SR)
        syl[k : k + L] = rng.uniform(0.3, 1.0) * np.hanning(min(L, n - k))
        k += L + int(rng.exponential(0.06 / density) * SR)
    v = filt(noise(n), "band", (lo, hi)) + 0.5 * filt(noise(n), "band", (1200, 2400))
    return v * filt(syl, "low", 30) * env_ar(n, 0.3, 0.5) * 0.6


def tick(gain=1.0):
    n = int(0.05 * SR)
    return filt(noise(n), "band", (900, 2200)) * np.exp(-np.arange(n) / SR * 120) * 0.35 * gain


def thud(gain=1.0, f=90):
    return filt(drum(f, 48, 0.3, 0.8), "low", 900) * gain


def peg(gain=1.0):
    """a wooden peg knocked into a joint: a dull knock and a short ring of the timber"""
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * rng.uniform(380, 460) * t) * np.exp(-t * 30)
    return filt(body + filt(noise(n), "band", (500, 1800)) * np.exp(-t * 80) * 0.6, "low", 2000) * 0.35 * gain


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


def sail_fill(gain=1.0):
    """a lug sail cracking full: a soft whoomp and a flutter"""
    n = int(0.7 * SR)
    t = np.arange(n) / SR
    whoomp = filt(noise(n), "band", (120, 600)) * np.exp(-t * 7) * 0.5
    flutter = filt(noise(n), "band", (300, 1200)) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * t)) * np.exp(-t * 4) * 0.2
    return (whoomp + flutter) * gain


def insects(dur, gain=1.0):
    """the evening insects: a soft pulsing band, kept low"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) ** 2) * env_ar(n, 1.0, 1.0) * 0.05 * gain


def wind(dur, gain=1.0):
    """wind through the casuarinas: a soft breathing hiss"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "band", (400, 1600)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t) ** 2) * env_ar(n, 0.8, 0.8) * 0.12 * gain


def car_pass(gain=1.0):
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    return filt(pink(n), "low", 300) * np.sin(np.pi * t / 1.6) ** 2 * 0.25 * gain


# the cover: the giant kolek's sail cracks full, its hull creaks on the swell, water slaps the bow; a low gong; it settles
# into the gulf
add(sfx, sail_fill(1.0), 0.15, pan=-0.1)
add(sfx, sail_fill(0.6), 1.9, pan=-0.1)
for k in range(3):
    add(sfx, filt(creak(0.7), "low", 1800), 0.5 + k * 0.95, pan=0.1, gain=0.5)
    add(sfx, splash() * 0.35, 0.9 + k * 0.95, pan=0.2)
add(sfx, gong(66, 3.0, 0.28), 1.6, pan=0.0)
add(sfx, filt(whoosh(0.9, 0.5), "low", 1400), 3.2, pan=0.0, gain=0.4)  # the giant settles away
add(sfx, splash() * 0.5, 3.8, pan=0.0)
# ราว 2160-2180: footsteps of the carriers, a timber laid down each trip, pegs knocked in, a thud as each stage stands
t = at(mosque, 0.1)
while t < at(mosque, 0.95):
    add(sfx, footstep(0.3), t, pan=rng.uniform(-0.4, 0.0))
    t += 0.32
t = at(mosque, 0.12)
while t < at(mosque, 0.92):
    add(sfx, thud(0.35, rng.uniform(100, 130)), t, pan=rng.uniform(-0.3, 0.3))
    t += 1.55
t = at(mosque, 0.15)
while t < at(mosque, 0.95):
    add(sfx, peg(rng.uniform(0.5, 0.9)), t, pan=rng.uniform(-0.5, 0.5))
    t += rng.uniform(0.18, 0.42)
for p in (0.05, 0.25, 0.35, 0.5, 0.66, 0.82):  # posts, floor, walls, roof, tiers, the pavilion
    add(sfx, thud(0.45, 80), at(mosque, p + 0.12), pan=0.0)
add(sfx, babble(1.6, 0.8), at(mosque, 0.3), pan=-0.2, gain=0.18)
# the fishing village: a post for each house as it goes up, voices, paddles as the kolek row out, sails set at sea, gulls
houses = 26
for j in range(houses):
    ty = tl.t_of(1770 + (j / houses) * 110 + 3)
    if fishing[0] - 0.6 < ty < fishing[1]:
        add(sfx, thud(0.28, rng.uniform(120, 170)), ty, pan=rng.uniform(-0.5, 0.5))
        add(sfx, tick(0.4), ty + 0.08, pan=rng.uniform(-0.5, 0.5))
add(sfx, babble(fishing[1] - fishing[0] - 1.0, 1.0), fishing[0] + 0.4, pan=-0.2, gain=0.24)
add(sfx, paddles(at(fishing, 0.6) - at(fishing, 0.1), 0.9, 0.42), at(fishing, 0.1), pan=0.2)
for k in range(6):
    add(sfx, sail_fill(0.5), at(fishing, 0.42 + 0.07 * k), pan=0.4 - 0.15 * k)
for k in range(3):
    add(sfx, filt(chirp_bird(), "low", 2000), at(fishing, 0.5 + 0.15 * k), pan=rng.uniform(-0.6, 0.6), gain=0.5)
# 2458: the launch chugs up the river and whistles, the hall's posts, feet of the procession, the crowd, the flag rope, a gong
add(sfx, engine(2.6, 44, 0.8, 5.0), rename[0] - 0.3, pan=0.3)
add(sfx, filt(steam_whistle(1.0), "low", 1500), at(rename, 0.18), pan=0.3, gain=0.45)
for k in range(5):
    add(sfx, thud(0.3, 110), rename[0] - 0.3 + k * 0.12, pan=-0.3)
t = at(rename, 0.22)
while t < at(rename, 0.75):
    add(sfx, footstep(0.35), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, footstep(0.28), t + 0.14, pan=rng.uniform(-0.3, 0.3))
    t += 0.36
add(sfx, crowd(rename[1] - at(rename, 0.2)), at(rename, 0.2), pan=0.1, gain=0.2)
add(sfx, rope(1.5, 1.0), at(rename, 0.72), pan=-0.1)
add(sfx, gong(73.4, 2.6, 0.24), at(rename, 0.88), pan=0.0)
# 2512: hammers on the scaffold, the stages set, the temple bell as the gold goes on, the scaffold down, pilgrims' steps
t = at(buddha, 0.02)
while t < at(buddha, 0.55):
    add(sfx, tick(0.7), t, pan=rng.uniform(-0.4, 0.4))
    add(sfx, peg(0.4), t + 0.05, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.2, 0.4)
for p in (0.1, 0.3, 0.45):
    add(sfx, thud(0.4, 85), at(buddha, p), pan=0.0)
add(sfx, filt(bell(392, 3.0, decay=1.4), "low", 1900), at(buddha, 0.62), pan=0.0, gain=0.14)
add(sfx, filt(bell(294, 3.0, decay=1.4), "low", 1900), at(buddha, 0.78), pan=0.1, gain=0.1)
for k in range(6):
    add(sfx, tick(0.6), at(buddha, 0.66) + k * 0.07, pan=0.3)
t = at(buddha, 0.5)
while t < buddha[1] - 0.2:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.3, 0.3))
    t += 0.3
# 2516: the residence's builders, the royal cars along the shore road, people cheering softly, a bell
t = at(palace, 0.0)
while t < at(palace, 0.35):
    add(sfx, thud(0.25, rng.uniform(120, 160)), t, pan=rng.uniform(-0.4, 0.4))
    t += rng.uniform(0.15, 0.3)
for k in range(5):
    add(sfx, car_pass(0.8), at(palace, 0.2) + k * 0.42, pan=-0.4 + 0.2 * k)
add(sfx, crowd(2.4), at(palace, 0.45), pan=0.2, gain=0.16)
add(sfx, filt(bell(440, 2.4, decay=1.6), "low", 2000), at(palace, 0.85), pan=0.0, gain=0.08)
# the grow shot: a pop per block, traffic
t = at(grow, 0.05)
while t < grow[1]:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.18, grow[0], pan=-0.3)
# หาดนราทัศน์: wind in the casuarinas, children's voices, the kite's string humming, gulls
add(sfx, wind(narathat[1] - narathat[0] + 0.4, 1.0), narathat[0], pan=-0.3)
add(sfx, babble(narathat[1] - narathat[0] - 0.8, 1.3, 500, 1600), narathat[0] + 0.5, pan=0.2, gain=0.2)
add(sfx, rope(1.2, 0.5), at(narathat, 0.3), pan=0.4)
for k in range(4):
    add(sfx, filt(chirp_bird(), "low", 2200), at(narathat, 0.15 + 0.2 * k), pan=rng.uniform(-0.6, 0.6), gain=0.5)
# the payoff at dusk: the fleet's paddles and a putter home, voices on the bank, the lamps lit (soft pings), insects, a bell
add(sfx, paddles(at(payoff, 0.8) - payoff[0], 0.6, 0.5), payoff[0], pan=0.3)
add(sfx, engine(3.0, 58, 0.4, 11.0), at(payoff, 0.1), pan=0.4)
add(sfx, babble(today[1] - payoff[0], 1.2), payoff[0] + 0.6, pan=0.2, gain=0.26)
add(sfx, crowd(today[1] - payoff[0]), payoff[0] + 0.8, pan=-0.2, gain=0.14)
for k in range(10):
    add(sfx, filt(bell(rng.choice([523, 587, 659, 784]), 0.9, decay=3.0), "low", 2300), at(payoff, 0.15) + k * 0.33, pan=rng.uniform(-0.6, 0.6), gain=0.04)
add(sfx, insects(DUR - at(payoff, 0.4), 1.0), at(payoff, 0.4), pan=0.0)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(payoff, 0.3), pan=0.0, gain=0.1)


# ---------------------------------------------------------------- the gaps between beats: a rising bridge into each
def bridge_gap(t0, t1):
    n = int((t1 - t0) * SR)
    rise = 0.45 + 0.55 * np.linspace(0, 1, n) ** 1.6
    add(sfx, filt(pink(n), "band", (180, 1400)) * rise * 0.18, t0, pan=0.1)
    t, step = t0, 0.24
    while t < t1 - 0.05:
        add(sfx, drum(150, 80, 0.2, 0.6), t, pan=-0.1, gain=0.07 + 0.13 * (t - t0) / (t1 - t0))
        t += step
        step = max(0.09, step * 0.85)


order = [mosque, fishing, rename, buddha, palace, grow, narathat, payoff]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(73.4, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([73.4, 110, 147]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 5.6
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_narathiwat.wav", music, amb, sfx)
print("wrote public/soundtrack_narathiwat.wav", {"hero": round(hero[0], 2), "payoff": round(payoff[0], 2)})
