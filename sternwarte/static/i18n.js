const TEXT = {
  de: {
    stars: "Sterne auf GitHub", hint: "Jeder leuchtende Stern ist ein echter Stern in einem deiner Repos. Ziehen dreht, ein Klick auf ein Sternbild filtert.",
    week: (n) => (n ? `+${n} in den letzten 7 Tagen` : "Kein neuer Stern in den letzten 7 Tagen"),
    play: "▶ Zeitraffer", stop: "■ Anhalten", timeline: "Zeitpunkt", zoomIn: "Näher heran", zoomOut: "Weiter weg",
    synced: (t) => `Stand ${t}`, demo: "Demo mit simulierten Daten", all: "Alle Repos", days: (n) => `${n} Tage`, ever: "Gesamt",
    repoFilter: "Repository", rangeFilter: "Zeitraum der Diagramme",
    alerts: "Jetzt wichtig", noAlerts: "Nichts Auffälliges. Alle Frühwarnregeln sind ruhig.",
    severity: { critical: "⛔ Dringend", warning: "⚠ Handeln", notice: "ℹ Hinweis", chance: "↗ Chance" },
    figures: "Kennzahlen", kStars: "Sterne", kVisitors: "Besucher, 7 Tage", kViews: "Aufrufe, 7 Tage", kCloners: "Kloner, 7 Tage",
    kDownloads: "Downloads", kRate: "Stern-Quote, 14 Tage", kIssues: "Offene Issues", kForks: "Forks",
    vsWeek: "zur Vorwoche", in7: "in 7 Tagen", rateSub: "neue Sterne je 100 Besucher", prs: (n) => `und ${n} Pull Requests`, noCompare: "noch kein Vergleich",
    cStars: "Sterne im Verlauf", cStarsSub: "Heutige Sterne nach dem Tag, an dem sie vergeben wurden",
    cShare: "Welches Repo trägt was", cShareSub: "Anteil jedes Repos an der Summe aller Repos",
    cViews: "Aufrufe und Besucher", cViewsSub: "Pro Tag (UTC). Lücken heißen: keine Daten.",
    cClones: "Klone", cClonesSub: "Pro Tag (UTC), einschließlich CI und Bots",
    cDownloads: "Downloads im Verlauf", cDownloadsSub: "Alle Releases, ohne Prüfsummen und Signaturen",
    views: "Aufrufe", visitors: "Besucher", clones: "Klone", cloners: "Kloner", release: "Release", showTable: "Als Tabelle", day: "Tag",
    compare: "Repos im Vergleich", compareSub: "Besucher und Sterne der letzten 7 Tage, Pfeile gegenüber der Vorwoche",
    tRepo: "Repo", tStars: "Sterne", tStars7: "Neu", tVisitors: "Besucher", tCloners: "Kloner", tDownloads: "Downloads", tRate: "Stern-Quote", tIssues: "Issues", tPrs: "PRs", tRelease: "Letztes Release",
    referrers: "Woher die Besucher kommen", referrersSub: "Aufrufe der letzten 14 Tage nach Quelle", paths: "Beliebteste Seiten", pathsSub: "Aufrufe der letzten 14 Tage",
    none: "Noch keine Daten", never: "–", starred: "Stern von", aStar: "Ein Stern", noGl: "WebGL ist nicht verfügbar, deshalb fehlt die Galaxie. Alle Zahlen stehen darunter.",
    failed: "Die Daten konnten nicht geladen werden.",
    foot: "GitHub zählt Besucher pro Tag. Eine 7-Tage-Zahl ist die Summe der Tage, wer an zwei Tagen kommt, zählt zweimal. Die Zahlen treffen etwa einen Tag später ein. Der blasse Sternenstaub in der Galaxie ist Dekoration.",
  },
  en: {
    stars: "stars on GitHub", hint: "Every bright star is a real star on one of your repositories. Drag to turn, click a constellation to filter.",
    week: (n) => (n ? `+${n} in the last 7 days` : "No new star in the last 7 days"),
    play: "▶ Time lapse", stop: "■ Stop", timeline: "Point in time", zoomIn: "Zoom in", zoomOut: "Zoom out",
    synced: (t) => `As of ${t}`, demo: "Demo with simulated data", all: "All repositories", days: (n) => `${n} days`, ever: "All time",
    repoFilter: "Repository", rangeFilter: "Range of the charts",
    alerts: "Needs attention", noAlerts: "Nothing unusual. All early-warning rules are quiet.",
    severity: { critical: "⛔ Urgent", warning: "⚠ Act", notice: "ℹ Notice", chance: "↗ Chance" },
    figures: "Key figures", kStars: "Stars", kVisitors: "Visitors, 7 days", kViews: "Views, 7 days", kCloners: "Cloners, 7 days",
    kDownloads: "Downloads", kRate: "Star rate, 14 days", kIssues: "Open issues", kForks: "Forks",
    vsWeek: "vs. the week before", in7: "in 7 days", rateSub: "new stars per 100 visitors", prs: (n) => `and ${n} pull requests`, noCompare: "no comparison yet",
    cStars: "Stars over time", cStarsSub: "Today's stars by the day they were given",
    cShare: "Which repository carries what", cShareSub: "Share of each repository in the total",
    cViews: "Views and visitors", cViewsSub: "Per day (UTC). Gaps mean: no data.",
    cClones: "Clones", cClonesSub: "Per day (UTC), including CI and bots",
    cDownloads: "Downloads over time", cDownloadsSub: "All releases, without checksums and signatures",
    views: "Views", visitors: "Visitors", clones: "Clones", cloners: "Cloners", release: "Release", showTable: "As a table", day: "Day",
    compare: "Repositories compared", compareSub: "Visitors and stars of the last 7 days, arrows against the week before",
    tRepo: "Repository", tStars: "Stars", tStars7: "New", tVisitors: "Visitors", tCloners: "Cloners", tDownloads: "Downloads", tRate: "Star rate", tIssues: "Issues", tPrs: "PRs", tRelease: "Last release",
    referrers: "Where visitors come from", referrersSub: "Views of the last 14 days by referrer", paths: "Most popular pages", pathsSub: "Views of the last 14 days",
    none: "No data yet", never: "–", starred: "Star by", aStar: "A star", noGl: "WebGL is not available, so the galaxy is missing. All figures are below.",
    failed: "The data could not be loaded.",
    foot: "GitHub counts visitors per day. A 7-day figure is the sum of its days, so someone who comes on two days counts twice. Figures arrive about one day late. The faint star dust in the galaxy is decoration.",
  },
};

export let lang = localStorage.getItem("lang") || (navigator.language.startsWith("de") ? "de" : "en");
export const t = (key, ...args) => {
  const value = TEXT[lang][key];
  return typeof value === "function" ? value(...args) : value;
};
export function toggleLang() {
  lang = lang === "de" ? "en" : "de";
  localStorage.setItem("lang", lang);
}
export const number = (n) => (n == null ? t("never") : n.toLocaleString(lang));
export const day = (value, options = { day: "numeric", month: "short" }) =>
  new Date(value).toLocaleDateString(lang, { timeZone: "UTC", ...options });
