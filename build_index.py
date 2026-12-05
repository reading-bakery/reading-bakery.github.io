import glob
import json
from bs4 import BeautifulSoup

AUSGESCHLOSSENE_DATEIEN = {
    "index.html",
    "kochen.html",
    "backen.html",
    "dessert.html",
    "salat.html",
    "suppe_eintopf.html",
    "ofen.html",
    "pasta_reis.html",
}

rezepte = []

for pfad in sorted(glob.glob("*.html")):
    if pfad in AUSGESCHLOSSENE_DATEIEN:
        continue

    with open(pfad, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    zutaten_tags = soup.select(".zutat-item")
    if not zutaten_tags:
        continue

    titel_tag = soup.select_one(".rezept-name") or soup.find("title")
    bild_tag = soup.select_one(".foodimg")
    bild_src = (
        bild_tag["src"].strip().lstrip("/")
        if bild_tag and bild_tag.has_attr("src")
        else ""
    )

    rezepte.append(
        {
            "titel": titel_tag.get_text(strip=True) if titel_tag else pfad,
            "url": pfad,
            "bild": bild_src,
            "zutaten": [z.get_text(strip=True) for z in zutaten_tags],
        }
    )

with open("rezepte-index.json", "w", encoding="utf-8") as out:
    json.dump(rezepte, out, ensure_ascii=False, indent=2)

print(f"{len(rezepte)} Rezepte in rezepte-index.json gespeichert.")