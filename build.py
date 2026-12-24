"""
Construit l'application en un seul fichier HTML, en deux versions :

    python3 build.py

- index.html        : l'app complète (VENTE = false)
- vente/index.html  : la version à vendre, en mode découverte avec déblocage par code
                      (VENTE = true), avec son propre manifest pour l'écran d'accueil

- Tous les fichiers .js de src/ (sous-dossiers compris) sont assemblés dans
  l'ordre de leur NOM de fichier (00_…, 10_…, 30a_…, 99_…), quel que soit le
  dossier. Le préfixe numérique fixe donc l'ordre de chargement.
- src/styles/*.css est inséré dans la balise <style>.
- Le résultat ne dépend d'aucun outil : pas de bundler, pas de dépendance.
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def js_files():
    files = glob.glob(os.path.join(SRC, "**", "*.js"), recursive=True)
    names = [os.path.basename(f) for f in files]
    doubles = {n for n in names if names.count(n) > 1}
    if doubles:
        sys.exit(f"Noms de fichiers en double (l'ordre serait ambigu) : {sorted(doubles)}")
    return sorted(files, key=os.path.basename)


def audio_dispo():
    return ' '.join(sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(ROOT, 'audio', '*.mp3'))))


def bundle_js(vente):
    parts = [f"// Version de l'app : false = complète, true = découverte + code de déblocage\nconst VENTE = {'true' if vente else 'false'};\n// Voix enregistrées présentes dans audio/ (empreintes, voir outils/voix.py)\nconst AUDIO_DISPO = new Set('{audio_dispo()}'.split(' '));"]
    for f in js_files():
        rel = os.path.relpath(f, ROOT).replace(os.sep, "/")
        parts.append(f"// ─── {rel} ───\n{read(f)}")
    return "\n".join(parts)


def bundle_css():
    files = sorted(glob.glob(os.path.join(SRC, "styles", "*.css")))
    return "\n".join(read(f) for f in files)


HTML = """<!DOCTYPE html>
<!-- © 2026 Kévin Boucault. Tous droits réservés. Reproduction ou réutilisation interdites sans autorisation écrite. -->
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cahier de l'apprentissage · Électricien</title>
<link rel="apple-touch-icon" href="__P__apple-touch-icon.png?v=3">
<link rel="icon" type="image/png" sizes="192x192" href="__P__icon-192.png?v=3">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Cahier élec">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#eef1f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d1326" media="(prefers-color-scheme: dark)">
<meta name="description" content="Cahier de l'apprentissage pour réviser le CAP Électricien : cours courts, mini-jeux, ateliers de câblage et de tableau simulés, diagnostic express, NF C 15-100 en 3D, Ascension de 10 000 questions et examen blanc.">
<link rel="preload" href="__P__fonts/nunito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="__P__fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<style>
__CSS__
</style>
</head>
<body>
<div id="intro" aria-hidden="true"><div class="bk"><div class="bk-in">
<div class="bk-r"><div class="bk-lines"></div><b>Cahier de l'apprentissage</b><i>Électricien · CAP</i><svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></div>
<div class="bk-p" style="--d:4"><div class="f"><div class="bk-lines"></div><em>Les protections</em><svg viewBox="0 0 120 60"><path d="M6 30h22m20 0h66M28 22h20v16H28z" fill="none" stroke="#2457c5" stroke-width="3"/><path d="M60 14l-8 16h10l-6 16" fill="none" stroke="#e65100" stroke-width="3"/></svg></div><div class="b"><div class="bk-lines"></div></div></div>
<div class="bk-p" style="--d:3"><div class="f"><div class="bk-lines"></div><em>P = U × I</em><svg viewBox="0 0 120 60"><circle cx="60" cy="30" r="18" fill="#fff59d" stroke="#1d2b4f" stroke-width="3"/><path d="M47 17l26 26M73 17L47 43" stroke="#1d2b4f" stroke-width="3"/></svg></div><div class="b"><div class="bk-lines"></div></div></div>
<div class="bk-p" style="--d:2"><div class="f"><div class="bk-lines"></div><em>U = R × I</em><svg viewBox="0 0 120 60"><path d="M6 30h30l6-10 12 20 12-20 12 20 6-10h30" fill="none" stroke="#d23a3a" stroke-width="3"/></svg></div><div class="b"><div class="bk-lines"></div></div></div>
<div class="bk-p" style="--d:1"><div class="f"><div class="bk-lines"></div><em>Mes révisions</em><svg viewBox="0 0 120 60"><path d="M10 48c20-30 40 10 60-18s30-8 40-14" fill="none" stroke="#1f8a4c" stroke-width="3"/></svg></div><div class="b"><div class="bk-lines"></div></div></div>
<div class="bk-c"><div class="f"><svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg><b>Cahier de l'apprentissage</b><i>Électricien</i></div><div class="b"></div></div>
</div></div></div>
<header class="top"><div class="wrap"><button class="logo" id="logo" aria-label="Accueil"><b><svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" fill="#1d2f6b"/><path d="M126 214v90M256 134v90M386 54v90" stroke="#e08d49" stroke-width="42" stroke-linecap="round"/><path d="M74 318q0-34 34-34h36q34 0 34 34v200H74z" fill="#b0602f"/><path d="M204 238q0-34 34-34h36q34 0 34 34v280H204z" fill="#3a90ff"/><path d="M334 158q0-34 34-34h36q34 0 34 34v360H334z" fill="#2bb052"/><path d="M334 236l104-49v52l-104 49zM334 340l104-49v52l-104 49zM334 444l104-49v52l-104 49z" fill="#ffd62e"/></svg></b><span class="lt1">Cahier de l'apprentissage</span><span class="lt2">Cahier élec</span></button><div class="stats" id="stats"></div></div></header>
<main id="app"><div class="wrap"><p style="margin-top:40px;font-weight:800">Chargement du cahier…</p></div></main>
<script>
__JS__
document.getElementById('logo').onclick = () => go(home);
</script>
</body>
</html>
"""


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def main():
    css = bundle_css()
    for vente in (False, True):
        prefix = "../" if vente else ""
        html = HTML.replace("__CSS__", css).replace("__P__", prefix).replace("__JS__", bundle_js(vente))
        out = os.path.join(ROOT, "vente", "index.html") if vente else os.path.join(ROOT, "index.html")
        write(out, html)
        print(f"{os.path.relpath(out, ROOT)} : {len(html) // 1024} Ko")
    # manifest de la version vente : s'installe et s'ouvre sur vente/, icônes de la racine
    man = json.load(open(os.path.join(ROOT, "manifest.webmanifest"), encoding="utf-8"))
    man["start_url"] = "./"
    man["scope"] = "./"
    man["icons"] = [{**i, "src": "../" + i["src"]} for i in man["icons"]]
    write(os.path.join(ROOT, "vente", "manifest.webmanifest"), json.dumps(man, ensure_ascii=False, indent=2) + "\n")
    print(f"{len(js_files())} fichiers JS")


if __name__ == "__main__":
    main()
