let ALLE_HAUPTGERICHTE = [];
let AKTUELLER_PLAN = [];

const WOCHENTAGE = ["Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5", "Tag 6", "Tag 7"];

// Zutaten, die klar auf Kuchen, Kekse oder süße Desserts hinweisen
const DESSERT_KEYWORDS = [
    "backpulver",
    "vanillezucker",
    "vanillinzucker",
    "vanillepudding",
    "schokoladenpudding",
    "puderzucker",
    "kuvertuere",
    "zartbitterschokolade",
    "schokoraspeln",
    "schokoflocken",
    "loeffelbiskuits",
    "mascarpone",
    "sahnesteif",
    "gelierzucker",
    "tortenguss",
    "marzipan",
    "nutella",
    "kakaopulver",
    "backkakao",
    "windbeutel",
    "rote gruetze"
];

// Schlüsselwörter für Fleisch / Fisch
const FLEISCH_KEYWORDS = [
    "hackfleisch",
    "rinderhack",
    "haehnchen",
    "huehner",
    "pute",
    "schinken",
    "speck",
    "bacon",
    "wuerstchen",
    "knackwuerste",
    "mettenden",
    "cabanossi",
    "fleischwurst",
    "gulasch",
    "fleischbruehe",
    "filetfleisch",
    "lachs",
    "kabeljau",
    "garnelen",
    "fischsauce"
];

// Schlüsselwörter für ausgewogene Bausteine
const GEMUESE_KEYWORDS = [
    "tomate", "paprika", "zucchini", "brokkoli", "spinat", "karotte", "moehre",
    "blumenkohl", "kohl", "wirsing", "rosenkohl", "gruenkohl", "aubergine",
    "kuerbis", "champignon", "pilz", "lauch", "porree", "sellerie", "fenchel",
    "spargel", "gurke", "rote bete", "pak choi", "erbsen", "zwiebel"
];

const BALLASTSTOFF_EIWEISS_KEYWORDS = [
    "linsen", "kichererbsen", "bohnen", "tofu", "quinoa", "bulgur",
    "vollkorn", "haferflocken", "feta", "schafskaese", "kaese", "mozzarella",
    "parmesan", "paneer", "halloumi", "ei", "eier", "joghurt", "quark",
    "lachs", "kabeljau", "garnelen", "haehnchen", "pute", "hackfleisch"
];

const SAETTIGUNG_KEYWORDS = [
    "kartoffel", "suesskartoffel", "reis", "risottoreis", "nudeln", "pasta",
    "spaghetti", "tagliatelle", "fettuccine", "gnocchi", "tortellini",
    "tortelloni", "cannelloni", "lasagne", "couscous", "bulgur", "quinoa", "brot"
];

function normText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[äöüß]/g, (c) => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" }[c] || c))
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function analysiereRezept(rezept) {
    const zutaten = rezept.zutaten || [];
    if (zutaten.length === 0 || zutaten.includes("???")) {
        return null;
    }

    const titelNorm = normText(rezept.titel);
    const zutatenNorm = zutaten.map(normText);
    const gesamtText = [titelNorm, ...zutatenNorm].join(" ");

    // Backen & Desserts für den Meal-Prep-Planer ausschließen
    const istDessert = DESSERT_KEYWORDS.some((kw) => gesamtText.includes(kw)) ||
        titelNorm.includes("kuchen") ||
        titelNorm.includes("torte") ||
        titelNorm.includes("kekse") ||
        titelNorm.includes("waffeln") ||
        titelNorm.includes("tiramisu") ||
        titelNorm.includes("muffins");

    if (istDessert) return null;

    // Prüfen, ob echte Fleisch-/Fischzutaten vorkommen (und nicht nur als "Veggie-Hack" / "Alternative")
    const hatFleisch = zutatenNorm.some((zeile) => {
        const ohneAlternative = zeile.split(/\boder\b|\balternativ\b|\balternative\b|\bbzw\b/)[0];
        if (ohneAlternative.includes("veggie") || ohneAlternative.includes("pflanzlich")) {
            return false;
        }
        return FLEISCH_KEYWORDS.some((kw) => ohneAlternative.includes(kw));
    });

    const gemueseTreffer = GEMUESE_KEYWORDS.filter((kw) => gesamtText.includes(kw)).length;
    const eiweissBallastTreffer = BALLASTSTOFF_EIWEISS_KEYWORDS.filter((kw) => gesamtText.includes(kw)).length;
    const saettigungTreffer = SAETTIGUNG_KEYWORDS.filter((kw) => gesamtText.includes(kw)).length;

    const badges = [];
    badges.push(hatFleisch ? "Mit Fleisch/Fisch" : "Veggie");
    if (gemueseTreffer >= 2) badges.push("Gemüsereich");
    if (eiweissBallastTreffer >= 1) badges.push("Protein & Ballaststoffe");
    if (saettigungTreffer >= 1) badges.push("Sättigend");

    return {
        ...rezept,
        hatFleisch,
        gemueseTreffer,
        eiweissBallastTreffer,
        saettigungTreffer,
        badges
    };
}

function bewerteWochenplan(auswahl) {
    let punkte = 0;
    const genutzteTitel = new Set();

    auswahl.forEach((rezept) => {
        if (genutzteTitel.has(rezept.titel)) {
            punkte -= 50; // Doppelte Rezepte stark abwerten
        }
        genutzteTitel.add(rezept.titel);

        punkte += Math.min(rezept.gemueseTreffer, 4) * 2;
        punkte += Math.min(rezept.eiweissBallastTreffer, 3) * 2;
        punkte += rezept.saettigungTreffer > 0 ? 3 : 0;
    });

    // Abwechslung bei Fleisch vs. Veggie im Modus "alle" belohnen
    const anzahlFleisch = auswahl.filter((r) => r.hatFleisch).length;
    const anzahlVeggie = auswahl.length - anzahlFleisch;
    if (anzahlFleisch > 0 && anzahlVeggie > 0) {
        punkte += 6;
    }

    return punkte;
}

function zieheZufaelligeAuswahl(pool, anzahl) {
    const kopie = [...pool];
    for (let i = kopie.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
    }
    return kopie.slice(0, Math.min(anzahl, kopie.length));
}

function erstelleBestenPlan(tage, modus) {
    const gefiltert = ALLE_HAUPTGERICHTE.filter((r) => {
        if (modus === "veggie") return !r.hatFleisch;
        if (modus === "fleisch") return r.hatFleisch;
        return true;
    });

    if (gefiltert.length === 0) return [];

    // 40 zufällige Kombinationen testen und die ausgewogenste wählen
    let besterPlan = [];
    let besterScore = -Infinity;

    for (let versuch = 0; versuch < 40; versuch++) {
        const kandidat = zieheZufaelligeAuswahl(gefiltert, tage);
        const score = bewerteWochenplan(kandidat);
        if (score > besterScore) {
            besterScore = score;
            besterPlan = kandidat;
        }
    }

    return besterPlan;
}

function tauscheEinzelnesRezept(index, modus) {
    const gefiltert = ALLE_HAUPTGERICHTE.filter((r) => {
        if (modus === "veggie") return !r.hatFleisch;
        if (modus === "fleisch") return r.hatFleisch;
        return true;
    });

    const aktuelleTitel = new Set(AKTUELLER_PLAN.map((r) => r.titel));
    const alternativen = gefiltert.filter((r) => !aktuelleTitel.has(r.titel));

    if (alternativen.length === 0) return;

    // Bevorzuge ausgewogene Alternativen mit Gemüse & Eiweiß/Ballaststoffen
    const gewichtetePool = [];
    alternativen.forEach((r) => {
        const gewicht = 1 + Math.min(r.gemueseTreffer, 3) + Math.min(r.eiweissBallastTreffer, 2);
        for (let i = 0; i < gewicht; i++) {
            gewichtetePool.push(r);
        }
    });

    const neu = gewichtetePool[Math.floor(Math.random() * gewichtetePool.length)];
    AKTUELLER_PLAN[index] = neu;
}

function renderePlan() {
    const resultsContainer = document.getElementById("mealprep-results");
    const summaryContainer = document.getElementById("mealprep-summary");
    if (!resultsContainer || !summaryContainer) return;

    if (AKTUELLER_PLAN.length === 0) {
        summaryContainer.textContent = "";
        resultsContainer.innerHTML = `<p class="reste-hinweis">Keine passenden Rezepte gefunden.</p>`;
        return;
    }

    const veggieTage = AKTUELLER_PLAN.filter((r) => !r.hatFleisch).length;
    const fleischTage = AKTUELLER_PLAN.length - veggieTage;
    const gemueseTage = AKTUELLER_PLAN.filter((r) => r.gemueseTreffer >= 2).length;

    summaryContainer.innerHTML = `
        Ausgewogene Auswahl für <strong>${AKTUELLER_PLAN.length} Tage</strong>
        (${veggieTage}× Veggie, ${fleischTage}× mit Fleisch/Fisch · ${gemueseTage} gemüsereiche Hauptmahlzeiten)
    `;

    resultsContainer.innerHTML = AKTUELLER_PLAN.map((rezept, idx) => {
        const bildPfad = rezept.bild ? rezept.bild.replace(/^\/+/, "") : "";
        const badgesHtml = rezept.badges
            .map(
                (b) =>
                    `<span class="mealprep-badge ${b.includes("Fleisch") ? "fleisch" : ""}">${b}</span>`
            )
            .join("");

        return `
            <article class="mealprep-card">
                <div class="mealprep-tag-header">
                    <span class="mealprep-tag-label">${WOCHENTAGE[idx] || "Tag " + (idx + 1)}</span>
                    <button type="button" class="mealprep-swap-btn" data-index="${idx}">
                        Neu wählen
                    </button>
                </div>
                <a href="${rezept.url}" class="mealprep-link">
                    ${bildPfad ? `<img src="${bildPfad}" alt="${rezept.titel}">` : ""}
                    <h3>${rezept.titel}</h3>
                    <div class="mealprep-badges">${badgesHtml}</div>
                </a>
            </article>
        `;
    }).join("");

    resultsContainer.querySelectorAll(".mealprep-swap-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-index"));
            const modus = document.getElementById("mealprep-ernaehrung")?.value || "alle";
            tauscheEinzelnesRezept(idx, modus);
            renderePlan();
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const toggleBox = document.querySelector(".box-mealprep");
    const panel = document.getElementById("mealprep-panel");
    const generateBtn = document.getElementById("mealprep-generieren-btn");
    const tageSelect = document.getElementById("mealprep-tage");
    const ernaehrungSelect = document.getElementById("mealprep-ernaehrung");

    fetch("./rezepte-index.json")
        .then((res) => {
            if (!res.ok) throw new Error("HTTP " + res.status);
            return res.json();
        })
        .then((daten) => {
            ALLE_HAUPTGERICHTE = daten
                .map(analysiereRezept)
                .filter((eintrag) => eintrag !== null);
        })
        .catch((err) => {
            console.error("Rezept-Index für Essensplan konnte nicht geladen werden:", err);
        });

    const planErstellen = () => {
        const tage = Number(tageSelect?.value || 5);
        const modus = ernaehrungSelect?.value || "alle";
        AKTUELLER_PLAN = erstelleBestenPlan(tage, modus);
        renderePlan();
    };

    toggleBox?.addEventListener("click", () => {
        const restePanel = document.getElementById("reste-panel");
        if (!panel) return;
        const sollOeffnen = panel.hasAttribute("hidden");
        if (sollOeffnen) {
            restePanel?.setAttribute("hidden", "");
            panel.removeAttribute("hidden");
            if (AKTUELLER_PLAN.length === 0 && ALLE_HAUPTGERICHTE.length > 0) {
                planErstellen();
            }
        } else {
            panel.setAttribute("hidden", "");
        }
    });

    generateBtn?.addEventListener("click", planErstellen);
    tageSelect?.addEventListener("change", planErstellen);
    ernaehrungSelect?.addEventListener("change", planErstellen);
});
