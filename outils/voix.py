#!/usr/bin/env python3
"""Voix enregistrées : un MP3 par texte dans audio/, nommé par l'empreinte du texte affiché.

    pip install sherpa-onnx soundfile num2words
    VOIX=dossier du modèle sherpa-onnx-supertonic-3-tts-int8 (Supertone, licence OpenRAIL-M, usage commercial permis)
    OREILLE=dossier du modèle sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8 (facultatif : chaque phrase est réécoutée,
            et redite tant qu'elle n'est pas comprise mot pour mot)
    node outils/voix_textes.js > textes.json && python3 outils/voix.py textes.json && python3 build.py

Les fichiers déjà présents sont gardés, ceux dont le texte n'existe plus sont supprimés.
Le narrateur dit les cours et les réponses, une voix de femme pose les questions du jury,
les clients des interventions filmées ont chacun la leur.
"""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('SORTIE') or os.path.join(ROOT, 'audio')
# voix 0 à 4 : femmes, 5 à 9 : hommes
VOIX = {'cours': 5, 'jury': 0, 'c2': 2, 'c3': 3, 'c4': 4, 'c7': 7, 'c8': 8, 'c9': 9,
        # les personnages de « Ma boîte »
        'morel': 4, 'sofiane': 6, 'lou': 3, 'vasseur': 9, 'sanchez': 2, 'marin': 7, 'delmas': 7, 'kaba': 0, 'nadia': 1, 'rey': 8, 'mathis': 8}
DEBIT = {'morel': 0.97, 'lou': 1.05, 'sanchez': 0.92, 'vasseur': 0.98, 'mathis': 1.04}  # chacun son rythme
LET = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', "a|bé|cé|dé|e|effe|gé|hache|i|ji|ka|elle|emme|enne|o|pé|cu|erre|esse|té|u|vé|double vé|ixe|i grec|zède".split('|')))
MOTS = {'VAT': 'V A T', 'VMC': 'V M C', 'PAF': 'paf', 'AUTO': 'auto', 'TV': 'T V', 'IP': 'I P', 'COP': 'cope', 'LED': 'lède', 'CAP': 'cap', 'SMS': 'S M S', 'IRVE': 'I R V E', 'DCL': 'dé-cé-elle', 'PER': 'père', 'BR': 'B R', 'BS': 'B S', 'AC': 'A C', 'OL': 'O L', 'PLS': 'P L S', 'DC': 'D C'}
UNITES = (('kVA', 'kilovoltampère'), ('kWh', 'kilowattheure'), ('Wh', 'wattheure'), ('kW', 'kilowatt'), ('kWc', 'kilowatt-crête'), ('kA', 'kiloampère'), ('kV', 'kilovolt'), ('kN', 'kilonewton'), ('mA', 'milliampère'), ('ms', 'milliseconde'), ('mm²', 'millimètre carré'), ('m²', 'mètre carré'), ('cm²', 'centimètre carré'), ('m³', 'mètre cube'), ('cm', 'centimètre'), ('mm', 'millimètre'), ('km', 'kilomètre'), ('MΩ', 'mégohm'), ('kΩ', 'kiloohm'), ('Ω', 'ohm'), ('Hz', 'hertz'), ('lm', 'lumen'), ('dB', 'décibel'), ('kg', 'kilo'), ('A', 'ampère'), ('V', 'volt'), ('W', 'watt'), ('m', 'mètre'), ('s', 'seconde'), ('h', 'heure'))


def cle(t):
    h = 0x811C9DC5
    for b in t.encode():
        h = ((h ^ b) * 0x01000193) & 0xFFFFFFFF
    return f'{h:08x}'


def nombre(s):
    from num2words import num2words

    return num2words(int(s), lang='fr')


def dire(t, epelle=False):
    """Le texte tel qu'il doit être prononcé. epelle : sigles écrits en toutes lettres."""
    t = re.sub(r'[«»*"()]', ' ', t.replace('(client)', '')).replace('…', '. ').replace('\u202f', ' ').replace('\xa0', ' ').replace('’', "'")
    t = re.sub(r'(?<=\d) (?=\d{3}(?!\d))', '', t)
    t = re.sub(r"\b(un|cet|chaque|l'|d') ?EPI\b", r'\1 équipement de protection', t)
    t = re.sub(r'\bEPI\b', 'équipements de protection', t)
    t = re.sub(r'NF C 15-100', 'N F C quinze cent', t)
    t = re.sub(r'\b(\d)G(\d)', r'\1 gé \2', t)
    t = t.replace('IΔn', 'i delta aine').replace('newtons-mètres', 'newtons mètres')
    t = re.sub(r'\bRJ45\b', 'erre ji quarante-cinq', t)
    t = re.sub(r'\b[Tt]ype (A|B|F|C|D)\b', lambda m: f'type {m[1]}', t)

    def unite(m, u):
        pl = float(m[1].replace(',', '.')) >= 2 and u != 'hertz'
        return f"{m[1]} {' '.join(w + 's' for w in u.split(' ')) if pl else u}"

    for a, b in UNITES:
        t = re.sub(r'(?<![A-Za-z\d,])(\d+(?:,\d+)?) ?' + a + r"(?![\w²³'])", lambda m: unite(m, b), t)
    t = re.sub(r'(\d+),5 (m[èi]\w+ carrés?)', r'\1 \2 et demi', t)
    t = re.sub(r'(\d+),(0*)(\d+)', lambda m: f"{m[1]} virgule {'zéro ' * len(m[2])}{m[3]}", t)
    t = re.sub(r'\b(\d+)/(\d+)/(\d+)\b', r'\1, \2, \3', t)
    t = re.sub(r'\b(\d{1,2})-(\d{1,2})\b', r'\1 \2', t)
    t = t.replace('%', ' pour cent').replace('×', ' fois ').replace('÷', ' divisé par ').replace('=', ' égale ').replace('€', ' euros').replace('/', ', ').replace('→', ',').replace('°C', ' degrés').replace('°', ' degrés').replace('+', ' plus ').replace('²', ' au carré')

    def sigle(m):
        s = m[0]
        if s in MOTS:
            return MOTS[s]
        if re.fullmatch('[IVX]+', s) and s not in 'I V X':
            return {'II': 'deux', 'III': 'trois', 'IV': 'quatre'}.get(s, s)
        p = re.findall(r'[A-Z]+|\d+', s)
        if len(p) == 1 and not epelle:
            return s
        return ' '.join(c if c.isdigit() else ' '.join(LET[x] for x in c) if epelle else ' '.join(c) for c in p)

    t = re.sub(r"\b(?:[A-Z]{2,}\d*[A-Z]?|[A-Z]\d+[A-Z]?)\b", sigle, t)
    t = re.sub(r'\b0(\d)\b', r'zéro \1', t)
    t = re.sub(r'\d+', lambda m: nombre(m[0]), t)
    t = re.sub(r'\bun (heure|seconde|milliseconde)s?\b', r'une \1', t)
    t = re.sub(r'\bde un\b', "d'un", t)
    t = re.sub(r'\bsens\b', 'sense', t)  # sinon le s final est avalé
    t = re.sub(r'\s+([.,])', r'\1', re.sub(r'\s+', ' ', t)).strip()
    return re.sub(r'(^|[.!?] )([a-zà-ÿ])', lambda m: m[1] + m[2].upper(), t)


def plat(t):
    """Forme de comparaison entre ce qui est écrit et ce qui est entendu."""
    t = dire(t, True).lower()
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c))
    t = re.sub(r'[^a-z ]', ' ', t).replace('ph', 'f')
    return ' '.join(re.sub(r'(ent|es|s|e|x|t)$', '', w) if len(w) > 3 else w for w in t.split())


def ecart(a, b):
    a, b = plat(a).replace(' ', ''), plat(b).replace(' ', '')
    return 1 - difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()


def moteurs():
    import sherpa_onnx as so

    D, P = os.environ['VOIX'].rstrip('/') + '/', os.environ.get('OREILLE')
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D + 'duration_predictor.int8.onnx', text_encoder=D + 'text_encoder.int8.onnx', vector_estimator=D + 'vector_estimator.int8.onnx', vocoder=D + 'vocoder.int8.onnx', tts_json=D + 'tts.json', unicode_indexer=D + 'unicode_indexer.bin', voice_style=D + 'voice.bin'), num_threads=int(os.environ.get('FILS', 2)), provider='cpu')))

    def parle(t, sid, vit=1.0, pas=10):
        g = so.GenerationConfig()
        g.sid, g.speed, g.num_steps, g.extra = sid, vit, pas, {'lang': 'fr'}
        a = tts.generate(t, g)
        return np.array(a.samples, dtype='f4'), a.sample_rate

    if not P:
        return parle, None
    P = P.rstrip('/') + '/'
    rec = so.OfflineRecognizer.from_transducer(encoder=P + 'encoder.int8.onnx', decoder=P + 'decoder.int8.onnx', joiner=P + 'joiner.int8.onnx', tokens=P + 'tokens.txt', model_type='nemo_transducer', num_threads=int(os.environ.get('FILS', 2)))

    def ecoute(a, sr):
        s = rec.create_stream()
        s.accept_waveform(sr, a)
        rec.decode_stream(s)
        return s.result.text

    return parle, ecoute


if __name__ == '__main__':
    T = json.load(open(sys.argv[1]))
    if '--voir' in sys.argv:
        for q in T:
            print(dire(q['t']))
        sys.exit()
    os.makedirs(OUT, exist_ok=True)
    vus = {cle(q['t']) for q in T}
    assert len(vus) == len(T), 'deux textes ont la même empreinte'
    if '--garde' not in sys.argv:
        for f in os.listdir(OUT):
            if f[:-4] not in vus:
                os.remove(os.path.join(OUT, f))
    parle, ecoute = moteurs()
    for i, q in enumerate(T):
        t = q['t']
        f = os.path.join(OUT, cle(t) + '.mp3')
        if os.path.exists(f):
            continue
        best = None
        for e in range(6 if ecoute else 1):
            d = dire(t, e % 2 == 1)
            vit = [1.0, 1.0, 0.96, 0.96, 1.03, 0.93][e] * DEBIT.get(q['v'], 1)
            a, sr = parle(d, VOIX[q['v']], vit)
            debit = len(d) * sr / len(a)
            if debit > 18:  # une phrase courte sort parfois trop vite
                a, sr = parle(d, VOIX[q['v']], vit * max(0.72, 16.5 / debit))
            m = ecoute(a, sr) if ecoute else t
            k = ecart(t, m)
            if best is None or k < best[0]:
                best = (k, a, m)
            if k < 0.035:
                break
        k, a, m = best
        ec = np.where(np.abs(a) > 0.008)[0]
        a = a[max(0, ec[0] - 1600): ec[-1] + 5000]
        p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'highpass=f=60,loudnorm=I=-17:TP=-2:LRA=9', '-ar', '32000', '-c:a', 'libmp3lame', '-b:a', '48k', '-map_metadata', '-1', f + '.tmp.mp3'], stdin=subprocess.PIPE)
        p.communicate(a.astype('<f4').tobytes())
        os.replace(f + '.tmp.mp3', f)
        print(i, f'{k:.3f}', e + 1, f'{len(a) / sr:.1f}s', t[:60] if k < 0.05 else f'{t}\n      ENTENDU : {m}', flush=True)
