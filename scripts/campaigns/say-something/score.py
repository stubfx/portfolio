"""The trailer's sound, synthesised from code: no samples, no instruments, only numpy.

    uv run -q --with numpy python -I scripts/campaigns/say-something/score.py cues.json score.wav

cues.json comes from the trailer page (render.py cues trailer.html): every word landing, every hop, the hook, the
springs, the logo. So the sound shares the picture's timeline exactly. The music sits on the same 120 BPM grid
(a beat is 0.5 s) and in F major. The words that land are part of the music: lowercase lands as a wooden note from
the chord of the moment, CAPS lands as a thump on its root. The arrangement, by time:

    0–8 s    an empty stream: a low room tone, the cursor's blink ticking. The first hi lands like a bell.
    8–16     a pluck arpeggio and a soft kick: somebody said hi.
    16–28    drums: everybody else did.
    28–36    the night rises: the filter opens, a riser, a snare roll.
    36–44    one climbs, everyone else talks: four on the floor, the bass in octaves.
    44–46    the last jump: everything stops but the wind.
    46–50    the summit and the whole tower: a big chord, a crash.
    50–56    the logo lands. The progression comes home to F.
    56–62    the cursor types hi back. A chime, and the room tone again.
"""
import json
import sys
import wave

import numpy as np

SR = 48000
DUR = 62.0
N = int(SR * DUR)
BEAT = 0.5
rng = np.random.default_rng(7)

L = np.zeros(N); R = np.zeros(N)          # dry bus
VL = np.zeros(N); VR = np.zeros(N)        # reverb send
PAD_DUCK = np.ones(N)                     # the pads breathe under the kick


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def t_(n):
    return np.arange(n) / SR


def place(sig, t, pan=0.0, gain=1.0, verb=0.15):
    i = int(round(t * SR))
    if i >= N or i + len(sig) <= 0:
        return
    s = sig
    if i < 0:
        s = s[-i:]; i = 0
    n = min(len(s), N - i)
    pan = float(np.clip(pan, -1, 1))
    gl, gr = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    L[i:i + n] += s[:n] * gain * gl
    R[i:i + n] += s[:n] * gain * gr
    VL[i:i + n] += s[:n] * gain * gl * verb
    VR[i:i + n] += s[:n] * gain * gr * verb


def env(n, attack=0.004, decay=0.3, hold=0.0):
    x = t_(n)
    a = np.clip(x / max(attack, 1e-4), 0, 1)
    d = np.where(x < attack + hold, 1.0, np.exp(-(x - attack - hold) / decay))
    return a * d


def fade(sig, ms=8):
    k = min(len(sig), int(SR * ms / 1000))
    sig[-k:] *= np.linspace(1, 0, k)
    return sig


def additive(freq, dur, partials, attack=0.005, decay=0.4, hold=0.0, detune=0.0, vib=0.0):
    """Sum of sine partials [(ratio, amp)], with an envelope. Band-limited by construction."""
    n = int(dur * SR)
    x = t_(n)
    out = np.zeros(n)
    f = freq * (1 + vib * np.sin(2 * np.pi * 5.5 * x))
    ph = 2 * np.pi * np.cumsum(f) / SR
    for k, (ratio, amp) in enumerate(partials):
        if freq * ratio > SR * 0.45:
            continue
        out += amp * np.sin(ph * ratio + k * 0.7 + detune * k)
    return fade(out * env(n, attack, decay, hold))


def noise(dur):
    return rng.standard_normal(int(dur * SR))


def bandpass(sig, lo, hi):
    """Zero-phase band-pass by FFT: fine for short sounds."""
    n = len(sig)
    spec = np.fft.rfft(sig)
    f = np.fft.rfftfreq(n, 1 / SR)
    mask = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(spec * mask, n)


def sweep(f0, f1, dur, curve=2.0):
    n = int(dur * SR)
    u = np.linspace(0, 1, n)
    f = f0 + (f1 - f0) * u ** curve
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


# --- instruments ----------------------------------------------------------------------------------------------
def pluck(m, dur=0.32, bright=1.0):
    p = [(1, 1.0), (2, 0.45 * bright), (3, 0.22 * bright), (4, 0.12 * bright), (5, 0.06 * bright), (6, 0.04 * bright)]
    return additive(hz(m), dur, p, attack=0.002, decay=0.12 + 0.06 * bright)


def marimba(m, dur=0.5):
    return additive(hz(m), dur, [(1, 1.0), (3.93, 0.32), (9.4, 0.08)], attack=0.001, decay=0.16)


def bell(m, dur=1.6):
    return additive(hz(m), dur, [(1, 1.0), (2.0, 0.35), (2.76, 0.4), (5.4, 0.18), (8.9, 0.06)], attack=0.002, decay=0.55)


def pad(chord, dur, bright=0.5, gain=1.0):
    n = int(dur * SR)
    out = np.zeros(n)
    K = int(6 + 18 * bright)
    for m in chord:
        for d in (-0.07, 0.0, 0.07):                      # three detuned saws, additive
            f = hz(m) * 2 ** (d / 12)
            parts = [(k, (1 / k) * np.exp(-k / (2 + 10 * bright))) for k in range(1, K + 1)]
            out += additive(f, dur, parts, attack=0.35, decay=9.0, hold=dur, detune=d * 30)
    x = t_(n)
    rel = np.clip((dur - x) / 0.4, 0, 1)
    return out * rel * gain / (len(chord) * 3)


def bass(m, dur, gain=1.0):
    return additive(hz(m), dur, [(1, 1.0), (2, 0.3), (3, 0.08)], attack=0.006, decay=dur * 0.9 + 0.05) * gain


def kick(gain=1.0):
    n = int(0.42 * SR)
    x = t_(n)
    f = 45 + 105 * np.exp(-x / 0.035)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.16)
    click = bandpass(noise(0.42), 1500, 6000) * np.exp(-x / 0.004) * 0.25
    return fade((s + click) * gain)


def snare(gain=1.0):
    n = int(0.3 * SR); x = t_(n)
    body = np.sin(2 * np.pi * 185 * x) * np.exp(-x / 0.05) * 0.5
    sn = bandpass(noise(0.3), 1200, 9000) * np.exp(-x / 0.09)
    return fade((body + sn) * gain)


def clap(gain=1.0):
    n = int(0.35 * SR); x = t_(n)
    e = sum(np.where(x >= o, np.exp(-(x - o) / 0.012), 0) for o in (0, 0.011, 0.022)) + 0.6 * np.where(x >= 0.03, np.exp(-(x - 0.03) / 0.12), 0)
    return fade(bandpass(noise(0.35), 900, 7000) * e * gain)


def hat(open_=False, gain=1.0):
    d = 0.32 if open_ else 0.06
    n = int(d * SR); x = t_(n)
    return fade(bandpass(noise(d), 7000, 16000) * np.exp(-x / (0.11 if open_ else 0.018)) * gain)


def crash(gain=1.0, dur=2.6):
    n = int(dur * SR); x = t_(n)
    return fade(bandpass(noise(dur), 3500, 15000) * np.exp(-x / 0.9) * gain)


def whoosh(dur, f0, f1, gain=1.0):
    n = int(dur * SR); x = t_(n)
    s = noise(dur)
    # a moving band: split into chunks, each filtered around the current centre
    out = np.zeros(n)
    k = 24
    for c in range(k):
        a, b = c * n // k, (c + 1) * n // k
        fc = f0 * (f1 / f0) ** (c / (k - 1))
        out[a:b] = bandpass(s[a:b] if b - a > 64 else np.zeros(b - a), fc * 0.6, fc * 1.6)[:b - a]
    shape = np.sin(np.pi * np.clip(x / dur, 0, 1)) ** 1.5
    return out * shape * gain


# --- the harmony: which chord is under each moment ---------------------------------------------------------------
F, C, Dm, Bb, Gm = [53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53], [43, 50, 55]
ROOT = {id(F): 41, id(C): 36, id(Dm): 38, id(Bb): 34, id(Gm): 31}
PROG = [F, C, Dm, Bb]


def chord_at(t):
    if t < 8:
        return F
    if t < 28:
        return PROG[int((t - 8) // 2) % 4]
    if t < 36:
        return [Dm, Bb, F, C][int((t - 28) // 2) % 4]
    if t < 44:
        return PROG[int((t - 36) // 2) % 4]
    if t < 46:
        return C
    if t < 50:
        return [Bb, Bb, C, C, F, F, F, F][int((t - 46) // 0.5) % 8]
    if t < 56:
        return [F, Bb, C, F, F, F][int((t - 50) // 1) % 6]
    return F


# --- the music --------------------------------------------------------------------------------------------------
def music():
    # room tone: an empty stream, low and dark, at the start and the end
    for t0, t1 in ((0, 8.5), (55.5, 62)):
        d = t1 - t0
        s = bandpass(noise(d), 60, 420) * 0.13
        x = t_(len(s)); s *= np.clip(x / 0.8, 0, 1) * np.clip((d - x) / 1.2, 0, 1)
        place(s, t0, 0, 1.0, 0.05)
    # section A, B, C, D: arpeggio in sixteenths (eighths in A), pads, bass
    PAT = [0, 1, 2, 3, 2, 1, 2, 3]
    for bar in range(4, 22):                               # bars from 8 s to 44 s
        t0 = bar * 2.0
        ch = chord_at(t0 + 0.01)
        tones = sorted(ch) + [sorted(ch)[0] + 12]
        tones = [m + 12 for m in tones] if t0 < 36 else [m + 24 for m in tones]
        step = 0.25 if t0 < 16 else 0.125
        bright = 0.35 if t0 < 28 else 0.35 + 0.65 * min(1, (t0 - 28) / 8) if t0 < 36 else 1.0
        for k in range(int(2.0 / step)):
            m = tones[PAT[k % 8]]
            g = 0.16 if t0 < 16 else 0.12
            if 28 <= t0 < 36:
                g *= 0.8 + 0.4 * (t0 - 28) / 8
            place(pluck(m, bright=bright), t0 + k * step, (-0.35 if k % 2 else 0.35), g, 0.3)
        if t0 >= 16:
            place(pad([m + 12 for m in ch], 2.05, bright=0.25 + 0.5 * (t0 >= 28) + 0.25 * (t0 >= 36), gain=0.5 if t0 < 36 else 0.62), t0, 0, 1.0, 0.35)
        r = ROOT[id(ch)]
        if t0 >= 36:                                       # octave bass in eighths
            for k in range(4 * 2):
                place(bass(r + (12 if k % 2 else 0), 0.24, 0.42), t0 + k * 0.25, 0, 1.0, 0.03)
        elif t0 >= 16:
            for k, (o, d) in enumerate(((0, 0.7), (0.75, 0.2), (1.0, 0.9))):
                place(bass(r, d, 0.5), t0 + o, 0, 1.0, 0.03)
        else:
            place(bass(r, 1.9, 0.38), t0, 0, 1.0, 0.04)
    # drums
    for b in range(16, 88):                               # beats from 8 s to 44 s
        t = b * BEAT
        beat_in_bar = b % 4
        if t < 16:
            if beat_in_bar == 0:
                place(kick(0.55), t, 0, 1, 0.02); duck(t)
            place(hat(gain=0.05), t + 0.25, 0.3, 1, 0.05)
        elif t < 36:
            if beat_in_bar in (0, 2) or (beat_in_bar == 3 and b % 8 == 7):
                place(kick(0.7), t + (0.25 if beat_in_bar == 3 else 0), 0, 1, 0.02); duck(t)
            if beat_in_bar in (1, 3):
                place(clap(0.32), t, 0, 1, 0.12)
            sub = 4 if t >= 32 else 2
            for k in range(sub):
                place(hat(gain=0.07 if k % 2 == 0 else 0.045), t + k * BEAT / sub, 0.35, 1, 0.04)
        else:
            place(kick(0.85), t, 0, 1, 0.02); duck(t)
            if beat_in_bar in (1, 3):
                place(clap(0.4), t, 0, 1, 0.12)
            place(hat(True, 0.07), t + 0.25, 0.3, 1, 0.08)
            place(hat(gain=0.05), t + 0.125, -0.3, 1, 0.03)
            place(hat(gain=0.05), t + 0.375, -0.3, 1, 0.03)
    # the night rises: a riser and a snare roll into the climax
    place(whoosh(4.0, 300, 6000, 0.35), 32.0, 0, 1, 0.2)
    roll = [34 + k * 0.25 for k in range(4)] + [35 + k * 0.125 for k in range(4)] + [35.5 + k * 0.0625 for k in range(8)]
    for k, t in enumerate(roll):
        place(snare(0.12 + 0.28 * k / len(roll)), t, 0, 1, 0.1)
    place(crash(0.5), 36.0, 0.2, 1, 0.2)
    # the last jump: the music stops; a long breath of wind rising, a shimmer
    place(whoosh(2.0, 200, 3000, 0.28), 44.0, 0, 1, 0.3)
    place(pad([77, 81, 84], 2.0, bright=0.15, gain=0.25), 44.0, 0, 1, 0.6)
    # the summit: the drop
    place(kick(1.1), 46.0, 0, 1, 0.05); place(crash(0.8, 3.5), 46.0, 0, 1, 0.3)
    for t0, ch, d in ((46.0, Bb, 1.0), (47.0, C, 1.0), (48.0, F, 2.0)):
        place(pad([m + 12 for m in ch] + [ch[0] + 24], d + 0.3, bright=0.9, gain=0.85), t0, 0, 1, 0.45)
        place(bass(ROOT[id(ch)], d, 0.6), t0, 0, 1, 0.05)
        place(bell(ch[2] + 24, 2.0), t0, 0.2, 0.13, 0.5)
    place(snare(0.5), 47.0, 0, 1, 0.2); place(kick(0.8), 47.5, 0, 1, 0.05); place(kick(0.9), 48.0, 0, 1, 0.05)
    place(snare(0.5), 49.0, 0, 1, 0.2); place(crash(0.4), 48.0, -0.2, 1, 0.3)
    # the logo: home to F, sparkles
    for k, (ch, d) in enumerate(((F, 1.0), (Bb, 1.0), (C, 1.0), (F, 3.2))):
        t0 = 50 + k
        place(pad([m + 12 for m in ch], d + 0.4, bright=0.6, gain=0.6 if k < 3 else 0.7), t0, 0, 1, 0.45)
        place(bass(ROOT[id(ch)], d, 0.5), t0, 0, 1, 0.05)
        tones = [m + 24 for m in sorted(ch)] + [sorted(ch)[0] + 36]
        for j in range(8 if k < 3 else 12):
            place(pluck(tones[[0, 1, 2, 3, 2, 3, 1, 2][j % 8]], bright=0.7), t0 + j * 0.125, (-0.4 if j % 2 else 0.4), 0.07 * (1 - j / 16), 0.4)
    place(bell(77, 3.0), 53.0, 0, 0.16, 0.6); place(bell(84, 3.0), 53.0, 0.3, 0.1, 0.6)
    # the reply: a soft pad under the cursor
    place(pad([65, 69, 72, 79], 6.0, bright=0.2, gain=0.3), 56.0, 0, 1, 0.5)


def duck(t, depth=0.45, dur=0.22):
    i = int(t * SR); n = min(int(dur * SR), N - i)
    if n <= 0:
        return
    PAD_DUCK[i:i + n] = np.minimum(PAD_DUCK[i:i + n], 1 - depth * np.exp(-t_(n) / 0.08))


# --- the sound effects, from the cues -----------------------------------------------------------------------------
def effects(cues):
    for c in cues:
        t, kind, pan = c['t'], c['type'], float(np.clip(c.get('x', 0) / 900, -0.8, 0.8))
        if kind == 'blink':
            place(additive(2400, 0.03, [(1, 1)], attack=0.001, decay=0.008), t, 0, 0.1, 0.2)
        elif kind == 'land':
            pillar = c.get('pillar')
            g = 0.35 if pillar else 1.0
            ch = sorted(chord_at(t + 0.01))
            if c['text'] == 'hi' and t < 7:                     # the first hi: a bell in the empty room
                place(bell(81, 2.4), t, pan, 0.3, 0.6); place(marimba(69), t, pan, 0.25, 0.3)
            elif c['style'] == 'stone':
                big = c.get('big') or c.get('kind') in ('spring', 'hook')
                s = sweep(110 if big else 150, 42, 0.35, 0.5) * np.exp(-t_(int(0.35 * SR)) / (0.14 if big else 0.08))
                place(fade(s), t, pan * 0.5, (0.75 if big else 0.45) * g, 0.08)
                place(bandpass(noise(0.12), 200, 2500) * np.exp(-t_(int(0.12 * SR)) / 0.02), t, pan, 0.25 * g, 0.1)
                if c.get('kind') != 'dot':
                    place(bass(ROOT[id(chord_at(t + 0.01))] + 12, 0.3, 0.35 * g), t, 0, 1, 0.05)
                if big:
                    place(crash(0.18, 1.2), t, pan, 1, 0.2)
            else:
                k = sum(map(ord, c['text'])) % 5
                m = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[0] + 36, ch[1] + 12][k]
                if c.get('size', 100) > 112:
                    m -= 12
                place(marimba(m), t, pan, 0.22 * g, 0.25)
        elif kind == 'hop':
            if c.get('flip'):
                place(sweep(300, 1400, 0.35, 1.2) * env(int(0.35 * SR), 0.005, 0.12) * 0.5, t, 0, 0.22, 0.2)
            else:
                s = sweep(520, 900, 0.08, 1.0) * env(int(0.08 * SR), 0.002, 0.03)
                place(s, t, 0, 0.07, 0.1)
        elif kind == 'step':
            place(bandpass(noise(0.05), 800, 4000) * np.exp(-t_(int(0.05 * SR)) / 0.008), t, 0, 0.09, 0.05)
        elif kind == 'spring':
            n = int(0.5 * SR); x = t_(n)
            f = 180 + 600 * (x / 0.5) ** 0.7
            s = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.08 * np.sin(2 * np.pi * 18 * x))) / SR) * np.exp(-x / 0.25)
            place(fade(s), t, pan, 0.32, 0.25)
        elif kind == 'swing':
            place(whoosh(c['dur'], 400, 1600, 0.4), t, 0.3, 1, 0.2)
            place(whoosh(c['dur'] * 0.6, 1600, 500, 0.25), t + c['dur'] * 0.45, -0.3, 1, 0.2)
        elif kind == 'giggle':
            for k in range(4):
                place(additive(hz(84 + (k % 2) * 2), 0.09, [(1, 1), (2, 0.3)], attack=0.004, decay=0.03, vib=0.03), t + k * 0.12, pan, 0.08, 0.2)
        elif kind == 'crumble':
            for k in range(7):
                place(bandpass(noise(0.06), 600, 5000) * np.exp(-t_(int(0.06 * SR)) / 0.01), t + k * 0.06 + 0.01 * (k % 3), pan, 0.12 * (1 - k / 8), 0.1)
        elif kind == 'brb-out':
            place(whoosh(0.35, 2000, 500, 0.45), t, -0.6, 1, 0.15)
        elif kind == 'brb-in':
            place(whoosh(0.3, 500, 2000, 0.45), t - 0.18, -0.4, 1, 0.15)
            place(marimba(72), t + 0.04, 0, 0.18, 0.2)
        elif kind == 'drop':
            place(sweep(900, 200, 0.4, 0.8) * env(int(0.4 * SR), 0.002, 0.15), t, pan, 0.1, 0.2)
        elif kind == 'whoosh':                                  # first: falling past everything, all the way down
            n = int(0.9 * SR)
            place(sweep(1800, 250, 0.9, 1.4) * env(n, 0.01, 0.5) * 0.7, t, pan, 0.16, 0.3)
            place(whoosh(0.8, 3000, 400, 0.3), t, pan, 1, 0.2)
            place(sweep(90, 40, 0.3, 0.5) * np.exp(-t_(int(0.3 * SR)) / 0.06), t + 0.95, pan, 0.12, 0.4)
        elif kind == 'wipe':
            place(whoosh(0.55, 200, 2500, 0.4), t, 0, 1, 0.2)
        elif kind in ('logo', 'logo2'):
            big = kind == 'logo'
            s = sweep(95 if big else 75, 34, 0.6, 0.5) * np.exp(-t_(int(0.6 * SR)) / 0.22)
            place(fade(s), t, 0, 0.95, 0.15)
            place(kick(0.8), t, 0, 1, 0.1)
            place(crash(0.35 if big else 0.25, 2.0), t, 0, 1, 0.3)
        elif kind == 'studio':
            place(bell(89, 1.4), t, 0.2, 0.08, 0.5)
        elif kind == 'key':
            place(bandpass(noise(0.03), 1500, 9000) * np.exp(-t_(int(0.03 * SR)) / 0.004), t, -0.1, 0.22, 0.1)
            place(additive(310, 0.04, [(1, 1)], attack=0.001, decay=0.01), t, 0, 0.06, 0.05)
        elif kind == 'send':
            for k, m in enumerate((77, 81, 84, 89)):
                place(bell(m, 1.8), t + k * 0.09, -0.2 + k * 0.15, 0.1, 0.6)
        elif kind == 'summit':
            pass                                                  # the drop is in the music


def reverb(vl, vr, secs=2.2):
    n = int(secs * SR); x = t_(n)
    irs = []
    for seed in (1, 2):
        r = np.random.default_rng(seed).standard_normal(n) * np.exp(-x / 0.55)
        r = np.convolve(r, np.ones(9) / 9, mode='same')      # a little darker
        r[:int(0.012 * SR)] = 0                               # pre-delay
        irs.append(r / np.sqrt(np.sum(r ** 2)))
    size = 1 << int(np.ceil(np.log2(N + n)))
    out = []
    for v, ir in ((vl, irs[0]), (vr, irs[1])):
        out.append(np.fft.irfft(np.fft.rfft(v, size) * np.fft.rfft(ir, size), size)[:N])
    return out


def main(cues_path, out_path):
    cues = json.load(open(cues_path))
    music()
    # the pads breathe under the kick: approximated on the whole music bus, gently
    effects(cues)
    wl, wr = reverb(VL, VR)
    mixl = L * (0.75 + 0.25 * PAD_DUCK) + wl * 0.9
    mixr = R * (0.75 + 0.25 * PAD_DUCK) + wr * 0.9
    m = np.stack([mixl, mixr])
    m -= m.mean(axis=1, keepdims=True)
    m = np.tanh(m * 1.6 / np.max(np.abs(m))) / np.tanh(1.6)    # soft ceiling
    m *= 0.89                                                  # about -1 dBFS
    end = int((DUR - 0.8) * SR)
    m[:, end:] *= np.linspace(1, 0, N - end)
    pcm = (m.T * 32767).astype('<i2')
    with wave.open(out_path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(out_path, f'{DUR:.1f} s, peak {np.max(np.abs(m)):.2f}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
