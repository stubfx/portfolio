"""The sound of Une lettre, written as code: the nib on the paper, a felt piano, a string pad, the seal.

The scratch follows the film: its loudness is the nib's speed, frame by frame, from the film page's filmData() (render.py
data), quieter when the camera is far. The music is a sparse D major line on a synthesised felt piano over a pad that
darkens at dusk and opens at dawn. Everything is numpy: additive tones, FFT-filtered noise, a synthetic room.

    uv run -q --with playwright==1.64.1 python -I render.py data film/index.html 'filmData()' film-data.json
    uv run -q --with numpy python -I film/score.py film-data.json score.wav
"""
import json
import sys
import wave

import numpy as np

SR = 48000
rng = np.random.default_rng(1891)


def band(x, lo, hi, soft=0.15):
    """Band-pass by FFT, with soft edges (fraction of the band)."""
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X = np.fft.rfft(x)
    m = np.clip((f - lo * (1 - soft)) / (lo * soft * 2 + 1e-9), 0, 1) * np.clip((hi * (1 + soft) - f) / (hi * soft * 2 + 1e-9), 0, 1)
    return np.fft.irfft(X * m, len(x))


def follow(env, attack=0.006, release=0.03):
    """One-pole envelope follower, attack and release in seconds."""
    a, r = np.exp(-1 / (attack * SR)), np.exp(-1 / (release * SR))
    out = np.empty_like(env)
    y = 0.0
    for i, v in enumerate(env):
        c = a if v > y else r
        y = c * y + (1 - c) * v
        out[i] = y
    return out


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def piano(n, vel, dur=4.0):
    """A felt piano: inharmonic partials, each decaying faster than the last, a soft hammer."""
    f0 = midi(n)
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for k in range(1, 10):
        fk = f0 * k * np.sqrt(1 + 0.00035 * k * k)
        if fk > 12000:
            break
        amp = (1 / k ** 1.35) * (0.6 if k == 2 else 1)
        dec = 0.55 + 0.42 * k + f0 / 900
        out += amp * np.exp(-t * dec) * (np.sin(2 * np.pi * fk * t) + 0.4 * np.sin(2 * np.pi * fk * 1.0012 * t + 1.1))
    out *= np.minimum(1, t / 0.006)
    hammer = band(rng.standard_normal(int(0.02 * SR)), 300, 2500) * np.exp(-np.arange(int(0.02 * SR)) / SR * 220)
    out[:len(hammer)] += hammer * 0.25
    return out * vel * 0.16


def pad_note(n, dur, att=1.6, rel=2.2):
    """A string pad voice: detuned band-limited saws, warm roll-off, slow vibrato."""
    f0 = midi(n)
    t = np.arange(int((dur + rel) * SR)) / SR
    vib = 1 + 0.0025 * np.sin(2 * np.pi * 4.6 * t + n)
    out = np.zeros_like(t)
    for det in (-0.004, 0.0, 0.0042):
        ph = 2 * np.pi * f0 * (1 + det) * np.cumsum(vib) / SR
        for k in range(1, 14):
            if f0 * k > 9000:
                break
            out += np.sin(k * ph) / (k ** 1.9)
    env = np.minimum(1, t / att) * np.where(t < dur, 1, np.exp(-(t - dur) / (rel / 3)))
    return out * env * 0.026


def place(buf, sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= buf.shape[1]:
        return
    sig = sig[:buf.shape[1] - i] * gain
    buf[0, i:i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    buf[1, i:i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))


def room(x, rt=1.6, wet=0.3):
    """A synthetic hall: decaying stereo noise as the impulse response, convolved by FFT."""
    n = int(rt * SR)
    t = np.arange(n) / SR
    out = np.empty_like(x)
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-t * 6.9 / rt)
        ir = band(ir, 120, 7000)
        ir[:int(0.012 * SR)] = 0
        ir /= np.sqrt(np.sum(ir ** 2))
        L = len(x[ch]) + n
        size = 1 << (L - 1).bit_length()
        wetc = np.fft.irfft(np.fft.rfft(x[ch], size) * np.fft.rfft(ir, size), size)[:len(x[ch])]
        out[ch] = x[ch] * (1 - wet) + wetc * wet * 1.4
    return out


def main(data_path, out_path):
    d = json.load(open(data_path))
    cue = d['cues']
    dur = 60.0
    N = int(dur * SR)
    tt = np.arange(N) / SR
    # --- the nib: speed -> loudness, closeness -> distance ------------------------------------------------------------
    rate = d['rate']
    sp = np.interp(tt, np.arange(len(d['speed'])) / rate, d['speed'])
    zm = np.interp(tt, np.arange(len(d['zoom'])) / rate, d['zoom'])
    near = np.clip((np.log(zm) - np.log(18)) / (np.log(118) - np.log(18)), 0, 1)
    wd = np.interp(tt, np.arange(len(d['width'])) / rate, d['width'])
    # a nib is loud on a thick stroke (the whole edge drags) and almost silent on a hairline
    env = follow(np.clip(sp / 24, 0, 1.2) ** 0.8 * (0.12 + 0.88 * wd ** 1.6), 0.004, 0.025)
    noise = rng.standard_normal(N)
    paper = band(noise, 1400, 6500) * 0.8 + band(noise, 6500, 11000) * 0.18 * near
    # the grain of the paper: little catches, more of them the faster the nib goes
    clicks = (rng.random(N) < (env * 0.004)) * rng.standard_normal(N)
    clicks = band(clicks, 2000, 9000) * 3.0
    body = band(rng.standard_normal(N), 180, 700) * 0.35
    scratch = (paper + clicks + body) * env * (0.08 + 0.92 * near ** 1.3) * 0.13
    mix = np.zeros((2, N))
    mix[0] += scratch * np.sqrt(0.5 * 0.85)
    mix[1] += scratch * np.sqrt(0.5 * 1.15)
    # touch and lift: two small ticks
    for t0, g in ((cue['touch'], 0.5), (cue['lift'], 0.25)):
        tick = band(rng.standard_normal(int(0.03 * SR)), 900, 5000) * np.exp(-np.arange(int(0.03 * SR)) / SR * 160)
        place(mix, tick, t0, 0.1, g)
    # --- music --------------------------------------------------------------------------------------------------------
    mus = np.zeros((2, N))
    # the letter: a line on the piano, as slow as handwriting
    melody = [(3.3, 69, .5), (4.5, 66, .42), (5.7, 62, .45), (7.6, 64, .38), (8.7, 66, .42), (9.9, 69, .48),
              (12.0, 71, .45), (13.1, 69, .4), (14.3, 66, .4), (16.4, 64, .36), (17.3, 62, .5), (17.3, 57, .3)]
    for t0, n, v in melody:
        place(mus, piano(n, v, 5), t0, -0.15 + 0.3 * ((n - 60) / 15))
    # the paraph: a harp-like run up
    for k, n in enumerate((62, 66, 69, 74, 78)):
        place(mus, piano(n, 0.28, 3), 17.75 + k * 0.11, -0.4 + k * 0.2)
    # the pad: day, dusk, night, the house, the reply, back, dawn, the world
    chords = [(2.8, 14.5, (50, 57), .55), (18.6, 4.6, (50, 57, 62, 66), 1), (23.0, 3.8, (47, 54, 62, 66), 1), (26.6, 3.8, (43, 50, 59, 66), 1),
              (30.2, 3.0, (45, 52, 62, 64), 1), (33.0, 3.6, (47, 54, 59, 62), .8), (36.4, 3.8, (43, 50, 59, 62), .8), (40.0, 2.6, (43, 50, 59, 66), 1),
              (42.6, 2.0, (45, 52, 61, 64), 1), (44.6, 3.6, (50, 57, 64, 66), 1.1), (48.0, 3.9, (50, 57, 62, 66, 69), 1.25), (54.6, 5.2, (50, 57, 62), .7)]
    for k, (t0, d0, notes, g) in enumerate(chords):
        for j, n in enumerate(notes):
            place(mus, pad_note(n, d0, att=1.4 if k else 2.5), t0, (-0.5 + j / max(1, len(notes) - 1)) * 0.7, g)
    # stars: a few high notes, once it is night
    for k, (t0, n) in enumerate(((24.6, 81), (26.1, 78), (27.9, 83), (29.4, 86), (31.2, 81))):
        place(mus, piano(n, 0.16, 3), t0, 0.5 - 0.25 * k)
    # the house, then the reply: the letter's line, answered lower
    place(mus, piano(74, 0.35, 4), 33.1, 0.2)
    for t0, n, v in ((34.7, 62, .42), (35.6, 64, .38), (36.5, 66, .42), (37.9, 69, .44), (38.8, 66, .38), (39.8, 62, .46), (39.8, 50, .3)):
        place(mus, piano(n, v, 5), t0, -0.2)
    # dawn
    for k, n in enumerate((62, 66, 69, 73)):
        place(mus, piano(n, 0.22, 4), 44.7 + k * 0.16, 0.3 - k * 0.15)
    # the end: an open chord, spread
    for k, (n, v) in enumerate(((50, .4), (57, .38), (66, .36), (69, .34), (74, .3))):
        place(mus, piano(n, v, 6), 54.95 + k * 0.07, -0.3 + k * 0.15)
    # the music steps back for the seal, and everything fades at the end
    duck = 1 - 0.75 * np.clip((tt - 51.7) / 0.4, 0, 1) * np.clip((53.3 - tt) / 0.6, 0, 1)
    mus *= duck
    mix += mus
    # the seal: a weight, a soft click of wax
    i0 = cue['seal']
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    thock = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-t * 28)) / SR) * np.exp(-t * 9) * 0.55
    thock += band(rng.standard_normal(n), 120, 900) * np.exp(-t * 30) * 0.25
    thock += band(rng.standard_normal(n), 2000, 7000) * np.exp(-t * 120) * 0.12
    place(mix, thock, i0, 0.0)
    mix = room(mix, rt=1.8, wet=0.26)
    fade = np.clip((dur - 0.25 - tt) / 2.2, 0, 1) * np.clip(tt / 0.05, 0, 1)
    mix *= fade
    mix /= np.max(np.abs(mix)) / 0.79
    pcm = (np.clip(mix.T, -1, 1) * 32767).astype('<i2')
    with wave.open(out_path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == '__main__':
    main(*sys.argv[1:3])
