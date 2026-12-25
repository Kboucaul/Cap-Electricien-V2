#!/usr/bin/env python3
"""Musiques des jeux : compositions originales, rendues en MP3 dans sons/.

Instruments échantillonnés : FluidR3 GM (Frank Wen, licence MIT) joués par FluidSynth ; batterie, basse grave
et synthés calculés ici. Chaque morceau est une boucle : sons/<nom>.mp3 commence et finit par un peu de
la musique d'à côté (MARGE secondes) pour que la reprise soit inaudible ; voir jxMus() dans 45a_jeux_son.js.

    apt install fluidsynth fluid-soundfont-gm ; pip install mido numpy scipy
    python3 outils/musique.py [nom ...]
"""
import os, subprocess, sys, tempfile
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
import mido

SR, MARGE = 44100, 0.12
SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'sons')
N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def nt(s):
    """'C#5' -> numéro MIDI"""
    if isinstance(s, (int, np.integer)):
        return int(s)
    n = N[s[0]]
    i = 1
    while s[i] in '#b':
        n += 1 if s[i] == '#' else -1
        i += 1
    return n + 12 * (int(s[i:]) + 1)


class Morceau:
    def __init__(self, bpm, mesures, swing=0.0, graine=1):
        self.bpm, self.mes, self.sw = bpm, mesures, swing
        self.pas = 60 / bpm / 4
        self.n = int(round(mesures * 16 * self.pas * SR))
        self.P = {}
        self.rnd = np.random.default_rng(graine)
        self.kicks = []

    def t(self, bar, st):
        st = bar * 16 + st
        return (st + (self.sw if int(np.floor(st)) % 2 else 0)) * self.pas

    def note(self, part, bar, st, dur, n, v=90, hum=0.004):
        for q in n if isinstance(n, (list, tuple)) else [n]:
            self.P.setdefault(part, []).append(
                (max(0, self.t(bar, st) + self.rnd.normal(0, hum)), dur * self.pas, nt(q), int(np.clip(v + self.rnd.normal(0, 4), 1, 127)))
            )

    def ligne(self, part, bar, L, v=90, tr=0, hum=0.004):
        """L : [(pas, durée, note), …] sur une ou plusieurs mesures"""
        for st, d, n in L:
            self.note(part, bar, st, d, [nt(q) + tr for q in n] if isinstance(n, (list, tuple)) else nt(n) + tr, v, hum)

    # --- rendu : la boucle est jouée deux fois, on garde le second tour (les queues de réverbération bouclent)
    def sf(self, part, prog, drum=False, gain=0.7):
        ev = []
        L = self.n / SR
        for r in range(2):
            for t, d, n, v in self.P.get(part, []):
                ev += [(t + r * L, 1, n, v), (t + r * L + max(0.03, d * 0.96), 0, n, 0)]
        ev.sort(key=lambda e: (e[0], e[1]))
        mf = mido.MidiFile(ticks_per_beat=9600)
        tk = mido.MidiTrack()
        mf.tracks.append(tk)
        tk.append(mido.MetaMessage('set_tempo', tempo=500000))
        ch = 9 if drum else 0
        tk.append(mido.Message('program_change', channel=ch, program=prog))
        last = 0
        for t, on, n, v in ev:
            k = int(round(t * 19200))
            tk.append(mido.Message('note_on' if on else 'note_off', channel=ch, note=n, velocity=v, time=max(0, k - last)))
            last = max(last, k)
        with tempfile.TemporaryDirectory() as d:
            mf.save(d + '/a.mid')
            subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', str(gain), '-r', str(SR), '-O', 's16', '-T', 'raw', '-F', d + '/a.raw', SF, d + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            a = np.frombuffer(open(d + '/a.raw', 'rb').read(), '<i2').reshape(-1, 2).astype(np.float64) / 32768
        return self.tour(a)

    def tour(self, a):
        a = np.vstack([a, np.zeros((max(0, 3 * self.n - len(a)), 2))])
        return a[self.n: 2 * self.n].copy()

    def synth(self, part, f):
        a = np.zeros((3 * self.n, 2))
        for r in range(2):
            for t, d, n, v in self.P.get(part, []):
                s = f(440 * 2 ** ((n - 69) / 12), d, v / 127)
                i = int(t * SR) + r * self.n
                s = s[: len(a) - i]
                a[i: i + len(s)] += s
        return self.tour(a)

    def pose(self, L, son):
        """son posé aux instants L = [(t, volume)], en boucle"""
        a = np.zeros((self.n, 2))
        for t, v in L:
            idx = (int(t * SR) + np.arange(len(son))) % self.n
            np.add.at(a, idx, son * v)
        return a


# ---------------------------------------------------------------- sons calculés
def env(n, a, d, s=0.0, r=0.02, dur=None):
    """attaque a, chute exponentielle d vers s, relâche r à la fin de dur"""
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * (s + (1 - s) * np.exp(-np.maximum(0, t - a) / d))
    if dur is not None:
        e *= np.clip(1 - (t - dur) / r, 0, 1)
    return e


def filt(x, kind, f, o=2):
    f = np.clip(np.array(f, float) / (SR / 2), 1e-4, 0.98)
    return sosfilt(butter(o, f, kind, output='sos'), x, axis=0)


def st2(x, p=0.0):
    return np.column_stack([x * min(1, 1 - p), x * min(1, 1 + p)])


def saw(f, n, ph=0.0):
    k = max(1, min(60, int(15000 / f)))
    t = np.arange(n) / SR * f + ph
    x = 2 * (t % 1) - 1
    dt = f / SR
    p = t % 1
    b = np.where(p < dt, 2 * p / dt - (p / dt) ** 2 - 1, np.where(p > 1 - dt, ((p - 1) / dt) ** 2 + 2 * (p - 1) / dt + 1, 0))
    return x - b


def supersaw(det=0.011, brill=5200, a=0.006, d=0.35, s=0.45, r=0.09, sub=0.25):
    rng = np.random.default_rng(5)

    def f(fr, dur, v):
        n = int((dur + r) * SR)
        L = np.zeros(n)
        R = np.zeros(n)
        for q in np.linspace(-1, 1, 7):
            w = saw(fr * (1 + det * q), n, rng.random())
            L += w * (1 - 0.55 * q)
            R += w * (1 + 0.55 * q)
        x = np.column_stack([L, R]) / 7
        x[:, 0] += sub * np.sin(2 * np.pi * fr * np.arange(n) / SR)
        x[:, 1] += sub * np.sin(2 * np.pi * fr * np.arange(n) / SR)
        lo, hi = filt(x, 'low', min(brill * 0.32, 9000)), filt(x, 'low', brill * (0.6 + 0.6 * v))
        e = env(n, 0.002, 0.14)[:, None]
        return (lo * (1 - e * 0.8) + hi * (0.35 + e * 0.65)) * env(n, a, d, s, r, dur)[:, None] * v

    return f


def pluck(brill=4200, d=0.16, oct2=0.35):
    def f(fr, dur, v):
        n = int((max(dur, 0.12) + d * 3) * SR)
        x = saw(fr, n) + 0.8 * saw(fr * 1.004, n, 0.37) + oct2 * saw(fr * 2, n, 0.2)
        e = env(n, 0.002, d * 0.45)
        y = filt(x, 'low', 700) * 0.7 + filt(x, 'low', brill) * e
        return st2(y * env(n, 0.002, d) * v * 0.4)

    return f


def basse(brill=900, d=0.22):
    def f(fr, dur, v):
        n = int((dur + 0.03) * SR)
        t = np.arange(n) / SR
        x = 0.9 * np.sin(2 * np.pi * fr * t) + 0.42 * filt(saw(fr, n) + saw(fr * 1.003, n, 0.4), 'low', brill * (0.7 + v)) * (0.35 + 0.65 * np.exp(-t / d))
        return st2(np.tanh(1.5 * x) * env(n, 0.004, 0.6, 0.65, 0.025, dur) * v * 0.62)

    return f


rngb = np.random.default_rng(3)


def kick(f0=48, punch=170, d=0.17, n=0.34):
    t = np.arange(int(n * SR)) / SR
    ph = 2 * np.pi * (f0 * t + punch * 0.028 * (1 - np.exp(-t / 0.028)))
    x = np.sin(ph) * np.exp(-t / d) * np.clip((n - t) / 0.03, 0, 1)
    x += 0.35 * filt(rngb.standard_normal(len(t)), 'high', 2500) * np.exp(-t / 0.004)
    return st2(np.tanh(2.1 * x) * 0.85)


def clap():
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    a = np.column_stack([filt(rngb.standard_normal(n), 'band', [900, 5200]) for _ in range(2)])
    e = sum(np.where(t > k, np.exp(-(t - k) / 0.009), 0) for k in (0, 0.011, 0.022)) + np.where(t > 0.03, 0.9 * np.exp(-(t - 0.03) / 0.075), 0)
    return a * e[:, None] * 0.42


def snare(d=0.12, f=190):
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    b = np.column_stack([filt(rngb.standard_normal(n), 'band', [1400, 9500]) for _ in range(2)]) * np.exp(-t / d)[:, None]
    c = np.sin(2 * np.pi * (f * t + 0.9 * (1 - np.exp(-t / 0.01)))) * np.exp(-t / 0.075)
    return np.tanh(1.6 * (0.5 * b + 0.62 * st2(c))) * 0.7


def montee(sec):
    """souffle qui monte avant un refrain"""
    n = int(sec * SR)
    t = np.arange(n) / n
    x = np.column_stack([rngb.standard_normal(n) for _ in range(2)])
    y = np.zeros_like(x)
    K = 24
    for k in range(K):
        a, b = n * k // K, n * (k + 1) // K
        f = 400 * (22 ** (k / K))
        y[a:b] = filt(x[max(0, a - 2000): b], 'band', [f, min(f * 1.9, 18000)])[-(b - a):]
    return y * (t ** 2.2)[:, None] * 0.34


def reverb(x, sec=1.5, brill=6500, pre=0.016):
    n = int(sec * SR)
    t = np.arange(n) / SR
    g = np.random.default_rng(11)
    ir = np.column_stack([g.standard_normal(n) for _ in range(2)]) * np.exp(-t * 6.2 / sec)[:, None]
    ir = filt(filt(ir, 'low', brill), 'high', 260)
    ir /= np.sqrt((ir ** 2).sum(0))
    ir = np.vstack([np.zeros((int(pre * SR), 2)), ir])
    y = np.column_stack([fftconvolve(np.concatenate([x[:, c], x[:, c]]), ir[:, c])[len(x): 2 * len(x)] for c in (0, 1)])
    return y


def echo(x, sec, fb=0.36, k=4):
    y = np.zeros_like(x)
    d = int(sec * SR)
    for i in range(1, k + 1):
        z = np.roll(x, d * i, axis=0) * fb ** i
        y += z[:, ::-1] if i % 2 else z
    return filt(y, 'low', 5000)


def pan(x, p):
    m = x.mean(1) * 0.65
    return np.column_stack([x[:, 0] * 0.35 + m * (1 - p), x[:, 1] * 0.35 + m * (1 + p)])


def pompe(M, force=0.55, rel=0.2):
    """creux de volume à chaque grosse caisse"""
    g = np.ones(M.n)
    n = int(rel * SR)
    c = 1 - force * (1 - np.arange(n) / n) ** 1.6
    for t, _ in M.kicks:
        idx = (int(t * SR) + np.arange(n)) % M.n
        g[idx] = np.minimum(g[idx], c)
    return g[:, None]


def finir(nom, mix, dyn=1.35):
    mix = filt(np.vstack([mix, mix]), 'high', 32)[len(mix):]
    # les petits haut-parleurs ne rendent pas le grave : on laisse la place aux mélodies
    mix = mix - 0.34 * filt(np.vstack([mix, mix]), 'low', 125, 1)[len(mix):] + 0.2 * filt(mix, 'high', 4500, 1)
    r = np.sqrt((mix ** 2).mean())
    mix = np.tanh(mix / r * 0.17 * dyn)  # colle et limite
    mix *= 0.89 / np.abs(mix).max()
    m = int(MARGE * SR)
    full = np.vstack([mix[-m:], mix, mix[:m * 2]])
    os.makedirs(OUT, exist_ok=True)
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '112k', '-map_metadata', '-1', f'{OUT}/{nom}.mp3'], stdin=subprocess.PIPE)
    p.communicate(full.astype('<f4').tobytes())
    print(f"{nom} : {len(mix) / SR:.4f} s, {os.path.getsize(f'{OUT}/{nom}.mp3') // 1024} Ko, efficace {20 * np.log10(np.sqrt((mix ** 2).mean())):.1f} dB")
    np.save(f'/tmp/mus/{nom}.npy', mix.astype(np.float32)) if os.path.isdir('/tmp/mus') else None


# ================================================================ SURVOLTÉ : disco-funk, la mineur / do majeur
def survolte():
    M = Morceau(124, 48, swing=0.1, graine=4)
    FM, G7, EM, AM, DM, E7 = ['F3', 'A3', 'C4', 'E4'], ['G3', 'B3', 'D4', 'F4'], ['E3', 'G3', 'B3', 'D4'], ['A3', 'C4', 'E4', 'G4'], ['D3', 'F3', 'A3', 'C4'], ['E3', 'G#3', 'B3', 'D4']
    D9 = ['F#3', 'A3', 'C4', 'E4']
    verse = [(AM, 'A1'), (D9, 'D2')] * 4
    pre = [(DM, 'D2'), (EM, 'E2'), (FM, 'F1'), (G7, 'G1')]
    ref = [(FM, 'F1'), (G7, 'G1'), (EM, 'E2'), (AM, 'A1'), (FM, 'F1'), (G7, 'G1'), (AM, 'A1'), (AM, 'A1')]
    ref2 = ref[:6] + [(EM, 'E2'), (E7, 'E2')]
    brk = [(FM, 'F1'), (EM, 'E2'), (DM, 'D2'), (AM, 'A1')] * 2
    G = verse + pre + ref + ref2 + brk + pre + ref  # 8+4+8+8+8+4+8
    A, P1, C1, C2, B, P2, C3 = 0, 8, 12, 20, 28, 36, 40
    refr = lambda b: 12 <= b < 28 or b >= 40
    # --- harmonie
    for b, (ch, ba) in enumerate(G):
        r = nt(ba)
        haut = [nt(n) + 12 for n in ch]
        inb = 28 <= b < 36
        # guitare funk : doubles croches étouffées, accents décalés
        for s, d, v in [(0, 1.6, 92), (3, 0.6, 66), (4, 0.4, 50), (6, 1.4, 88), (7, 0.4, 46), (10, 1.5, 90), (11, 0.4, 48), (13, 0.6, 70), (14, 1.2, 84)]:
            if not inb or s in (0, 6, 10):
                M.note('gtr', b, s, d, haut[1:] if s % 4 else haut, v - (8 if not refr(b) else 0), 0.003)
        # basse : fondamentale, octave, approche
        nx = nt(G[(b + 1) % 48][1])
        q = 7
        L = [(0, 2.4, 0, 112), (3, 0.8, 12, 84), (4, 0.7, 0, 78), (6, 1.4, 12, 104), (8, 1.6, 0, 100), (10, 0.8, 12, 88), (11, 0.8, q, 82), (12, 0.8, 0, 90), (14, 0.9, 12, 96)] if not inb else [(0, 5, 0, 104), (6, 1.5, 0, 80), (8, 3, q, 92), (12, 2, 12, 84), (14, 1.5, q, 78)]
        for s, d, o, v in L:
            M.note('bas', b, s, d, r + o, v, 0.002)
        M.note('bas', b, 15, 0.8, nx + (1 if nx < r else -1), 80, 0.002)
        # nappes
        M.note('pad', b, 0, 15.6, [r + 24] + haut[1:], 74 if refr(b) or 8 <= b < 12 or 36 <= b < 40 else 52)
        # clavinet : réponse
        if not inb and not refr(b):
            for s in (2, 5, 8, 9, 12, 15):
                M.note('cla', b, s, 0.7, haut[[0, 2, 1, 3, 2, 3][(s * 7 + b) % 6 % 6] % 4] , 78)
        if inb:
            for s in range(0, 16, 2):
                M.note('epi', b, s, 2.4, haut[[0, 1, 2, 3, 2, 1, 3, 2][s // 2]] + (12 if s in (6, 12) else 0), 70 + (s % 4 == 0) * 12)
            M.note('epi', b, 0, 12, ch, 58)
    # --- thème du couplet : question, réponse
    V = [
        [(2, 1, 'E5'), (3, 1, 'G5'), (4, 2, 'A5'), (7, 1, 'G5'), (8, 2, 'E5'), (11, 1, 'D5'), (12, 2, 'E5')],
        [(0, 1.5, 'C5'), (2, 1.5, 'D5'), (4, 3, 'E5'), (10, 1, 'D5'), (11, 1, 'C5'), (12, 3, 'A4')],
        [(2, 1, 'E5'), (3, 1, 'G5'), (4, 2, 'A5'), (7, 1, 'C6'), (8, 2, 'B5'), (11, 1, 'A5'), (12, 2, 'G5')],
        [(0, 1.5, 'A5'), (2, 1.5, 'G5'), (4, 1.5, 'E5'), (6, 2, 'F#5'), (8, 4, 'E5')],
    ]
    for k in range(2):
        for i, L in enumerate(V):
            M.ligne('th', A + k * 4 + i, L, 96)
            if k:
                M.ligne('th2', A + k * 4 + i, L, 70, -12)
    br = [[(6, 1.2, ['C5', 'E5', 'G5']), (14, 1.4, ['A4', 'C5', 'E5'])], [(4, 1, ['A4', 'C5', 'F#5']), (7, 1, ['A4', 'C5', 'F#5']), (8, 2, ['B4', 'D5', 'G5'])]]
    for b in range(2, 8):
        M.ligne('cui', b, br[b % 2], 88)
    # --- montée
    MO = [[(0, 3, 'F5'), (3, 3, 'E5'), (6, 2, 'D5'), (8, 3, 'F5'), (11, 5, 'A5')], [(0, 3, 'G5'), (3, 3, 'F#5'), (6, 2, 'E5'), (8, 3, 'G5'), (11, 5, 'B5')], [(0, 3, 'A5'), (3, 3, 'G5'), (6, 2, 'F5'), (8, 3, 'A5'), (11, 5, 'C6')], [(0, 2, 'B5'), (2, 2, 'B5'), (4, 2, 'B5'), (6, 2, 'D6'), (8, 4, 'D6')]]
    for b0 in (P1, P2):
        for i, L in enumerate(MO):
            M.ligne('th', b0 + i, L, 92)
            M.ligne('cui', b0 + i, [(0, 2, G[b0 + i][0]), (6, 2, G[b0 + i][0]), (11, 3, G[b0 + i][0])], 74 + i * 7, 12)
    # --- refrain
    R = [
        [(0, 3, 'E5'), (3, 3, 'D5'), (6, 2, 'C5'), (8, 3, 'E5'), (11, 3, 'G5'), (14, 2, 'E5')],
        [(0, 6, 'D5'), (6, 2, 'B4'), (8, 3, 'D5'), (11, 3, 'G5'), (14, 2, 'A5')],
        [(0, 3, 'G5'), (3, 3, 'E5'), (6, 2, 'D5'), (8, 3, 'B4'), (11, 3, 'D5'), (14, 2, 'E5')],
        [(0, 6, 'C5'), (6, 2, 'A4'), (8, 2, 'C5'), (10, 2, 'D5'), (12, 2, 'E5'), (14, 2, 'G5')],
        [(0, 3, 'A5'), (3, 3, 'G5'), (6, 2, 'E5'), (8, 3, 'C5'), (11, 3, 'E5'), (14, 2, 'G5')],
        [(0, 4, 'B5'), (4, 2, 'A5'), (6, 4, 'G5'), (10, 2, 'D5'), (12, 4, 'G5')],
    ]
    F1 = [[(0, 3, 'A5'), (3, 3, 'G5'), (6, 2, 'E5'), (8, 3, 'D5'), (11, 5, 'E5')], [(0, 8, 'A4'), (10, 1, 'C5'), (11, 1, 'D5'), (12, 2, 'C5'), (14, 2, 'D5')]]
    F2 = [[(0, 3, 'B5'), (3, 3, 'A5'), (6, 2, 'G5'), (8, 3, 'E5'), (11, 5, 'D5')], [(0, 4, 'E5'), (4, 4, 'G#5'), (8, 7, 'B5')]]
    for b0, F in ((C1, F1), (C2, F2), (C3, F1)):
        for i, L in enumerate(R + F):
            M.ligne('th', b0 + i, L, 104)
            M.ligne('th3', b0 + i, L, 92)
            if b0 != C1:
                M.ligne('th4', b0 + i, L, 84, 12)
        # cuivres et cordes répondent
        for i in range(8):
            ch = [nt(n) + 12 for n in G[b0 + i][0]]
            M.ligne('cui', b0 + i, [(6, 1, ch[1:]), (7, 1.2, ch[1:]), (14, 1.6, ch[1:])] if i % 2 == 0 else [(0, 1.2, ch[1:]), (10, 1, ch[1:]), (12, 2.6, ch[1:])], 92)
            hi = [nt(n) for n in ('C6', 'B5', 'G5', 'E5', 'A5', 'D6', 'C6', 'A5')]
            M.note('cor', b0 + i, 0, 15, hi[i], 84)
            M.note('cor', b0 + i, 0, 15, hi[i] - 12, 80)
    # --- pause : mélodie au vibraphone
    BR = [[(0, 4, 'A5'), (4, 2, 'G5'), (6, 6, 'E5'), (14, 2, 'C5')], [(0, 4, 'D5'), (4, 2, 'E5'), (6, 8, 'G5')], [(0, 4, 'F5'), (4, 2, 'E5'), (6, 6, 'D5'), (14, 2, 'E5')], [(0, 10, 'C5'), (12, 2, 'E5'), (14, 2, 'G5')]]
    for k in range(2):
        for i, L in enumerate(BR):
            M.ligne('vib', B + 4 * k + i, L, 92)
            if k:
                M.ligne('vib', B + 4 * k + i, L, 66, 12)
    # --- batterie
    K, C_, SN = [], [], []
    for b in range(48):
        inb, dern = 28 <= b < 36, b in (11, 39)
        if inb:
            K += [(M.t(b, s), v) for s, v in ((0, 1), (10, 0.8))]
            C_ += [(M.t(b, 8), 0.8)]
        else:
            K += [(M.t(b, s), 1) for s in ((0, 4, 8, 12) if not dern else (0, 4))]
            C_ += [(M.t(b, s), 0.95) for s in (4, 12)]
            if b % 4 == 3:
                K += [(M.t(b, 14), 0.7)]
            SN += [(M.t(b, s), 0.2) for s in (7, 9, 15)]
        if dern:
            SN += [(M.t(b, s), 0.3 + s / 26) for s in (8, 10, 11, 12, 13, 14, 15)]
        if b in (27, 35):
            SN += [(M.t(b, s), 0.5 + s / 50) for s in (12, 13, 14, 15)]
        for s in range(16):
            if inb and s % 2:
                continue
            M.note('kit', b, s, 0.5, 46 if s % 4 == 2 and not inb else 42, (92 if s % 4 == 2 else 62 if s % 4 == 0 else 40) - (14 if inb else 0), 0.002)
            if refr(b):
                M.note('kit', b, s, 0.4, 54, 58 if s % 4 == 2 else 34, 0.003)
            elif not inb:
                M.note('kit', b, s, 0.4, 70, 50 if s % 2 else 30, 0.003)
        for s, n in ((3, 63), (6, 64), (7, 64), (11, 63), (14, 62)):
            M.note('kit', b, s, 1, n, 62 if not refr(b) else 44)
        if b in (0, 12, 20, 28, 40):
            M.note('kit', b, 0, 8, 49, 96)
        if b in (7, 19, 27, 47):
            for i, n in enumerate((48, 48, 47, 45, 43, 41)):
                M.note('kit', b, 10 + i, 1, n, 84 + i * 5)
    M.kicks = K
    g = pompe(M)
    dry = {
        'gtr': pan(M.sf('gtr', 27), 0.42) * 0.85, 'cla': pan(M.sf('cla', 7), -0.45) * 0.8, 'epi': M.sf('epi', 4) * 0.72,
        'cui': pan(M.sf('cui', 61), -0.18) * 0.72, 'cor': M.sf('cor', 48) * 0.62, 'vib': pan(M.sf('vib', 11), 0.2) * 2.6,
        'th': M.synth('th', supersaw(0.008, 4800, d=0.3, s=0.4)) * 0.4, 'th2': M.sf('th2', 80) * 0.4, 'th3': M.sf('th3', 11) * 1.5, 'th4': M.synth('th4', supersaw(0.013, 6500, d=0.3, s=0.4)) * 0.26,
        'pad': M.synth('pad', supersaw(0.014, 2400, a=0.06, d=1.5, s=0.8, r=0.25, sub=0)) * 0.17,
    }
    bas = M.synth('bas', basse(1000)) * 0.62 + M.sf('bas', 36) * 0.5
    kit = M.sf('kit', 24, True) * 0.7 + M.sf('kit', 0, True) * 0.8
    ry = sum((x * k for x, k in ((dry['th'], 0.32), (dry['th3'], 0.4), (dry['th4'], 0.5), (dry['vib'], 0.55), (dry['cor'], 0.5), (dry['cui'], 0.35), (dry['pad'], 0.4), (dry['epi'], 0.3), (dry['gtr'], 0.12))))
    cl = M.pose(C_, clap()) * 0.6 + M.pose([(t, v * 0.55) for t, v in C_ + SN], snare())
    ups = M.pose([(M.t(9, 0), 1), (M.t(37, 0), 1)], montee(12 * 4 * M.pas))
    mix = sum(v * (1 if k in ('th', 'th3', 'cui') else g) for k, v in dry.items()) + bas * pompe(M, 0.5, 0.14)
    mix += (reverb(ry + cl * 0.22) * 0.8 + echo(dry['th'] * 0.6 + dry['vib'] * 0.8 + dry['th3'] * 0.4, 3 * M.pas * 2) * 0.6) * (0.4 + 0.6 * g)
    mix += M.pose(K, kick()) * 0.86 + cl + kit * 0.85 + ups * 0.5
    finir('survolte', mix)


# ================================================================ BOSS : électro-rock nerveux, ré mineur
def boss():
    M = Morceau(152, 32, graine=8)
    seq = [('D', 0), ('D', 0), ('Bb', 1), ('C', 1)] * 2 + [('D', 0), ('F', 1), ('G', 0), ('A', 1)] * 2 + [('Bb', 1), ('C', 1), ('D', 0), ('D', 0)] * 2 + [('G', 0), ('A', 1), ('D', 0), ('D', 0), ('G', 0), ('Bb', 1), ('A', 1), ('A', 1)]
    base = {'D': 38, 'Bb': 34, 'C': 36, 'F': 41, 'G': 43, 'A': 33}
    for b, (r, maj) in enumerate(seq):
        n = base[r]
        part = b // 8
        for s in range(16):
            M.note('bas', b, s, 0.8, n + (12 if s in (6, 14) else 0), 108 if s % 4 == 0 else 84, 0.001)
        gu = [0, 3, 6, 8, 11, 14] if part != 2 else [0]
        for s in gu:
            M.note('gui', b, s, 2.2 if part != 2 else 15, [n + 12, n + 19, n + 24], 100, 0.003)
            M.note('gui2', b, s, 2 if part != 2 else 15, [n + 12, n + 19, n + 24], 96, 0.006)
        tri = [n + 24, n + 24 + (4 if maj else 3), n + 31]
        M.note('ch', b, 0, 15.5, [x + (12 if x < 60 else 0) for x in tri], 88)
        for s in range(16):
            M.note('arp', b, s, 1, tri[[0, 1, 2, 1][s % 4]] + (24 if s % 8 > 3 else 12), 84 if s % 4 == 0 else 62)
        if part in (0, 3):
            M.ligne('sta', b, [(0, 1.5, [x + 12 for x in tri]), (3, 1.5, [x + 12 for x in tri]), (6, 1.5, [x + 12 for x in tri])], 104)
    T1 = [[(0, 6, 'D5'), (6, 2, 'F5'), (8, 4, 'A5'), (12, 2, 'G5'), (14, 2, 'F5')], [(0, 6, 'E5'), (6, 2, 'D5'), (8, 8, 'D5')], [(0, 4, 'F5'), (4, 4, 'D5'), (8, 4, 'Bb5'), (12, 4, 'A5')], [(0, 6, 'G5'), (6, 2, 'E5'), (8, 8, 'C5')]]
    T2 = [[(0, 3, 'A5'), (3, 3, 'G5'), (6, 2, 'F5'), (8, 3, 'E5'), (11, 5, 'F5')], [(0, 3, 'A5'), (3, 3, 'G5'), (6, 2, 'F5'), (8, 3, 'C5'), (11, 5, 'F5')], [(0, 3, 'Bb5'), (3, 3, 'A5'), (6, 2, 'G5'), (8, 3, 'D5'), (11, 5, 'G5')], [(0, 4, 'A5'), (4, 4, 'C#6'), (8, 8, 'E6')]]
    T3 = [[(0, 8, 'D6'), (8, 4, 'C6'), (12, 4, 'Bb5')], [(0, 8, 'C6'), (8, 4, 'Bb5'), (12, 4, 'G5')], [(0, 12, 'A5'), (12, 2, 'F5'), (14, 2, 'G5')], [(0, 8, 'A5'), (8, 4, 'D6'), (12, 4, 'F6')]]
    for k in range(2):
        for i in range(4):
            if k:
                M.ligne('lead', 4 + i, T1[i], 100)
            M.ligne('lead', 8 + 4 * k + i, T2[i], 104)
            M.ligne('lead', 16 + 4 * k + i, T3[i], 104)
            M.ligne('cor', 16 + 4 * k + i, T3[i], 96, -12)
    run = ['D6', 'C6', 'Bb5', 'A5', 'G5', 'F5', 'E5', 'D5']
    for i, n in enumerate(run * 2):
        M.note('lead', 27, i, 0.9, nt(n) - (12 if i > 7 else 0), 92)
    M.ligne('lead', 28, T2[2], 100)
    M.ligne('lead', 29, [(0, 4, 'Bb5'), (4, 4, 'D6'), (8, 8, 'F6')], 104)
    M.ligne('lead', 30, [(0, 8, 'E6'), (8, 8, 'C#6')], 106)
    K, SN = [], []
    for b in range(32):
        calme = b in (16, 17, 18, 19)
        for s in ((0, 6, 10) if b % 2 else (0, 3, 10)) if not calme else (0,):
            K.append((M.t(b, s), 1))
        if not calme:
            SN += [(M.t(b, s), 1) for s in (4, 12)] + [(M.t(b, s), 0.22) for s in (7, 9, 15)]
        if b in (7, 15, 19, 23, 31):
            SN += [(M.t(b, s), 0.5 + s / 40) for s in range(8, 16)]
            for i, n in enumerate((50, 50, 48, 47, 45, 43, 41, 41)):
                M.note('kit', b, 8 + i, 1, n, 100)
        for s in range(0, 16, 2):
            M.note('kit', b, s, 0.5, 42 if not calme else 51, 84 if s % 4 == 0 else 58, 0.002)
        if b % 8 == 0 or b == 20:
            M.note('kit', b, 0, 8, 49, 112)
            M.note('kit', b, 0, 8, 57, 90)
    M.kicks = K
    g = pompe(M, 0.45, 0.13)
    lead = M.synth('lead', supersaw(0.012, 6200, d=0.5, s=0.6)) * 0.46
    ch, cor, sta = M.sf('ch', 52) * 0.6, M.sf('cor', 48) * 0.95, M.sf('sta', 55) * 0.55
    gui = pan(M.sf('gui', 30), 0.62) * 0.3 + pan(M.sf('gui2', 29), -0.62) * 0.34
    arp = M.synth('arp', pluck(4600, 0.11)) * 0.62
    bas = M.synth('bas', basse(1500, 0.09)) * 0.62 + M.sf('bas', 38) * 0.2
    sn = M.pose(SN, snare(0.15, 200)) * 0.62
    mix = lead + (ch + cor + arp + gui) * g + sta + bas * g
    mix += reverb(lead * 0.4 + ch * 0.6 + cor * 0.6 + sta * 0.5 + arp * 0.3 + sn * 0.25, 1.7) * 0.75 + echo(lead * 0.5 + arp * 0.5, 3 * M.pas) * 0.5
    mix += M.pose(K, kick(50, 210, 0.13, 0.26)) * 0.95 + sn + M.sf('kit', 16, True) * 0.62
    finir('boss', mix, 1.5)


# ================================================================ CÂBLES : jazz-funk tranquille pour les jeux de réflexion
def cables():
    M = Morceau(98, 32, swing=0.3, graine=6)
    A = [(['F3', 'A3', 'C4', 'E4'], 'D2'), (['F3', 'A3', 'B3', 'E4'], 'G1'), (['E3', 'G3', 'B3', 'D4'], 'C2'), (['G3', 'Bb3', 'C#4', 'E4'], 'A1')]
    B = [(['A3', 'C4', 'E4', 'G4'], 'F1'), (['G#3', 'B3', 'D4', 'F4'], 'E2'), (['G3', 'B3', 'C4', 'E4'], 'A1'), (['F#3', 'A3', 'C4', 'E4'], 'D2'), (['F3', 'A3', 'C4', 'E4'], 'D2'), (['F3', 'A3', 'B3', 'E4'], 'G1'), (['E3', 'G3', 'B3', 'D4'], 'C2'), (['G3', 'Bb3', 'C#4', 'E4'], 'A1')]
    G = A * 4 + B * 2
    for b, (ch, ba) in enumerate(G):
        r = nt(ba)
        for s, d, v in ((0, 3, 76), (3, 1.4, 54), (6, 3.6, 72), (11, 1.2, 56), (14, 1.6, 62)):
            M.note('epi', b, s, d, ch, v, 0.007)
        nx = nt(G[(b + 1) % 32][1])
        for s, d, n, v in ((0, 3, r, 104), (3, 1, r + 12, 74), (6, 2.6, r + 7, 88), (10, 1.6, r + 12, 86), (12, 1.6, r + 7, 80), (14, 1.6, nx + (1 if nx < r else -1), 82)):
            M.note('bas', b, s, d, n, v, 0.004)
        M.note('cor', b, 0, 15.5, [nt(n) + 12 for n in ch[1:3]], 54)
        if b >= 8:
            for s in (2, 5, 7, 10, 13):
                M.note('gtr', b, s, 0.8, [nt(n) + 12 for n in ch[1:]], 54 + (s % 5) * 4)
    T = [
        [(0, 2, 'A5'), (2, 1, 'G5'), (3, 3, 'F5'), (7, 1, 'E5'), (8, 2, 'F5'), (11, 3, 'A5')], [(0, 5, 'G5'), (6, 1, 'E5'), (7, 1, 'F5'), (8, 2, 'E5'), (10, 4, 'B4')],
        [(0, 2, 'C5'), (2, 1, 'D5'), (3, 3, 'E5'), (7, 1, 'G5'), (8, 6, 'E5')], [(0, 2, 'C#5'), (2, 1, 'E5'), (3, 3, 'G5'), (6, 2, 'Bb5'), (8, 3, 'A5'), (12, 2, 'E5')],
        [(0, 2, 'F5'), (2, 1, 'G5'), (3, 3, 'A5'), (7, 1, 'C6'), (8, 2, 'B5'), (11, 3, 'A5')], [(0, 3, 'B5'), (3, 3, 'G5'), (6, 2, 'E5'), (8, 5, 'D5')],
        [(0, 6, 'E5'), (8, 1, 'G5'), (9, 1, 'A5'), (10, 5, 'G5')], [(4, 1, 'E5'), (5, 1, 'G5'), (6, 2, 'A5'), (10, 1, 'G5'), (11, 3, 'E5')],
    ]
    U = [
        [(0, 6, 'C6'), (6, 2, 'A5'), (8, 3, 'G5'), (11, 5, 'E5')], [(0, 6, 'D5'), (6, 2, 'F5'), (8, 6, 'G#5')], [(0, 6, 'A5'), (6, 2, 'B5'), (8, 3, 'C6'), (11, 5, 'E5')], [(0, 10, 'F#5'), (12, 2, 'E5'), (14, 2, 'D5')],
        [(0, 3, 'F5'), (3, 3, 'A5'), (6, 2, 'C6'), (8, 6, 'E6')], [(0, 3, 'D6'), (3, 3, 'B5'), (6, 2, 'A5'), (8, 6, 'G5')], [(0, 12, 'E5')], [(0, 3, 'C#5'), (3, 3, 'E5'), (6, 2, 'G5'), (8, 6, 'A5')],
    ]
    for i in range(8):
        M.ligne('vib', i, T[i], 90, 0, 0.007)
        M.ligne('vib', 8 + i, T[i], 92, 0, 0.007)
        M.ligne('flu', 8 + i, T[i], 78, 0, 0.012)
        M.ligne('trp', 16 + i, U[i], 88, 0, 0.012)
        M.ligne('flu', 24 + i, U[i], 84, 0, 0.012)
        M.ligne('vib', 24 + i, U[i], 80, 0, 0.007)
    K, SN = [], []
    for b in range(32):
        K += [(M.t(b, s), v) for s, v in ((0, 1), (7, 0.55), (10, 0.9))]
        SN += [(M.t(b, s), 0.85) for s in (4, 12)] + [(M.t(b, s), 0.16) for s in (9, 15)]
        for s in range(16):
            M.note('kit', b, s, 0.5, 42 if s != 14 or b % 4 != 3 else 46, 70 if s % 4 == 2 else 50 if s % 4 == 0 else 28, 0.004)
            M.note('kit', b, s, 0.5, 70, 34 if s % 2 else 20, 0.005)
        for s in (4, 12):
            M.note('kit', b, s, 0.5, 37, 60)
        if b % 8 == 0:
            M.note('kit', b, 0, 8, 51, 70)
    M.kicks = K
    g = pompe(M, 0.28, 0.2)
    epi, vib, flu, trp = M.sf('epi', 4) * 0.62, pan(M.sf('vib', 11), 0.24) * 2.6, pan(M.sf('flu', 73), -0.2) * 0.8, pan(M.sf('trp', 59), -0.12) * 0.72
    cor, gtr = M.sf('cor', 49) * 0.7, pan(M.sf('gtr', 26), 0.5) * 0.85
    sn = M.pose(SN, snare(0.09, 210)) * 0.5
    mix = (epi + cor + gtr) * g + vib + flu + trp + M.sf('bas', 33) * 0.85 + M.synth('bas', basse(420)) * 0.3
    mix += reverb(epi * 0.3 + vib * 0.5 + flu * 0.6 + trp * 0.6 + cor * 0.5 + sn * 0.3 + gtr * 0.2, 1.8, 5200) * 0.8 + echo(vib * 0.5 + flu * 0.4 + trp * 0.4, 6 * M.pas) * 0.42
    mix += M.pose(K, kick(52, 110, 0.12, 0.28)) * 0.62 + sn + M.sf('kit', 0, True) * 0.72
    finir('cables', mix, 1.15)


# ================================================================ VOL : léger et lumineux, sol majeur
def vol():
    M = Morceau(112, 40, swing=0.06, graine=9)
    Gm, Df, Em, Cm, Am, Dm = (['G3', 'B3', 'D4', 'A4'], 'G1'), (['F#3', 'A3', 'D4', 'E4'], 'F#1'), (['G3', 'B3', 'E4', 'F#4'], 'E2'), (['G3', 'C4', 'E4', 'B4'], 'C2'), (['A3', 'C4', 'E4', 'G4'], 'A1'), (['A3', 'C4', 'D4', 'F#4'], 'D2')
    A, B = [Gm, Df, Em, Cm], [Cm, Dm, (['B3', 'D4', 'F#4', 'A4'], 'B1'), Em, Cm, Dm, Gm, Gm]
    G = A * 4 + B + A * 2 + B
    fort = lambda b: 8 <= b < 24 or b >= 32
    for b, (ch, ba) in enumerate(G):
        r = nt(ba)
        c = [nt(n) for n in ch]
        for s in range(0, 16):
            if s in (0, 2, 3, 6, 8, 10, 11, 14):
                M.note('mar', b, s, 1, c[[0, 2, 1, 3, 2, 0, 3, 1][(s * 3 + b) % 8 % 8] % 4] + 12, 86 if s % 4 == 0 else 64)
        for s, d in ((0, 2), (3, 1.4), (6, 2), (10, 1.6), (12, 1.4), (14, 1.6)):
            M.note('uke', b, s, d, [x + 12 for x in c], 82 if s in (0, 6, 12) else 60, 0.004)
        for s, d, o, v in ((0, 2.6, 0, 106), (3, 1.2, 0, 78), (6, 2, 12, 90), (8, 1.6, 0, 92), (11, 1.4, 7, 84), (14, 1.6, 12, 84)):
            M.note('bas', b, s, d, r + o, v, 0.003)
        M.note('pad', b, 0, 15.6, [x + 12 for x in c[:3]], 70 if fort(b) else 48)
        if fort(b):
            for s in (2, 6, 10, 14):
                M.note('plk', b, s, 1, [x + 12 for x in c[1:]], 78)
    T = [
        [(0, 3, 'D5'), (3, 3, 'G5'), (6, 2, 'A5'), (8, 6, 'B5'), (14, 2, 'A5')], [(0, 3, 'A5'), (3, 3, 'F#5'), (6, 6, 'D5'), (14, 2, 'E5')],
        [(0, 3, 'G5'), (3, 3, 'F#5'), (6, 2, 'E5'), (8, 3, 'B4'), (11, 5, 'E5')], [(0, 3, 'G5'), (3, 3, 'E5'), (6, 6, 'C5'), (14, 2, 'D5')],
        [(0, 3, 'D5'), (3, 3, 'G5'), (6, 2, 'A5'), (8, 3, 'B5'), (11, 5, 'D6')], [(0, 3, 'A5'), (3, 3, 'B5'), (6, 6, 'F#5'), (14, 2, 'G5')],
        [(0, 3, 'E5'), (3, 3, 'G5'), (6, 2, 'B5'), (8, 3, 'A5'), (11, 5, 'G5')], [(0, 6, 'E5'), (8, 2, 'G5'), (10, 2, 'A5'), (12, 4, 'B5')],
    ]
    U = [
        [(0, 6, 'E6'), (6, 2, 'D6'), (8, 4, 'C6'), (12, 4, 'B5')], [(0, 6, 'A5'), (6, 2, 'B5'), (8, 8, 'D6')], [(0, 6, 'F#5'), (6, 2, 'A5'), (8, 4, 'B5'), (12, 4, 'D6')], [(0, 12, 'B5'), (14, 2, 'D6')],
        [(0, 6, 'E6'), (6, 2, 'D6'), (8, 4, 'C6'), (12, 4, 'E6')], [(0, 4, 'D6'), (4, 4, 'C6'), (8, 4, 'A5'), (12, 4, 'F#5')], [(0, 12, 'G5'), (12, 2, 'A5'), (14, 2, 'B5')], [(0, 10, 'D5')],
    ]
    for i in range(8):
        M.ligne('sif', i, T[i], 84, 0, 0.01)
        M.ligne('sif', 8 + i, T[i], 88, 0, 0.01)
        M.ligne('led', 8 + i, T[i], 78)
        for b0 in (16, 32):
            M.ligne('led', b0 + i, U[i], 92)
            M.ligne('cor', b0 + i, U[i], 82, -12)
            M.ligne('glo', b0 + i, U[i], 70)
        M.ligne('glo', 24 + i, T[i], 84)
    K, C_ = [], []
    for b in range(40):
        pose = 24 <= b < 32
        K += [(M.t(b, s), 1) for s in ((0, 4, 8, 12) if fort(b) else (0, 8) if not pose else (0,))]
        if not pose:
            C_ += [(M.t(b, s), 0.7) for s in (4, 12)]
        if b in (15, 31):
            C_ += [(M.t(b, s), 0.3 + s / 40) for s in (10, 12, 13, 14, 15)]
        for s in range(16):
            M.note('kit', b, s, 0.5, 70, 56 if s % 4 == 2 else 34, 0.004)
            if fort(b) and s % 2 == 0:
                M.note('kit', b, s, 0.5, 46 if s % 4 == 2 else 42, 72 if s % 4 == 2 else 48, 0.003)
        for s, n in ((3, 62), (6, 63), (8, 64), (11, 63), (14, 62)):
            M.note('kit', b, s, 1, n, 56)
        if b in (8, 16, 32):
            M.note('kit', b, 0, 8, 49, 84)
    M.kicks = K
    g = pompe(M, 0.5, 0.22)
    mar, uke, sif, glo = pan(M.sf('mar', 12), -0.4) * 1.25, pan(M.sf('uke', 24), 0.42) * 0.72, M.sf('sif', 78) * 0.46, M.sf('glo', 9) * 0.9
    led, cor = M.synth('led', supersaw(0.009, 4400, d=0.35, s=0.45)) * 0.36, M.sf('cor', 48) * 0.5
    pad, plk = M.synth('pad', supersaw(0.013, 2600, a=0.05, d=1.5, s=0.8, r=0.25, sub=0)) * 0.17, M.synth('plk', pluck(3800, 0.12)) * 0.6
    cl = M.pose(C_, clap()) * 0.7
    mix = (mar + uke + pad + plk + cor) * g + sif + led + glo + (M.synth('bas', basse(700)) * 0.6 + M.sf('bas', 33) * 0.3) * pompe(M, 0.4, 0.14)
    mix += reverb(mar * 0.3 + sif * 0.7 + led * 0.4 + glo * 0.6 + cor * 0.6 + pad * 0.4 + plk * 0.4 + uke * 0.15 + cl * 0.3, 2.0, 6500) * 0.85 + echo(sif * 0.5 + led * 0.5 + glo * 0.5, 3 * M.pas * 2) * 0.5
    mix += M.pose(K, kick(50, 130, 0.14)) * 0.7 + cl + M.sf('kit', 0, True) * 0.95 + M.pose([(M.t(14, 0), 1), (M.t(30, 0), 1)], montee(2 * 16 * M.pas)) * 0.4
    finir('vol', mix, 1.25)


# ================================================================ ÉTINCELLES : salon de nuit, ré majeur, tout en douceur
def etincelles():
    M = Morceau(88, 32, swing=0.16, graine=21)
    D, Bm, Gm7, A, Em, Fm, Bb = (['F#3', 'A3', 'C#4', 'E4'], 'D2'), (['A3', 'B3', 'D4', 'F#4'], 'B1'), (['F#3', 'B3', 'D4', 'A4'], 'G1'), (['G3', 'B3', 'C#4', 'E4'], 'A1'), (['G3', 'B3', 'D4', 'F#4'], 'E2'), (['A3', 'C#4', 'E4', 'G#4'], 'F#1'), (['A3', 'Bb3', 'D4', 'F4'], 'Bb1')
    P, Q, R_ = [D, Bm, Gm7, A], [Gm7, Fm, Em, A], [Bm, Gm7, D, A]
    G = P * 2 + Q + [Bm, Gm7, Em, A] + R_ * 2 + Q + [Gm7, Bb, D, A]
    plein = lambda b: 8 <= b < 16 or b >= 24
    for b, (ch, ba) in enumerate(G):
        r, c = nt(ba), [nt(n) for n in ch]
        for s, d, v in ((0, 5, 74), (6, 3, 56), (10, 5, 64)):
            M.note('epi', b, s, d, c, v, 0.008)
        for i, s in enumerate((2, 4, 7, 9, 12, 14)):
            M.note('gui', b, s, 2.4, c[(i * 2 + b) % 4] + 12, 58 if i % 2 else 72, 0.008)
        for s, d, o, v in ((0, 5, 0, 92), (6, 2, 7, 66), (8, 4, 0, 80), (14, 1.6, 12, 60)):
            M.note('bas', b, s, d, r + 12 + o, v, 0.006)
        M.note('pad', b, 0, 15.8, [x + 12 for x in c[1:]], 58 if plein(b) else 40)
        # étincelles : boîte à musique, au hasard du temps
        if b % 2:
            for s in (10, 11, 13, 15):
                M.note('bmu', b, s, 3, c[int(M.rnd.integers(0, 4))] + 36 - (12 if s == 10 else 0), 44 if s % 2 else 58, 0.01)
    T = [
        [(2, 2, 'F#5'), (4, 3, 'A5'), (8, 2, 'E5'), (10, 5, 'F#5')], [(2, 2, 'D5'), (4, 3, 'F#5'), (8, 6, 'B4')],
        [(2, 2, 'D5'), (4, 2, 'F#5'), (6, 4, 'A5'), (11, 4, 'B5')], [(0, 8, 'E5'), (12, 2, 'C#5'), (14, 2, 'E5')],
        [(2, 2, 'F#5'), (4, 3, 'A5'), (8, 2, 'C#6'), (10, 5, 'B5')], [(0, 3, 'A5'), (4, 2, 'F#5'), (6, 7, 'D5')],
        [(2, 2, 'E5'), (4, 2, 'F#5'), (6, 4, 'B5'), (11, 4, 'A5')], [(0, 10, 'E5')],
    ]
    U = [
        [(0, 6, 'B5'), (6, 2, 'A5'), (8, 7, 'F#5')], [(0, 6, 'C#6'), (6, 2, 'B5'), (8, 7, 'A5')], [(0, 4, 'G5'), (4, 4, 'F#5'), (8, 4, 'E5'), (12, 4, 'D5')], [(0, 6, 'E5'), (8, 3, 'A5'), (11, 5, 'C#6')],
        [(0, 6, 'D6'), (6, 2, 'C#6'), (8, 7, 'B5')], [(0, 6, 'A5'), (6, 2, 'F#5'), (8, 7, 'D5')], [(0, 4, 'G5'), (4, 4, 'B5'), (8, 8, 'F#5')], [(0, 10, 'E5')],
    ]
    for i in range(8):
        M.ligne('vib', i, T[i], 82, 0, 0.012)
        M.ligne('vib', 8 + i, U[i], 86, 0, 0.012)
        M.ligne('flu', 8 + i, U[i], 60, 0, 0.012)
        M.ligne('gui2', 16 + i, T[i], 84, -12, 0.012)
        M.ligne('vib', 24 + i, U[i], 88, 0, 0.012)
        M.ligne('bmu', 24 + i, U[i], 56, 12, 0.012)
    K, C_ = [], []
    for b in range(32):
        K += [(M.t(b, s), v) for s, v in ((0, 0.9), (7, 0.45), (10, 0.7))]
        C_ += [(M.t(b, s), 0.55) for s in (4, 12)]
        for s in range(0, 16, 2 if not plein(b) else 1):
            M.note('kit', b, s, 0.5, 42, 50 if s % 4 == 2 else 30, 0.006)
        if plein(b):
            for s in (3, 6, 11, 14):
                M.note('kit', b, s, 0.6, 70, 40, 0.006)
    M.kicks = K
    g = pompe(M, 0.28, 0.26)
    vib, epi, gui, bmu, flu = M.sf('vib', 11) * 1.7, pan(M.sf('epi', 4), -0.25) * 0.72, pan(M.sf('gui', 24), 0.4) * 0.62, pan(M.sf('bmu', 10), -0.45) * 0.62, pan(M.sf('flu', 73), 0.2) * 0.34
    gui2, pad = M.sf('gui2', 26) * 1.05, M.synth('pad', supersaw(0.012, 1700, a=0.2, d=1.5, s=0.85, r=0.3, sub=0)) * 0.12
    cl = M.pose(C_, snare(0.1, 170)) * 0.42
    mix = (epi + gui + pad) * g + vib + bmu + flu + gui2 + M.sf('bas', 32) * 0.95
    mix += reverb(vib * 0.5 + bmu * 0.9 + flu * 0.8 + epi * 0.25 + gui * 0.2 + gui2 * 0.4 + pad * 0.5 + cl * 0.35, 2.4, 5600) * 0.8 + echo(bmu * 0.7 + vib * 0.22, 3 * M.pas * 2) * 0.55
    mix += M.pose(K, kick(48, 105, 0.16, 0.12)) * 0.6 + cl + M.sf('kit', 0, True) * 0.55
    finir('etincelles', mix, 1.15)


# ================================================================ HERTZ : synthwave, la mineur, pour surfer la sinusoïde
def hertz():
    M = Morceau(120, 40, graine=17)
    Am, F, C, G, Dm, E = (['A3', 'C4', 'E4'], 'A1'), (['A3', 'C4', 'F4'], 'F1'), (['G3', 'C4', 'E4'], 'C2'), (['G3', 'B3', 'D4'], 'G1'), (['A3', 'D4', 'F4'], 'D2'), (['G#3', 'B3', 'E4'], 'E2')
    A, B, P = [Am, F, C, G], [F, G, Am, C, F, G, E, E], [Dm, Am, F, C, Dm, Am, E, E]
    SEQ = A * 2 + A * 2 + B + P + B
    plein = lambda b: 8 <= b < 24 or b >= 32
    for b, (ch, ba) in enumerate(SEQ):
        r, c = nt(ba), [nt(n) for n in ch]
        calme = 24 <= b < 32
        for s in range(0, 16, 2):
            M.note('bas', b, s, 1.5, r + (12 if s % 4 == 2 else 0), 100 if s % 4 == 0 else 84, 0.001)
        arp = [c[0], c[1], c[2], c[0] + 12, c[2], c[1], c[2], c[0] + 12]
        for s in range(16):
            M.note('arp', b, s, 0.9, arp[s % 8] + 12, (84 if s % 4 == 0 else 60) - (18 if calme else 0), 0.001)
        M.note('pad', b, 0, 15.8, [x + 12 for x in c], 72 if plein(b) else 60)
        if plein(b):
            for s in (0, 3, 6, 10):
                M.note('acc', b, s, 1.6, [x + 12 for x in c], 78 if s else 92, 0.002)
        if calme:
            M.note('clo', b, 0, 6, c[0] + 24, 74)
            M.note('clo', b, 6, 4, c[1] + 24, 60)
            M.note('clo', b, 10, 5, c[2] + 24, 66)
    T = [[(0, 3, 'E5'), (3, 3, 'A5'), (6, 2, 'B5'), (8, 6, 'C6'), (14, 2, 'B5')], [(0, 3, 'A5'), (3, 3, 'C6'), (6, 2, 'A5'), (8, 8, 'F5')], [(0, 3, 'G5'), (3, 3, 'E5'), (6, 2, 'G5'), (8, 6, 'C6'), (14, 2, 'D6')], [(0, 6, 'B5'), (6, 2, 'A5'), (8, 8, 'G5')],
         [(0, 3, 'E5'), (3, 3, 'A5'), (6, 2, 'B5'), (8, 3, 'C6'), (11, 5, 'E6')], [(0, 3, 'D6'), (3, 3, 'C6'), (6, 2, 'A5'), (8, 8, 'F5')], [(0, 3, 'E5'), (3, 3, 'G5'), (6, 2, 'C6'), (8, 8, 'B5')], [(0, 12, 'D5')]]
    U = [[(0, 6, 'C6'), (6, 2, 'D6'), (8, 8, 'E6')], [(0, 6, 'D6'), (6, 2, 'C6'), (8, 8, 'B5')], [(0, 6, 'A5'), (6, 2, 'C6'), (8, 4, 'E6'), (12, 4, 'D6')], [(0, 12, 'C6'), (12, 4, 'B5')],
         [(0, 6, 'A5'), (6, 2, 'C6'), (8, 8, 'F6')], [(0, 6, 'E6'), (6, 2, 'D6'), (8, 8, 'B5')], [(0, 3, 'G#5'), (3, 3, 'B5'), (6, 2, 'E6'), (8, 8, 'D6')], [(0, 12, 'B5')]]
    for i in range(8):
        M.ligne('lead', 8 + i, T[i], 96)
        M.ligne('lead', 16 + i, U[i], 100)
        M.ligne('lead', 32 + i, U[i], 104)
        M.ligne('lea2', 32 + i, U[i], 88, -12)
    K, SN = [], []
    for b in range(40):
        calme = 24 <= b < 32
        K += [(M.t(b, s), 1) for s in ((0, 4, 8, 12) if not calme else (0,))]
        if b >= 4 and not calme:
            SN += [(M.t(b, s), 1) for s in (4, 12)]
        if b in (7, 23, 31):
            SN += [(M.t(b, s), 0.35 + s / 26) for s in (8, 10, 12, 13, 14, 15)]
        for s in range(16):
            if b >= 4 and not calme:
                M.note('kit', b, s, 0.5, 46 if s % 4 == 2 else 42, 80 if s % 4 == 2 else 46, 0.001)
            elif calme and s % 2 == 0:
                M.note('kit', b, s, 0.5, 42, 36, 0.002)
        if b in (8, 16, 32):
            M.note('kit', b, 0, 8, 49, 100)
        if b in (15, 23, 39):
            for i, n in enumerate((50, 48, 47, 45)):
                M.note('kit', b, 12 + i, 1, n, 100)
    M.kicks = K
    g = pompe(M, 0.6, 0.22)
    lead = M.synth('lead', supersaw(0.01, 5600, d=0.5, s=0.55, r=0.14)) * 0.42
    lea2 = M.synth('lea2', supersaw(0.014, 3600, d=0.5, s=0.5)) * 0.22
    arp = pan(M.synth('arp', pluck(3600, 0.12)), 0.3) * 0.5
    acc = pan(M.synth('acc', supersaw(0.013, 3000, d=0.2, s=0.25)), -0.3) * 0.2
    pad = M.synth('pad', supersaw(0.015, 1900, a=0.12, d=1.5, s=0.85, r=0.3, sub=0)) * 0.2
    clo = M.sf('clo', 9) * 1.2
    sn = M.pose(SN, snare(0.16, 180)) * 0.7 + M.pose(SN, clap()) * 0.4
    mix = (arp + acc + pad) * g + lead + lea2 + clo + M.synth('bas', basse(1100, 0.18)) * 0.62 * pompe(M, 0.65, 0.16)
    mix += (reverb(lead * 0.4 + clo * 0.7 + sn * 0.5 + pad * 0.4 + arp * 0.25, 2.1, 6200) * 0.75 + echo(lead * 0.5 + clo * 0.5 + arp * 0.25, 3 * M.pas * 2) * 0.5) * (0.45 + 0.55 * g)
    mix += M.pose(K, kick(47, 180, 0.17)) * 0.84 + sn + M.sf('kit', 24, True) * 0.7 + M.pose([(M.t(6, 0), 1), (M.t(30, 0), 1)], montee(2 * 16 * M.pas)) * 0.5
    finir('hertz', mix, 1.35)


if __name__ == '__main__':
    T = {'survolte': survolte, 'boss': boss, 'cables': cables, 'vol': vol, 'etincelles': etincelles, 'hertz': hertz}
    for k in sys.argv[1:] or T:
        T[k]()
