import glob, os
d = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(d, 'src/style.css'), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(d, 'src/*.js'))))
html = f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cahier de l'électricien</title>
<meta name="claude:search" content="Application de révision du CAP Électricien façon cahier de vacances : cours courts et mini-jeux (QCM, vrai-faux, textes à trous, relier, mots croisés, mots mêlés, mot mystère, memory, trouver l'erreur, remettre dans l'ordre, trier), symboles à reconnaître et à dessiner, atelier de câblage virtuel avec simulation, calculs générés à l'infini, fiches mémo et examen blanc chronométré. Page aux couleurs d'un cahier d'écolier à lignes Seyès, jaune électrique et encre bleue.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
<style>
{css}
</style>
</head>
<body>
<header class="top"><div class="wrap"><button class="logo" id="logo" aria-label="Accueil"><b><svg viewBox="0 0 24 24" width="20" height="20" fill="#1d2b4f"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></b><span class="lt1">Cahier de l'électricien</span><span class="lt2">Cahier élec</span></button><div class="stats" id="stats"></div></div></header>
<main id="app"><div class="wrap"><p style="margin-top:40px;font-weight:800">Chargement du cahier…</p></div></main>
<script>
{js}
document.getElementById('logo').onclick = () => go(home);
</script>
</body>
</html>
'''
open(os.path.join(d, 'cahier-electricien.html'), 'w', encoding='utf-8').write(html)
print(len(html))
