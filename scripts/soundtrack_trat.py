"""Trat soundtrack: an eastern-seaboard palette (ranat bars, khlui, pi reed, klong and ching) over the Gulf, under a small sound
for everything that appears or moves: the giant elephant's footfalls splashing in the bay, its trumpet and the spray from its
trunk; Taksin's paddles and war drums, the junks' sails rattling down; the canal port's paddles, market voices and the
shophouses' posts knocked in; the French steam launch, boots and the flag rope; the procession's drums, the crowd and the
elephant flag going up; the fleets' engines and distant soft gunfire (no hits); the park's longtail, the falls and the birds;
the town's pops and traffic; the car ferry's engine and horn; the beach at dusk, voices, the elephant's call (the cover's callback), the
evening insects; fireworks at the end. Ambience is a sequence of places: the bay's swell, the estuary, the canal, the town
square, the open sea, the island forest, the strait, the beach. All code (no generated audio); kept under ~2.4 kHz (the owner
dislikes sharp highs).

Run:  npm run audio:trat
"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
import json  # noqa: E402
import synth  # noqa: E402

synth.init(json.load(open("out/timeline_trat.json"))["duration"])
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_trat.json")
Y = tl.YEAR
music, amb, sfx = stereo(), stereo(), stereo()
B = tl.beat
hero, taksin, port, french, handover, battle, park, grow, ferry, beach, today = (
    B("hero"), B("taksin"), B("port"), B("french"), B("handover"), B("battle"), B("park"), B("grow"), B("ferry"), B("beach"),
    B("today"))
at = lambda b, p: b[0] + p * (b[1] - b[0])
MUSIC_GAIN = 3.8  # the score 0 to +3 LU over the effects across the clip, never ducked (owner); measured below

# ---------------------------------------------------------------- score (A major pentatonic, 92 bpm)
BEAT = 60 / 92
PENTA = [57, 59, 61, 64, 66, 69, 71, 73, 76]
A, D, E, Fm, Bm = [45, 52, 57, 61], [50, 57, 62, 66], [52, 59, 64, 68], [42, 49, 54, 57], [47, 54, 59, 62]
sections = (
    (0.0, taksin[0], A, 0.95),
    (taksin[0], port[0], Fm, 1.0),
    (port[0], french[0], D, 0.95),
    (french[0], handover[0], Bm, 0.9),
    (handover[0], battle[0], A, 1.0),
    (battle[0], park[0], Fm, 0.95),
    (park[0], grow[0], D, 0.95),
    (grow[0], ferry[0], E, 1.0),
    (ferry[0], beach[0], Bm, 0.95),
    (beach[0], DUR, [45, 52, 57, 61, 64], 1.05),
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
pi_line(taksin[0], taksin[1], 0.06)
klong(taksin[0] + 0.3, taksin[1], 0.1)
ranat_line(port[0], port[1], 0.1, prob=0.75)
khlui_line(port[0] + 0.4, port[1], 0.05)
pi_line(french[0], french[1], 0.05)
ranat_line(french[0] + 0.8, french[1], 0.06, prob=0.45)
klong(handover[0] + 0.1, handover[1], 0.11)
ranat_line(handover[0], handover[1], 0.1, prob=0.8)
pi_line(battle[0], battle[1], 0.06)
klong(battle[0] + 0.4, battle[1], 0.06)
khlui_line(park[0], park[1], 0.07)
ranat_line(park[0], park[1], 0.07, prob=0.5)
ranat_line(grow[0], ferry[1], 0.11, prob=0.75)
klong(grow[0] + 1.0, ferry[1], 0.08)
khlui_line(ferry[0], ferry[1], 0.05)
ranat_line(beach[0], DUR - 3.0, 0.13, prob=0.85)
khlui_line(beach[0], DUR - 3.0, 0.05)
klong(beach[0] + 0.2, DUR - 3.0, 0.1)

# ---------------------------------------------------------------- ambience: a sequence of places (8-12 dB under the score)
TT = np.arange(N) / SR


def surf_bed(gain, rate=0.11):
    """the swell on the shore: pink noise breathing at the swell's period"""
    sw = 0.45 + 0.55 * np.clip(np.sin(2 * np.pi * rate * TT) * 1.3, 0, 1)
    return filt(pink(N), "band", (90, 800)) * sw * gain


def on(t0, t1, fade=1.0):
    return np.clip((TT - t0) / fade, 0, 1) * (1 - np.clip((TT - t1) / fade, 0, 1))


lap = lambda rate: (0.5 + 0.5 * np.sin(2 * np.pi * rate * TT) ** 2)
# the bay under the cover; the estuary; the canal (a soft lapping); the town square (wind in the trees); the open sea; the
# island forest; the strait; the beach at dusk
add(amb, surf_bed(0.13, 0.09) * on(0, taksin[0] + 0.5), 0, pan=0.2)
add(amb, surf_bed(0.1, 0.13) * on(taksin[0], port[0] + 0.3), 0, pan=-0.2)
add(amb, filt(pink(N), "band", (150, 700)) * lap(0.7) * on(port[0], french[0] + 0.3) * 0.1, 0, pan=-0.2)
add(amb, filt(pink(N), "band", (80, 400)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * TT)) * on(french[0], battle[0] + 0.3) * 0.11, 0)
add(amb, surf_bed(0.12, 0.07) * on(battle[0], park[0] + 0.3), 0, pan=0.3)
add(amb, filt(pink(N), "band", (300, 1500)) * on(park[0], grow[0] + 0.3) * 0.06, 0, pan=-0.3)
add(amb, surf_bed(0.09, 0.1) * on(ferry[0], beach[0] + 0.3), 0, pan=0.2)
add(amb, surf_bed(0.13, 0.12) * on(beach[0], DUR - 1.0), 0, pan=0.4)
add(amb, filt(pink(N), "low", 450) * np.clip((Y - 1960) / 60, 0, 1) * on(grow[0], beach[0] + 0.3) * 0.1, 0)
t = 0.3
while t < DUR - 6:
    i = int(t * SR)
    if tl.NIGHT[i] < 0.2 and not (battle[0] - 0.3 < t < battle[1]):
        add(amb, filt(chirp_bird(), "low", 2400), t, pan=rng.uniform(-0.8, 0.8), gain=0.8 if park[0] < t < park[1] else 0.4)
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


def longtail(dur, gain=1.0):
    """a longtail's car engine on its long shaft: a raspy putter"""
    return engine(dur, 62, gain, 13.0)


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


def spray(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (500, 2200)) * np.sin(np.pi * t / dur) * 0.22 * gain


def boom(gain=1.0):
    """distant naval gunfire: a deep soft thump with a long low tail (no crack)"""
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 2.5) + 30) / SR) * np.exp(-t * 3.0)
    rumble = filt(noise(n), "low", 180) * np.exp(-t * 2.0) * 0.6
    return filt(body + rumble, "low", 600) * 0.4 * gain


def horn(dur=1.4, f=110, gain=1.0):
    """a ship's horn: two low tones, soft attack"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    return filt(w, "low", 900) * env_ar(n, 0.12, 0.4) * 0.12 * gain


def falls(dur, gain=1.0):
    n = int(dur * SR)
    return filt(noise(n), "band", (250, 1600)) * env_ar(n, 0.6, 0.8) * 0.14 * gain


def insects(dur, gain=1.0):
    """the evening insects: a soft pulsing band, kept low"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return filt(noise(n), "band", (1500, 2300)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t) ** 2) * env_ar(n, 1.0, 1.0) * 0.05 * gain


# the cover: the giant's footfalls splash in the bay, it lifts its trunk and trumpets, the spray hisses down twice; a low gong;
# it sinks away
for k in range(4):
    add(sfx, thud(0.9, 60), 0.1 + k * 0.98, pan=-0.1)
    add(sfx, splash() * 0.6, 0.18 + k * 0.98, pan=-0.1)
add(sfx, filt(trumpet_elephant(1.3), "low", 2300), 0.75, pan=-0.2, gain=0.9)
add(sfx, spray(0.8, 1.0), 1.0, pan=-0.3)
add(sfx, spray(0.8, 0.9), 2.3, pan=-0.3)
add(sfx, gong(66, 3.0, 0.28), 2.0, pan=0.0)
add(sfx, filt(whoosh(0.9, 0.5), "low", 1400), 3.3, pan=0.0, gain=0.4)  # the giant sinks away
add(sfx, splash() * 0.5, 3.8, pan=0.0)
# ราว 2310: the war boats paddle down the river to drums, the crews shout as they ring the junks, the junks' sails rattle down
add(sfx, paddles(at(taksin, 0.7) - taksin[0], 0.9, 0.45), taksin[0] + 0.1, pan=0.2)
t = at(taksin, 0.1)
while t < at(taksin, 0.75):
    add(sfx, drum(rng.uniform(85, 100), 54, 0.28, 0.8), t, pan=-0.2, gain=0.5)
    t += BEAT / 2
add(sfx, babble(2.2, 1.3), at(taksin, 0.45), pan=0.1, gain=0.3)
for k in range(4):
    add(sfx, rope(0.9, 0.8), at(taksin, 0.73) + 0.15 * k, pan=0.3 - 0.2 * k)
    add(sfx, filt(whoosh(0.6, 0.4), "low", 1200), at(taksin, 0.75) + 0.15 * k, pan=0.3 - 0.2 * k, gain=0.3)
add(sfx, gong(74, 2.4, 0.2), at(taksin, 0.9), pan=0.0)
# the canal port: a post knocked in for each shophouse as it goes up (on the year it appears), paddles, the market's voices
shops = 34
for j in range(shops):
    ty = tl.t_of(1826 + (j / shops) * 60 + 2.5)
    if port[0] - 0.6 < ty < port[1]:
        add(sfx, thud(0.3, rng.uniform(120, 170)), ty, pan=rng.uniform(-0.5, 0.5))
        add(sfx, tick(0.5), ty + 0.08, pan=rng.uniform(-0.5, 0.5))
add(sfx, paddles(port[1] - port[0] - 0.4, 0.6, 0.7), port[0] + 0.2, pan=-0.3)
add(sfx, babble(port[1] - port[0] - 0.6, 1.1), port[0] + 0.4, pan=0.1, gain=0.28)
# the French: the steam launch chugs up the canal and whistles, boots on the road, the drum, the flag rope
n = int(2.4 * SR)
add(sfx, engine(2.4, 44, 0.8, 5.0), french[0] - 0.4, pan=0.3)
add(sfx, filt(steam_whistle(1.0), "low", 1500), at(french, 0.2), pan=0.3, gain=0.5)
t = at(french, 0.3)
while t < at(french, 0.78):
    add(sfx, footstep(0.45), t, pan=rng.uniform(-0.3, 0.3))
    add(sfx, footstep(0.35), t + 0.11, pan=rng.uniform(-0.3, 0.3))
    t += 0.34
t = at(french, 0.3)
while t < at(french, 0.7):
    add(sfx, drum(160, 120, 0.12, 0.6), t, pan=0.1, gain=0.25)
    t += 0.68
add(sfx, rope(1.4, 0.9), at(french, 0.74), pan=-0.1)
add(sfx, filt(bell(392, 1.8, decay=1.4), "low", 1800), at(french, 0.9), pan=0.0, gain=0.08)
# 2450: the French leave (boots, the launch), the procession's drums, the crowd, the elephant flag up, a gong
add(sfx, rope(1.2, 0.8), at(handover, 0.1), pan=-0.1)
t = at(handover, 0.32)
while t < at(handover, 0.6):
    add(sfx, footstep(0.35), t, pan=0.4)
    t += 0.3
add(sfx, engine(2.2, 44, 0.6, 5.0), at(handover, 0.6), pan=0.4)
t = at(handover, 0.02)
while t < at(handover, 0.55):
    add(sfx, drum(rng.uniform(90, 110), 56, 0.25, 0.7), t, pan=-0.2, gain=0.45)
    add(sfx, footstep(0.3), t + 0.15, pan=rng.uniform(-0.3, 0.3))
    t += BEAT / 2
add(sfx, rope(1.6, 1.0), at(handover, 0.33), pan=-0.1)
add(sfx, crowd(handover[1] - at(handover, 0.3)), at(handover, 0.3), pan=0.1, gain=0.2)
add(sfx, gong(74, 2.6, 0.24), at(handover, 0.52), pan=0.0)
# 2484: the fleets' engines, a horn, distant soft gunfire as they pass (no hits)
add(sfx, engine(battle[1] - battle[0], 38, 0.9, 2.5), battle[0], pan=0.2)
add(sfx, horn(1.6, 98, 1.0), at(battle, 0.12), pan=-0.3)
t = at(battle, 0.22)
while t < at(battle, 0.95):
    add(sfx, boom(rng.uniform(0.5, 0.8)), t, pan=rng.uniform(-0.6, 0.6))
    t += rng.uniform(0.5, 0.9)
# 2525: the longtail to the pier, the visitors' voices and steps, the falls, the forest birds
add(sfx, longtail(at(park, 0.3) - park[0] + 0.4, 0.8), park[0] - 0.2, pan=0.3)
add(sfx, babble(2.0, 0.9), at(park, 0.3), pan=-0.1, gain=0.22)
t = at(park, 0.3)
while t < park[1] - 0.3:
    add(sfx, footstep(0.22), t, pan=rng.uniform(-0.4, 0.2))
    t += 0.28
add(sfx, falls(park[1] - park[0] + 0.4, 1.0), park[0], pan=-0.3)
for k in range(4):
    add(sfx, filt(chirp_bird(), "low", 2200), at(park, 0.15 + 0.2 * k), pan=rng.uniform(-0.6, 0.6), gain=0.6)
# the grow shot: a pop per block, traffic; then the car ferry's engine and horn over the strait
t = at(grow, 0.05)
while t < grow[1]:
    add(sfx, blip(gain=0.5), t, pan=rng.uniform(-0.7, 0.7))
    t += rng.exponential(0.16)
n = int((grow[1] - grow[0]) * SR)
add(sfx, filt(pink(n), "low", 160) * (0.7 + 0.3 * np.sin(2 * np.pi * 8 * np.arange(n) / SR)) * env_ar(n, 1.0, 1.0) * 0.18, grow[0], pan=-0.3)
add(sfx, engine(ferry[1] - ferry[0] + 0.3, 46, 0.7, 4.0), ferry[0], pan=0.2)
add(sfx, horn(1.4, 131, 0.9), at(ferry, 0.55), pan=0.2)
add(sfx, babble(1.6, 0.9), at(ferry, 0.65), pan=-0.2, gain=0.18)
# resorts going up on เกาะช้าง (late in the grow beat and into the beach): a soft post-knock each
for j in range(18):
    ty = tl.t_of(1986 + (j / 18) * 24 + 1.5)
    if ty < beach[1]:
        add(sfx, thud(0.22, rng.uniform(130, 170)), ty, pan=rng.uniform(-0.5, 0.5))
# the beach at dusk: voices, the elephant's call (the cover's callback), the longtails, insects, a bell
add(sfx, babble(today[1] - beach[0], 1.2), beach[0] + 0.6, pan=0.2, gain=0.28)
add(sfx, crowd(today[1] - beach[0]), beach[0] + 0.8, pan=-0.2, gain=0.15)
add(sfx, filt(trumpet_elephant(1.1), "low", 2100), at(beach, 0.45), pan=-0.1, gain=0.45)
for k in range(6):
    add(sfx, thud(0.25, 70), at(beach, 0.1) + k * 0.9, pan=-0.1)
add(sfx, longtail(2.0, 0.5), at(beach, 0.15), pan=0.5)
add(sfx, insects(DUR - at(beach, 0.4), 1.0), at(beach, 0.4), pan=0.0)
add(sfx, filt(bell(523, 2.6, decay=1.6), "low", 2300), at(beach, 0.3), pan=0.0, gain=0.12)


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


order = [taksin, port, french, handover, battle, park, grow, ferry, beach]
for a_, b_ in zip(order, order[1:]):
    bridge_gap(a_[1] - 0.9, b_[0] + 0.05)
    add(sfx, gong(74, 2.6, 0.2), b_[0], pan=0.05)
for i in range(6):
    add(sfx, filt(firework_pop(), "low", 2000), DUR - 4.4 + i * 0.6 + rng.uniform(0, 0.2), pan=rng.uniform(-0.6, 0.6), gain=0.3)
for i in range(4):
    add(music, gong(rng.choice([110, 147, 165]), 2.4, 0.1), DUR - 4.0 + i * 0.8, pan=rng.uniform(-0.5, 0.5))
music *= MUSIC_GAIN
amb *= 4.7
_m = music * 0.75 + reverb(music, 3.2, 1.3, seed=5) * 0.45
_e = amb + sfx * 0.9 + reverb(sfx, 2.0, 0.8, seed=9) * 0.25
_a = amb
print(f"  score over effects: {lufs(_m) - lufs(_e):+.1f} LU; ambience under score: {lufs(_a) - lufs(_m):+.1f} LU")
mix = master("public/soundtrack_trat.wav", music, amb, sfx)
print("wrote public/soundtrack_trat.wav", {"hero": round(hero[0], 2), "beach": round(beach[0], 2)})
