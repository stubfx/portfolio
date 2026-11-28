"""The 2bis film's soundtrack, synthesized from the film's cues (render.py cues film cues.json). No samples, no recordings:
every sound is made here, from sine waves and noise. 48 kHz stereo WAV.

    uv run -q --with numpy --with scipy python -I sound.py cues.json out.wav

The palette of sounds follows the direction file: the clock (ticks, a bell with a bell's inharmonic partials), the bis
(two bright notes, an encore), the city (switches, a tram, its bell, water, pages) and, under the hour, a low drone and
a quiet tick on every half second: the film moves on the tick, so does its sound.
"""
import json
import sys
import wave

import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
rng = np.random.default_rng(2)


def env(n, a=0.002, d=0.1):
    """Attack in seconds, then an exponential decay with time constant d."""
    t = np.arange(n) / SR
    e = np.exp(-np.maximum(0, t - a) / d)
    e[t < a] = t[t < a] / a
    return e


def band(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)


def low(x, f, order=2):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)


def high(x, f, order=2):
    return sosfilt(butter(order, f, btype='high', fs=SR, output='sos'), x)


def sine(f, n, phase=0.0):
    return np.sin(2 * np.pi * f * np.arange(n) / SR + phase)


def noise(n):
    return rng.standard_normal(n)


def tick(g=1.0, pitch=1.0):
    n = int(0.08 * SR)
    click = band(noise(n), 2500 * pitch, 7000 * pitch) * env(n, 0.0005, 0.004)
    body = sine(1750 * pitch, n) * env(n, 0.0008, 0.018) * 0.6 + sine(3600 * pitch, n) * env(n, 0.0005, 0.008) * 0.3
    return g * (click * 0.8 + body)


def bell(g=1.0, f0=146.8):
    n = int(5.5 * SR)
    partials = [(0.5, 1.0, 3.2), (1.0, 0.9, 2.4), (1.19, 0.55, 1.8), (1.5, 0.45, 1.4), (2.0, 0.6, 1.2), (2.51, 0.3, 0.8),
                (2.66, 0.25, 0.7), (3.01, 0.25, 0.6), (4.07, 0.15, 0.4), (5.2, 0.08, 0.25)]
    x = np.zeros(n)
    for r, a, d in partials:
        x += a * sine(f0 * r, n, rng.uniform(0, 6.28)) * env(n, 0.003, d)
    strike = band(noise(int(0.05 * SR)), 800, 5000) * env(int(0.05 * SR), 0.0005, 0.01)
    x[:len(strike)] += strike * 0.6
    return g * 0.55 * x


def rewind(g=1.0):
    """The clock winding back: a ratchet that speeds up, then slows, under a falling whoosh."""
    n = int(1.0 * SR)
    x = np.zeros(n)
    t, k = 0.0, 0
    while t < 0.9:
        rate = 10 + 40 * np.sin(np.pi * t / 0.9)          # clicks a second
        c = tick(0.5, 0.7)
        i = int(t * SR)
        x[i:i + len(c)] += c[:max(0, n - i)]
        t += 1 / rate
        k += 1
    w = noise(n)
    sweep = np.concatenate([band(w[i:i + 4800], max(200, 3000 - i / n * 2600), max(400, 3000 - i / n * 2600) * 1.6) for i in range(0, n, 4800)])[:n]
    x += sweep * np.sin(np.pi * np.arange(n) / n) * 0.25
    return g * x


def note(f, dur, d, g=1.0, harm=0.3):
    n = int(dur * SR)
    return g * (sine(f, n) + harm * sine(2 * f, n) + 0.12 * sine(3 * f, n)) * env(n, 0.003, d)


def bis(g=1.0):
    """Two bright notes, the second higher: encore."""
    a = note(1174.7, 1.2, 0.35, 0.5)                       # D6
    b = note(1568.0, 1.4, 0.45, 0.6)                       # G6
    x = np.zeros(int(1.6 * SR))
    x[:len(a)] += a
    o = int(0.13 * SR)
    x[o:o + len(b)] += b
    return g * x * 0.45


def switch(g=1.0):
    n = int(0.05 * SR)
    return g * (band(noise(n), 900, 3000) * env(n, 0.0005, 0.006) + sine(900, n) * env(n, 0.0005, 0.01) * 0.5)


def whoosh(g=1.0, dur=0.5):
    n = int(dur * SR)
    w = noise(n)
    segs = []
    for i in range(0, n, 2400):
        f = 500 + 2500 * (i / n)
        segs.append(band(w[i:i + 2400], f, f * 1.8))
    x = np.concatenate(segs)[:n]
    return g * x * np.sin(np.pi * np.arange(n) / n) ** 2 * 0.35


def slide(g=1.0):
    n = int(0.45 * SR)
    x = low(noise(n), 280) * np.sin(np.pi * np.arange(n) / n) * 1.2
    x += sine(55, n) * np.sin(np.pi * np.arange(n) / n) * 0.3
    return g * x


def chime(g=1.0):
    return g * (note(1318.5, 2.2, 0.8, 0.5, 0.2) + note(1975.5, 2.2, 0.5, 0.25, 0.1)) * 0.5


def splash(g=1.0):
    n = int(0.6 * SR)
    x = high(noise(n), 1500) * env(n, 0.01, 0.12)
    x += band(noise(n), 300, 1200) * env(n, 0.005, 0.06) * 0.6
    return g * x * 0.5


def page(g=1.0):
    n = int(0.16 * SR)
    flutter = 1 + 0.5 * np.sin(2 * np.pi * 38 * np.arange(n) / SR)
    return g * band(noise(n), 1800, 7000) * np.sin(np.pi * np.arange(n) / n) * flutter * 0.4


def tram(g=1.0):
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    f = 50 + 50 * np.minimum(1, t / 1.1)
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = low(saw, 400) * np.sin(np.pi * np.minimum(1, t / 1.4)) * 0.5
    x += low(noise(n), 200) * np.sin(np.pi * t / 1.4) * 0.4
    return g * x


def ding(g=1.0):
    return g * (note(1568, 1.2, 0.5, 0.6, 0.1) + note(2349, 1.2, 0.3, 0.3, 0.0) + note(3920, 1.2, 0.1, 0.1, 0.0)) * 0.6


def doors(g=1.0):
    n = int(0.4 * SR)
    return g * high(noise(n), 3000) * env(n, 0.02, 0.12) * 0.4


def end(g=1.0):
    n = int(5.0 * SR)
    x = np.zeros(n)
    for f, a in [(98, 1.0), (146.8, 0.7), (196, 0.6), (246.9, 0.4), (293.7, 0.3)]:
        x += a * (sine(f, n) + 0.2 * sine(2 * f, n)) * env(n, 0.03, 1.6)
    return g * x * 0.35


KINDS = {'tick': tick, 'bell': bell, 'rewind': rewind, 'bis': bis, 'switch': switch, 'wipe': whoosh, 'slide': slide,
         'chime': chime, 'splash': splash, 'page': page, 'tram': tram, 'ding': ding, 'doors': doors, 'end': end}
PAN = {'wipe': 0.35, 'tram': -0.4, 'ding': -0.3, 'splash': 0.2, 'page': 0.15, 'chime': -0.15}


def pad(n, t0, t1):
    """Under the hour: a low drone that breathes, and a quiet tick on every half second."""
    x = np.zeros((n, 2))
    i0, i1 = int(t0 * SR), int(t1 * SR)
    m = i1 - i0
    t = np.arange(m) / SR
    fade = np.minimum(1, t / 1.2) * np.minimum(1, (m / SR - t) / 0.6)
    for f, a, ph in [(98, 0.5, 0.0), (146.8, 0.35, 1.1), (196, 0.22, 2.3), (293.7, 0.08, 0.4)]:
        breathe = 0.75 + 0.25 * np.sin(2 * np.pi * 0.25 * t + ph)
        x[i0:i1, 0] += a * sine(f * 0.999, m) * breathe * fade
        x[i0:i1, 1] += a * sine(f * 1.001, m, ph) * breathe * fade
    air = low(noise(m), 500) * 0.05 * fade
    x[i0:i1, 0] += air
    x[i0:i1, 1] += np.roll(air, 300)
    x *= 0.34
    k = 8.0
    while k < 24.5:
        c = tick(0.18, 0.85)
        j = int(k * SR)
        x[j:j + len(c), 0] += c
        x[j:j + len(c), 1] += c
        k += 0.5
    return x


def main(src, out):
    data = json.loads(open(src).read())
    n = int((data['dur'] + 0.5) * SR)
    mix = np.zeros((n, 2))
    for cue in data['cues']:
        if cue[0] == 'pad':
            mix += pad(n, cue[1], cue[2])
            continue
        t, kind, g = cue
        s = KINDS[kind](g)
        i = int(t * SR)
        s = s[:max(0, n - i)]
        p = PAN.get(kind, 0.0)
        mix[i:i + len(s), 0] += s * np.sqrt((1 - p) / 2) * 1.414
        mix[i:i + len(s), 1] += s * np.sqrt((1 + p) / 2) * 1.414
    mix = mix[:int(data['dur'] * SR)]
    fade = int(1.5 * SR)
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)                # a soft ceiling
    mix *= 0.89 / np.max(np.abs(mix))                      # peak at -1 dBFS
    pcm = (mix * 32767).astype('<i2')
    with wave.open(out, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(out, f'{len(mix) / SR:.2f}s')


if __name__ == '__main__':
    main(*sys.argv[1:3])
