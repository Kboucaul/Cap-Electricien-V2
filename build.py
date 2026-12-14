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


def bundle_js(vente):
    parts = [f"// Version de l'app : false = complète, true = découverte + code de déblocage\nconst VENTE = {'true' if vente else 'false'};"]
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
<link rel="apple-touch-icon" href="__P__apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="__P__icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Cahier élec">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#ffcf1a">
<meta name="description" content="Cahier de l'apprentissage pour réviser le CAP Électricien : cours courts, mini-jeux, ateliers de câblage et de tableau simulés, diagnostic express, NF C 15-100 en 3D, Ascension de 10 000 questions et examen blanc.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<header class="top"><div class="wrap"><button class="logo" id="logo" aria-label="Accueil"><b><svg viewBox="0 0 24 24" width="20" height="20" fill="#1d2b4f"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></b><span class="lt1">Cahier de l'apprentissage</span><span class="lt2">Cahier élec</span></button><div class="stats" id="stats"></div></div></header>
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
        html = HTML.replace("__P__", prefix).replace("__CSS__", css).replace("__JS__", bundle_js(vente))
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
