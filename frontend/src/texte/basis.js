// Sentences shared by several modules: the fixed parts of the page, time spans, names and states of sources.
const seite = {
  de: {
    himmel: "Galaxie: jeder helle Punkt ist ein GitHub-Stern. Ziehen dreht, Rad oder zwei Finger fahren hinein, rechte Taste oder zwei Finger verschieben.",
    voriges: "Voriges Repo", naechstes: "Nächstes Repo", lage: "Lage", ansichten: "Ansichten", repos: "Repos", tabelle: "Tabelle", hilfe: "Hilfe", aufnahme: "Aufnahme",
    ring: "Zeitring. Pfeiltasten: ein Tag, mit Umschalt eine Stunde.", png: "Als PNG sichern", hochformat: "Hochformat 4:5", zumInstrument: "Zurück zum Instrument",
    ladefehler: "Die Daten konnten nicht geladen werden.", ladehinweis: "Läuft der Dienst? Die Seite versucht es beim Neuladen noch einmal.", neuLaden: "Neu laden",
    angehalten: "Die Grafik wurde vom Gerät angehalten.", kommtZurueck: "Der Himmel kommt gleich zurück. Sätze, Ring und Tabelle gelten weiter.",
  },
  en: {
    himmel: "Galaxy: every bright point is a GitHub star. Drag to turn, wheel or two fingers to move in, right button or two fingers to shift.",
    voriges: "Previous repository", naechstes: "Next repository", lage: "Situation", ansichten: "Views", repos: "Repositories", tabelle: "Table", hilfe: "Help", aufnahme: "Capture",
    ring: "Time wheel. Arrow keys: one day, with Shift one hour.", png: "Save as PNG", hochformat: "Portrait 4:5", zumInstrument: "Back to the instrument",
    ladefehler: "The data could not be loaded.", ladehinweis: "Is the service running? The page tries again when reloaded.", neuLaden: "Reload",
    angehalten: "The device has paused the graphics.", kommtZurueck: "The sky will be back in a moment. Sentences, wheel and table still hold.",
  },
};
const zeit = {
  de: { dauer: (tage) => (tage < 1 ? `${Math.max(1, Math.round(tage * 24))} Std.` : tage < 1.5 ? "1 Tag" : tage < 60 ? `${Math.round(tage)} Tage` : tage < 730 ? `${Math.round(tage / 30.4)} Monate` : `${(tage / 365).toFixed(1).replace(".", ",")} Jahre`), utc: "UTC" },
  en: { dauer: (tage) => (tage < 1 ? `${Math.max(1, Math.round(tage * 24))} h` : tage < 1.5 ? "1 day" : tage < 60 ? `${Math.round(tage)} days` : tage < 730 ? `${Math.round(tage / 30.4)} months` : `${(tage / 365).toFixed(1)} years`), utc: "UTC" },
};
const daten = { de: { uebrige: "übrige und unbekannt" }, en: { uebrige: "others and unknown" } };
// Kinds of publications, as in the table `publications`.
const quelle = {
  de: { github: "GitHub-Liste", hackernews: "Hacker News", x: "X", reddit: "Reddit", linkedin: "LinkedIn", youtube: "YouTube", website: "Website", postVon: (name) => `der Post von @${name} auf X` },
  en: { github: "GitHub list", hackernews: "Hacker News", x: "X", reddit: "Reddit", linkedin: "LinkedIn", youtube: "YouTube", website: "Website", postVon: (name) => `the post by @${name} on X` },
};
// The state of the sources, as the last collection left it.
const quellen = {
  de: {
    name: { stars: "Sterne", traffic: "Besucher und Klone", releases: "Downloads", issues: "Issues", publications: "Erwähnungen", pypi: "PyPI" },
    nie: "keine Daten", gestoert: "gestört", bis: (wann) => `Stand ${wann}`,
    textNie: (name) => `${name}: noch kein Abruf gelungen. Was fehlt, gilt als unbekannt, nicht als null.`,
    textGestoert: (name, seit, art, n, von) => `${name}: gestört${seit ? " seit " + seit : ""}${art ? " (" + art + ")" : ""}, bei ${n} von ${von} Abrufen. Werte fehlen seither und gelten als unbekannt.`,
    textAlt: (name, wann) => `${name}: letzter Abruf ${wann}. Das ist länger her als üblich.`,
    textFrisch: (name, wann) => `${name}: letzter Abruf ${wann}.`,
    verkehrBis: (tag) => `Tage bis ${tag} sind bekannt; etwa ein Tag Verzug ist normal, das Licht ist noch unterwegs.`,
  },
  en: {
    name: { stars: "Stars", traffic: "Visitors and clones", releases: "Downloads", issues: "Issues", publications: "Mentions", pypi: "PyPI" },
    nie: "no data", gestoert: "failing", bis: (wann) => `as of ${wann}`,
    textNie: (name) => `${name}: no fetch has succeeded yet. What is missing counts as unknown, not as zero.`,
    textGestoert: (name, seit, art, n, von) => `${name}: failing${seit ? " since " + seit : ""}${art ? " (" + art + ")" : ""}, for ${n} of ${von} requests. Figures have been missing since then and count as unknown.`,
    textAlt: (name, wann) => `${name}: last fetched ${wann}. That is longer ago than usual.`,
    textFrisch: (name, wann) => `${name}: last fetched ${wann}.`,
    verkehrBis: (tag) => `Days up to ${tag} are known; a delay of about a day is normal, the light is still on its way.`,
  },
};
const zahlen = { de: { startseite: "Startseite" }, en: { startseite: "Front page" } };

const teile = { seite, zeit, daten, quelle, quellen, zahlen };
export default Object.fromEntries(Object.entries(teile).map(([name, m]) => [name, m]));
