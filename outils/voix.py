#!/usr/bin/env python3
"""Voix enregistrées : un MP3 par texte dans audio/, nommé par l'empreinte du texte affiché.

    pip install kokoro-onnx soundfile        (modèle Kokoro-82M, licence Apache 2.0, voix française « ff_siwis »)
    KOKORO=dossier contenant kokoro.onnx et voices.bin
    node outils/voix_textes.js > textes.json && python3 outils/voix.py textes.json && python3 build.py

Les fichiers déjà présents sont gardés, ceux dont le texte n'existe plus sont supprimés.
"""
import json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio')
LET = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', "a|bé|cé|dé|e|effe|gé|hache|i|ji|ka|elle|emme|enne|o|pé|cu|erre|esse|té|u|vé|double vé|ixe|i grec|zède".split('|')))
MOTS = {'LED': 'lède', 'COP': 'cope', 'CAP': 'cap', 'II': 'deux', 'EPI': 'e pé i', 'SMS': 'esse emme esse'}


def cle(t):
    h = 0x811C9DC5
    for b in t.encode():
        h = ((h ^ b) * 0x01000193) & 0xFFFFFFFF
    return f'{h:08x}'


def dire(t):
    """Le texte tel qu'il doit être prononcé."""
    t = re.sub(r'[«»*"()]', ' ', t.replace('(client)', '')).replace('…', '...').replace('\u202f', ' ').replace('\xa0', ' ')
    t = re.sub(r'(?<=\d) (?=\d{3}(?!\d))', '', t)
    t = re.sub(r'NF C 15-100', 'enne effe cé quinze cent', t)
    t = re.sub(r'(\d+),0(\d)\b', r'\1 virgule zéro \2', t)
    t = re.sub(r'(\d+),(\d+)', lambda m: f'{m[1]} virgule {int(m[2])}', t)
    t = re.sub(r'\b(\d+)/(\d+)/(\d+)\b', r'\1, \2, \3', t)
    t = re.sub(r'\b(\d{1,2})-(\d{1,2})\b', r'\1 \2', t)
    for a, b in (('kWh', 'kilowattheures'), ('kW', 'kilowatts'), ('mA', 'milliampères'), ('mm²', 'millimètres carrés'), ('m²', 'mètres carrés'), ('cm', 'centimètres'), ('mm', 'millimètres'), ('MΩ', 'mégohms'), ('Ω', 'ohms'), ('Hz', 'hertz'), ('A', 'ampères'), ('V', 'volts'), ('W', 'watts'), ('m', 'mètres')):
        t = re.sub(r'(?<=\d) ?' + a + r'(?![\w²])', ' ' + b, t)
    t = t.replace('%', ' pour cent').replace('×', ' fois ').replace('÷', ' divisé par ').replace('=', ' égale ').replace('€', ' euros').replace('/', ', ').replace('→', ',')
    t = re.sub(r'(\d+) virgule 5 mètres carrés', r'\1 mètres carrés et demi', t)

    def sigle(m):
        s = m[0]
        if s in MOTS:
            return MOTS[s]
        return ' '.join(LET.get(c, c) if not c.isdigit() else c for c in re.findall(r'[A-Z]|\d+', s))

    t = re.sub(r"\b(?:[A-Z]{2,}\d*[A-Z]?|[A-Z]\d+[A-Z]?)\b", sigle, t)
    return re.sub(r'\s+([.,])', r'\1', re.sub(r'\s+', ' ', t)).strip()


if __name__ == '__main__':
    T = json.load(open(sys.argv[1]))
    if '--voir' in sys.argv:
        for t in T:
            d = dire(t)
            if d != t:
                print(d)
        sys.exit()
    from kokoro_onnx import Kokoro

    K = os.environ.get('KOKORO', '.')
    tts = Kokoro(f'{K}/kokoro.onnx', f'{K}/voices.bin')
    os.makedirs(OUT, exist_ok=True)
    vus = {cle(t) for t in T}
    assert len(vus) == len(T), 'deux textes ont la même empreinte'
    for f in os.listdir(OUT):
        if f[:-4] not in vus:
            os.remove(os.path.join(OUT, f))
    for i, t in enumerate(T):
        f = os.path.join(OUT, cle(t) + '.mp3')
        if os.path.exists(f):
            continue
        a, sr = tts.create(dire(t), voice='ff_siwis', speed=0.88, lang='fr-fr')
        ec = np.where(np.abs(a) > 0.01)[0]
        a = a[max(0, ec[0] - 900): ec[-1] + 2600]
        p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'highpass=f=70,loudnorm=I=-17:TP=-2:LRA=9', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', f + '.tmp.mp3'], stdin=subprocess.PIPE)
        p.communicate(a.astype('<f4').tobytes())
        os.replace(f + '.tmp.mp3', f)
        print(i, f'{len(a) / sr:.1f}s', round(len(t) / (len(a) / sr), 1), t[:50], flush=True)
