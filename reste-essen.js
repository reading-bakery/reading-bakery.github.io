let REZEPTE_RESTE = [];

fetch("./rezepte-index.json")
    .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
    })
    .then((daten) => {
        REZEPTE_RESTE = daten;
    })
    .catch((err) => {
        console.error("Rezept-Index konnte nicht geladen werden:", err);
    });

function normalisiereText(text) {
    return text
        .toLowerCase()
        .replace(/[äöüß]/g, (zeichen) => {
            const map = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
            return map[zeichen] || zeichen;
        })
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function parseZutatenEingabe(eingabe) {
    return eingabe
        .split(/[,;\n]+/)
        .map((teil) => normalisiereText(teil))
        .filter((teil) => teil.length >= 2);
}

function findePassendeRezepte(eingabe) {
    const suchZutaten = parseZutatenEingabe(eingabe);
    if (suchZutaten.length === 0) return [];

    return REZEPTE_RESTE
        .map((rezept) => {
            const zutatenNormalisiert = (rezept.zutaten || []).map((z) =>
                normalisiereText(z)
            );

            const treffer = suchZutaten.filter((suchZutat) =>
                zutatenNormalisiert.some((zutatText) => zutatText.includes(suchZutat))
            );

            return {
                ...rezept,
                treffer,
                trefferAnzahl: treffer.length,
            };
        })
        .filter((eintrag) => eintrag.trefferAnzahl > 0)
        .sort((a, b) => b.trefferAnzahl - a.trefferAnzahl);
}

function zeigeResteErgebnisse(trefferListe, eingabe) {
    const container = document.getElementById("reste-results");
    if (!container) return;

    const suchZutaten = parseZutatenEingabe(eingabe);
    if (suchZutaten.length === 0) {
        container.innerHTML = `<p class="reste-hinweis">Bitte gib mindestens eine Zutat ein.</p>`;
        return;
    }

    if (trefferListe.length === 0) {
        container.innerHTML = `<p class="reste-hinweis">Keine passenden Rezepte gefunden.</p>`;
        return;
    }

    container.innerHTML = trefferListe
        .map((rezept) => {
            const bildPfad = rezept.bild ? rezept.bild.replace(/^\/+/, "") : "";
            const trefferText = rezept.treffer.join(", ");
            return `
                <article class="card reste-card">
                    <a href="${rezept.url}" class="reste-link">
                        ${bildPfad ? `<img src="${bildPfad}" alt="${rezept.titel}" class="foodimg">` : ""}
                        <h3>${rezept.titel}</h3>
                        <p class="reste-treffer">Zutat(en): ${trefferText}</p>
                    </a>
                </article>
            `;
        })
        .join("");
}

document.addEventListener("DOMContentLoaded", () => {
    const toggleBox = document.querySelector(".box-fundgrube");
    const panel = document.getElementById("reste-panel");
    const mealprepPanel = document.getElementById("mealprep-panel");
    const input = document.getElementById("reste-input");
    const searchBtn = document.getElementById("reste-suchen-btn");

    if (toggleBox && panel) {
        toggleBox.addEventListener("click", () => {
            const sollOeffnen = panel.hasAttribute("hidden");
            if (sollOeffnen) {
                mealprepPanel?.setAttribute("hidden", "");
                panel.removeAttribute("hidden");
                input?.focus();
            } else {
                panel.setAttribute("hidden", "");
            }
        });
    }

    const ausfuehren = () => {
        if (!input) return;
        const treffer = findePassendeRezepte(input.value);
        zeigeResteErgebnisse(treffer, input.value);
    };

    searchBtn?.addEventListener("click", ausfuehren);
    input?.addEventListener("input", ausfuehren);
    input?.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            ausfuehren();
        }
    });
});
