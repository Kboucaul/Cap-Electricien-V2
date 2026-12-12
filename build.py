import glob, os
d = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(d, 'src/style.css'), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(d, 'src/*.js'))))
html = f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cahier de l'apprentissage · Électricien</title>
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Cahier élec">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#ffcf1a">
<meta name="claude:search" content="Cahier de l'apprentissage pour réviser le CAP Électricien : cours courts et mini-jeux (QCM, vrai-faux, textes à trous, relier, mots croisés, mots mêlés, mot mystère, memory, trouver l'erreur, remettre dans l'ordre, trier), symboles à reconnaître et à dessiner, atelier de câblage virtuel avec simulation, calculs générés à l'infini, fiches mémo et examen blanc chronométré. Page aux couleurs d'un cahier d'écolier à lignes Seyès, jaune électrique et encre bleue.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<header class="top"><div class="wrap"><button class="logo" id="logo" aria-label="Accueil"><b><svg viewBox="0 0 24 24" width="20" height="20" fill="#1d2b4f"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></b><span class="lt1">Cahier de l'apprentissage</span><span class="lt2">Cahier élec</span></button><div class="stats" id="stats"></div></div></header>
<main id="app"><div class="wrap"><p style="margin-top:40px;font-weight:800">Chargement du cahier…</p></div></main>
<script>
{js}
document.getElementById('logo').onclick = () => go(home);
</script>
</body>
</html>
'''
open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(html)
print(len(html))
