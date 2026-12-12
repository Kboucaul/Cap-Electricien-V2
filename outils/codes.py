"""
Génère des codes de déblocage pour la version « vente » du Cahier.

    python3 outils/codes.py 200 ~/codes-cahier.csv

- Écrit les codes en clair dans le fichier CSV indiqué : GARDE-LE PRIVÉ,
  ne le mets jamais dans le dépôt (il est public).
- Ajoute leurs empreintes (SHA-256 tronquées) dans src/60-outils/42b_codes.js.
  L'app ne contient que ces empreintes : on ne peut pas retrouver un code en la lisant.
- Relance python3 build.py puis pousse le dépôt pour que les nouveaux codes marchent.
"""
import csv
import datetime
import hashlib
import os
import re
import secrets
import sys

ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"  # base 32 de Crockford (sans I, L, O, U)
PEPPER = "cahier-elec-v1:"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, "src", "60-outils", "42b_codes.js")


def empreinte(code12):
    return hashlib.sha256((PEPPER + code12).encode()).hexdigest()[:16]


def nouveau_code():
    c = "".join(secrets.choice(ALPHA) for _ in range(12))
    return c, f"CAP-{c[0:4]}-{c[4:8]}-{c[8:12]}"


def lire_empreintes():
    if not os.path.exists(JS):
        return []
    return re.findall(r"'([0-9a-f]{16})'", open(JS, encoding="utf-8").read())


def ecrire_empreintes(liste):
    lignes = ",\n".join(f"  '{h}'" for h in liste)
    open(JS, "w", encoding="utf-8").write(
        "/**\n * Codes de déblocage : empreintes des codes valides\n *\n"
        " * Fichier généré par outils/codes.py : ne pas modifier à la main.\n"
        " * Les codes en clair ne sont jamais dans le dépôt.\n */\n\n"
        f"const PRO_HASHES = new Set([\n{lignes}\n]);\n"
    )


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/codes-cahier.csv")
    if os.path.abspath(out).startswith(ROOT):
        sys.exit("Le fichier des codes doit être HORS du dépôt (il est public).")
    deja = lire_empreintes()
    neufs = [nouveau_code() for _ in range(n)]
    ecrire_empreintes(deja + [empreinte(c) for c, _ in neufs])
    nouveau = not os.path.exists(out)
    with open(out, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if nouveau:
            w.writerow(["code", "cree_le", "vendu_a"])
        jour = datetime.date.today().isoformat()
        for _, joli in neufs:
            w.writerow([joli, jour, ""])
    print(f"{n} codes ajoutés dans {out} ; {len(deja) + n} empreintes dans l'app.")


if __name__ == "__main__":
    main()
