"""The voiced landmark reel of Luang Pho Thong Kham (Wat Traimit), 60 s, in two mixes.

One score and one bed of small sounds, cut on the recorded lines. The voice sits on top in
soundtrack_traimit.wav; soundtrack_traimit_novoice.wav is the same mix without it, for the other
half of the trial. The score is written sparse where someone speaks, so nothing has to duck.

  node scripts/export_timeline.mjs src/landmarks/traimit/timeline.ts out/timeline_traimit.json
  python3 scripts/soundtrack_traimit.py
"""
import json
import os
import subprocess
import sys

import numpy as np
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import resample_poly

sys.path.insert(0, os.path.dirname(__file__))
import synth  # noqa: E402

DUR = 60
synth.init(DUR)
from synth import *  # noqa: E402,F403

tl = Timeline("out/timeline_traimit.json")
EV = tl.events
SH = EV["shots"]
SNAP, BREAK = EV["snap"], EV["break"]
AT = {l["id"]: l for l in EV["lines"]}
music, amb, sfx = stereo(), stereo(), stereo()
rng = np.random.default_rng(7)


def bed(sig, a, b, fade=0.5, pan=0.0, gain=1.0):
    """a stretch of ambience that fades in and out at its shot"""
    n = int((b - a) * SR)
    x = np.array(sig[:n], dtype=float)
    f = min(int(fade * SR), n // 2)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    add(amb, x, a, pan=pan, gain=gain)


# ------------------------------------------------------------------ score
# D minor pentatonic for what is hidden, D major when it is seen.
chords = [
    (0.0, 7.2, [50, 57, 62, 65], 1500, 0.62), (6.8, 5.2, [50, 57, 62, 66], 2100, 0.62), (11.6, 7.0, [46, 53, 58, 62], 1100, 0.46),
    (18.2, 4.4, [38, 45], 600, 0.62), (22.0, 5.0, [43, 50, 58, 62], 1100, 0.4), (26.4, 6.0, [48, 55, 60, 64], 1900, 0.6),
    (31.8, 4.0, [53, 60, 65, 69], 1800, 0.42), (35.6, 3.2, [50, 57, 65], 1200, 0.56), (38.2, SNAP - 38.2, [46, 53, 58], 1200, 0.62),
    (BREAK, 6.4, [38, 50, 57, 62, 66, 69], 3000, 0.86), (50.6, 4.6, [43, 55, 59, 62], 1900, 0.6), (54.8, 5.2, [38, 50, 57, 62, 66], 2400, 0.74),
]
for t0, d, notes, br, g in chords:
    add(music, pad(notes, d + 0.9, br), t0, gain=g)
# khlui: phrases in the gaps between lines, one long note where the voice speaks
for t, m, d, g in ((3.7, 74, 0.8, 0.35), (6.7, 77, 0.9, 0.7), (11.05, 78, 1.1, 0.6), (17.5, 70, 0.9, 0.55), (26.0, 74, 0.7, 0.7), (26.7, 76, 0.8, 0.7),
                   (31.4, 79, 0.6, 0.7), (32.0, 76, 0.8, 0.7), (47.0, 78, 0.9, 0.9), (47.9, 81, 1.3, 0.95), (49.3, 78, 0.7, 0.8), (50.0, 74, 1.2, 0.8),
                   (55.7, 74, 0.7, 0.75), (56.4, 78, 0.7, 0.8), (57.1, 81, 2.0, 0.85)):
    add(music, khlui(m, d), t, pan=0.18, gain=g)
# ranat: slow drops on the lamps, a steady walk on Yaowarat, the bright run when the gold shows
for i in range(12):
    add(music, ranat([74, 70, 67, 65, 62][i % 5], 0.9), AT["lost"]["at"] + 0.95 + i * 0.19, pan=-0.3 + 0.05 * i, gain=0.2)
for i, t in enumerate(np.arange(32.2, 36.1, 0.25)):
    add(music, ranat([72, 77, 81, 77, 74, 77, 79, 77][i % 8], 0.5), t, pan=0.3, gain=0.34)
for i in range(16):
    add(music, ranat([62, 66, 69, 74, 78, 81, 86, 81][i % 8] , 0.8), BREAK + 0.35 + i * 0.125, pan=-0.35 + 0.045 * i, gain=0.55)
for t in np.arange(BREAK + 0.6, 51.0, 1.0):
    add(music, ching(), t, pan=0.25, gain=0.35)
# low drum: the war, then the hoist
for t in np.arange(12.4, 17.8, 1.2):
    add(music, drum(82, 44, 0.8), t, gain=0.36)
    add(music, drum(82, 44, 0.6), t + 0.3, gain=0.2)
for t, g in ((38.4, 0.4), (39.6, 0.4), (40.8, 0.45), (41.7, 0.5), (42.4, 0.55), (42.9, 0.6), (43.2, 0.6)):
    add(music, drum(76, 42, 0.8), t, gain=g)
add(music, gong(73.4, 7), BREAK, gain=0.95)
add(music, gong(98, 5), 0.0, gain=0.5)
add(music, gong(73.4, 6), 55.6, gain=0.6)
# rising air into each cut
for t, d, g in ((5.9, 1.3, 0.35), (10.8, 1.1, 0.45), (21.3, 1.2, 0.3), (25.6, 1.2, 0.35), (31.0, 1.2, 0.4), (37.4, 1.1, 0.35), (BREAK - 0.9, 1.0, 0.6), (49.7, 1.1, 0.35), (55.0, 1.6, 0.3)):
    add(sfx, whoosh(d, 0.8), t, gain=g)

# ------------------------------------------------------------------ places
air = filt(pink(N), "low", 500)
bed(air * 0.02, 0, DUR, 0.3)
# the cover: war smoke behind, trowels in front
bed(crackle(7.4), 0, 7.4, 0.4, 0.5, 0.3)
bed(roar(7.0) * 0.4, 0.2, 7.0, 1.0, 0.4, 0.2)


def scrape(d=0.42):
    n = int(d * SR)
    return filt(noise(n), "band", (900, 3800)) * env_ar(n, 0.12, 0.2) * 0.35


for i, t in enumerate(np.arange(0.35, 6.6, 0.62)):
    add(sfx, scrape(), t, pan=-0.4 + 0.8 * (i % 3) / 2, gain=0.55)
# the hall at dawn
for t, p in ((7.6, -0.5), (8.9, 0.5), (10.3, -0.2)):
    add(amb, chirp_bird(), t, pan=p, gain=0.4)
add(sfx, bell(523, 4), 7.0, pan=0.2, gain=0.35)
# from inside the plaster: fire, a crowd far off, each stroke that shuts the light
bed(crackle(7.0), 11.6, 18.3, 0.4, -0.3, 0.34)
bed(crowd(7.0), 11.8, 17.9, 0.8, 0.3, 0.2)
for i, t in enumerate((12.15, 12.95, 13.75, 14.55, 15.35, 16.05, 16.65, 17.15, 17.7)):
    add(sfx, scrape(0.5), t - 0.5, pan=(-1) ** i * 0.35, gain=0.6)
    add(sfx, drum(150, 70, 0.22), t - 0.05, pan=(-1) ** i * 0.25, gain=0.35)
# the torch passes: only fire and feet
bed(crackle(4.4), 18.2, 22.6, 0.6, 0.0, 0.9)
for i, t in enumerate(np.arange(18.5, 22.3, 0.27)):
    if not 20.0 < t < 21.0:
        add(sfx, footstep(), t, pan=-0.7 + 1.4 * (t - 18.5) / 3.8, gain=0.65)
        add(sfx, clink(), t + 0.09, pan=-0.6 + 1.3 * (t - 18.5) / 3.8, gain=0.12)
# the lamps go out: a breath each
a0, a1 = AT["lost"]["at"] + 0.96, AT["lost"]["at"] + 3.26
for i in range(14):
    n = int(0.3 * SR)
    add(sfx, filt(noise(n), "band", (400, 1800)) * env_ar(n, 0.05, 0.24) * 0.3, a0 + (a1 - a0) * i / 14, pan=np.sin(i / 14 * 6.28) * 0.6, gain=0.5)
bed(crackle(4.0), 22.2, 25.6, 0.8, 0.0, 0.25)
# the river
water = filt(pink(int(7 * SR)), "band", (300, 1500)) * (0.05 + 0.03 * np.sin(2 * np.pi * 0.35 * np.arange(int(7 * SR)) / SR))
bed(water, 26.2, 32.2, 0.8, -0.1, 0.9)
for i, t in enumerate(np.arange(26.7, 32.0, 2 * np.pi / 2.2)):
    add(sfx, splash(), t, pan=-0.45, gain=0.3)
    add(sfx, creak(), t + 0.5, pan=0.35, gain=0.22)
# Yaowarat hurries past, then rain on tin
bed(crowd(4.8), 31.9, 36.4, 0.7, 0.2, 0.45)
for i, t in enumerate(np.arange(32.1, 36.2, 0.21)):
    add(sfx, footstep(), t, pan=rng.uniform(-0.7, 0.7), gain=0.4)
for t, p in ((32.6, -0.6), (34.1, 0.6), (35.2, -0.3)):
    add(sfx, bicycle_bell(), t, pan=p, gain=0.35)
rain = filt(noise(int(3 * SR)), "band", (1500, 7000)) * 0.05
drops = np.zeros(int(3 * SR))
for _ in range(210):
    k = rng.integers(0, len(drops) - 900)
    drops[k:k + 900] += np.sin(2 * np.pi * rng.uniform(900, 2600) * np.arange(900) / SR) * np.exp(-np.arange(900) / 130) * rng.uniform(0.02, 0.09)
bed(rain + drops, 36.0, 38.8, 0.6, 0.0, 1.1)
# the hoist: rope under load, strand by strand, then the shell


def snap(d=0.5, f=1900.0):
    n = int(d * SR)
    x = np.arange(n) / SR
    return filt(noise(n), "band", (f * 0.5, f * 2.4)) * np.exp(-x * 34) * 1.2 + np.sin(2 * np.pi * 150 * x) * np.exp(-x * 20) * 0.5


def crumble(d=1.4, k=60):
    n = int(d * SR)
    out = np.zeros(n)
    for _ in range(k):
        a = int((rng.random() ** 1.6) * (n - 2600))
        m = int(rng.integers(600, 2500))
        out[a:a + m] += filt(noise(m), "band", (500, 4200)) * np.exp(-np.arange(m) / (m * 0.2)) * rng.uniform(0.1, 0.4)
    return out


for t, g in ((38.7, 0.5), (40.0, 0.6), (41.0, 0.7), (41.9, 0.8), (42.75, 0.8), (43.15, 0.9)):
    add(sfx, creak(0.7), t, pan=0.3, gain=g)
t_crack = AT["moved"]["at"] + 31.6 - AT["moved"]["src"][0]
add(sfx, snap(0.25, 2800), 38.85, pan=-0.1, gain=0.32)  # the first hairline opens
add(sfx, snap(0.3, 2600), t_crack, pan=-0.1, gain=0.45)
add(sfx, crumble(0.9, 20), t_crack + 0.1, gain=0.4)
add(sfx, snap(0.4, 1700), SNAP - 0.85, pan=0.3, gain=0.6)
add(sfx, snap(0.4, 1800), SNAP - 0.38, pan=0.3, gain=0.7)
add(sfx, snap(0.7, 1300), SNAP, pan=0.3, gain=0.8)
add(sfx, crumble(1.0, 30), SNAP + 0.1, gain=0.6)
add(sfx, snap(0.8, 900), BREAK, gain=0.7)
add(sfx, crumble(2.4, 130), BREAK + 0.02, gain=0.9)
add(sfx, drum(70, 34, 1.6), BREAK, gain=0.8)
for i in range(16):
    add(sfx, clink(), BREAK + 1.0 + rng.random() * 1.8, pan=rng.uniform(-0.7, 0.7), gain=0.16)
add(sfx, clink(), BREAK + 2.5, pan=0.15, gain=0.55)
for i, m in enumerate((86, 90, 93, 98)):
    add(sfx, bell(mtof(m), 3), BREAK + 0.25 + i * 0.14, pan=-0.3 + 0.2 * i, gain=0.3)
# today: a quiet room, then the hall above it, then the street
bed(crowd(8.5), 52.6, DUR, 1.4, 0.0, 0.3)
add(sfx, bell(784, 3), 51.0, gain=0.25)
add(sfx, bell(523, 4), AT["today"]["at"] + 2.9, pan=-0.2, gain=0.4)
add(sfx, ching(), 56.9, gain=0.4)
fade = np.ones(N)
k = int(1.2 * SR)
fade[-k:] = np.linspace(1, 0, k) ** 1.5
for b in (music, amb, sfx):
    b *= fade[:, None] if b.shape[0] == N else fade[None, :]

# ------------------------------------------------------------------ voice
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "public/vo/traimit_alisa_1.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
take = filt(np.frombuffer(raw.stdout, dtype=np.float32).astype(float), "high", 85)
voice = stereo()
for l in EV["lines"]:
    a, b = l["src"]
    i0, i1 = max(0, int((a - 0.05) * SR)), int((b + 0.18) * SR)
    x = take[i0:i1].copy()
    f = int(0.03 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f * 3:] *= np.linspace(1, 0, f * 3)
    # a breath louder in the middle register, so the words stay clear over the score
    x = x + 0.25 * filt(x, "band", (1800, 4200))
    # level speech: ride the slow envelope half-way to even
    e = np.sqrt(np.maximum(filt(x * x, "low", 6), 1e-9))
    x *= (np.median(e[e > e.max() * 0.15]) / np.maximum(e, e.max() * 0.15)) ** 0.4
    add(voice, x, l["at"] - (a - i0 / SR), gain=np.sqrt(2))
voice = voice + reverb(voice, 1.2, 0.4, seed=11) * 0.05



def to_target(x):
    """-16 LUFS under the true-peak ceiling: a look-ahead gain that dips a few ms round each peak,
    so the shell's break keeps its shape (the master's knee let it over between samples)."""
    ceil = 10 ** ((TRUE_PEAK - 0.4) / 20)
    w = int(0.004 * SR)
    for _ in range(4):
        x = x * 10 ** ((TARGET_LUFS - lufs(x)) / 20)
        up = np.abs(resample_poly(x, 4, 1, axis=0)).max(axis=1)[: 4 * len(x)].reshape(-1, 4).max(axis=1)
        need = minimum_filter1d(np.minimum(1, ceil / np.maximum(up, 1e-9)), 2 * w + 1)
        x = x * uniform_filter1d(need, w)[:, None]
    return x


def write(name, x):
    synth.wavfile.write(f"public/{name}", SR, np.round(np.clip(x, -1, 1) * 32767).astype(np.int16))
    print(f"  {name}: {lufs(x):.1f} LUFS, true peak {true_peak(x):.1f} dBTP")


if __name__ == "__main__":
    bed_mix = to_target(master("public/soundtrack_traimit_novoice.wav", music, amb, sfx))
    write("soundtrack_traimit_novoice.wav", bed_mix)
    # with the voice: the same mix at one steady level under it, never ducked
    OVER = 5.0
    v = voice * 10 ** ((TARGET_LUFS - lufs(voice)) / 20)
    under = bed_mix * 10 ** (-OVER / 20)
    write("soundtrack_traimit.wav", to_target(under + v))
    for l in EV["lines"]:
        a, b = int(l["at"] * SR), int((l["at"] + l["src"][1] - l["src"][0]) * SR)
        print(f"  {l['id']:6s} voice over score: {lufs(v[a:b]) - lufs(under[a:b]):+.1f} LU")
