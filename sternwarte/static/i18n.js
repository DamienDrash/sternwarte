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
    kPypi: "PyPI, 30 Tage", tPypi: "PyPI, 30 T.", pypiKnown: (n, p) => `davon ${n} (${p} %) mit bekanntem Betriebssystem`, pypiWeek: (n) => `${n} in 7 Tagen`,
    cPypi: "Abrufe von PyPI", cPypiSub: "Pro Tag, über pip oder uvx. Abrufe sind keine Personen: Ohne Betriebssystem sind es oft Scanner und Bots.",
    pypiAll: "Alle Abrufe", pypiSystem: "Mit bekanntem Betriebssystem",
    views: "Aufrufe", visitors: "Besucher", clones: "Klone", cloners: "Kloner", release: "Release", showTable: "Als Tabelle", day: "Tag",
    compare: "Repos im Vergleich", compareSub: "Besucher und Sterne der letzten 7 Tage, Pfeile gegenüber der Vorwoche",
    tRepo: "Repo", tStars: "Sterne", tStars7: "Neu", tVisitors: "Besucher", tCloners: "Kloner", tDownloads: "Downloads", tRate: "Stern-Quote", tIssues: "Issues", tPrs: "PRs", tRelease: "Letztes Release",
    referrers: "Woher die Besucher kommen", referrersSub: "Aufrufe der letzten 14 Tage nach Quelle", paths: "Beliebteste Seiten", pathsSub: "Aufrufe der letzten 14 Tage",
    none: "Noch keine Daten", never: "–", starred: "Stern von", aStar: "Ein Stern", noGl: "WebGL ist nicht verfügbar, deshalb fehlt die Galaxie. Alle Zahlen stehen darunter.",
    publications: "Veröffentlichungen und ihre Wirkung", publicationsSub: "Wo andere über deine Repos schreiben. Besucher und Sterne pro Tag: 7 Tage davor → bis zu 7 Tage danach. Zeitlicher Zusammenhang, kein Beweis.",
    posts: (n) => `Beiträge auf ${n}`, noPublications: "Noch keine Veröffentlichung gefunden.", morePublications: (n) => `${n} weitere, auch ohne bekanntes Datum`,
    source: { github: "GitHub-Liste", hackernews: "Hacker News", x: "X", reddit: "Reddit", linkedin: "LinkedIn", youtube: "YouTube", website: "Website" },
    reach: { github: (n) => `${n} ★`, x: (n) => `${n}-mal angezeigt`, points: (n) => `${n} Punkte` }, comments: (n) => `${n} Kommentare`,
    sent: (n) => `schickte ${n} Besucher in 14 Tagen`, firstSeen: "zuerst gesehen", curve: (what) => `${what} pro Tag, 7 Tage davor und danach`,
    verdict: { clear: "▲ Deutlicher Anstieg", shared: "▲ Anstieg, mehrere Anlässe", none: "Kein Anstieg erkennbar", early: "Noch zu früh", no_baseline: "Kein Vergleich möglich", undated: "Datum unbekannt" },
    verdictWhy: {
      clear: "Mehr, als der Zufall üblicherweise erklärt, und kein anderer bekannter Anlass von 3 Tagen davor bis 6 Tage danach.", shared: "Mehr als üblich, aber von 3 Tagen davor bis 6 Tage danach gab es weitere Veröffentlichungen oder ein Release.",
      none: "Der Unterschied liegt im Rahmen der üblichen Schwankung.", early: "Es fehlen noch Tage nach der Veröffentlichung.", no_baseline: "Zu wenige bekannte Tage davor, etwa weil das Repo zu jung war.", undated: "Der Eintrag bestand schon, als die Sternwarte zum ersten Mal suchte.",
    },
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
    kPypi: "PyPI, 30 days", tPypi: "PyPI, 30 d", pypiKnown: (n, p) => `${n} of them (${p} %) with a known operating system`, pypiWeek: (n) => `${n} in 7 days`,
    cPypi: "Downloads from PyPI", cPypiSub: "Per day, through pip or uvx. Downloads are not people: without an operating system they are often scanners and bots.",
    pypiAll: "All downloads", pypiSystem: "With a known operating system",
    views: "Views", visitors: "Visitors", clones: "Clones", cloners: "Cloners", release: "Release", showTable: "As a table", day: "Day",
    compare: "Repositories compared", compareSub: "Visitors and stars of the last 7 days, arrows against the week before",
    tRepo: "Repository", tStars: "Stars", tStars7: "New", tVisitors: "Visitors", tCloners: "Cloners", tDownloads: "Downloads", tRate: "Star rate", tIssues: "Issues", tPrs: "PRs", tRelease: "Last release",
    referrers: "Where visitors come from", referrersSub: "Views of the last 14 days by referrer", paths: "Most popular pages", pathsSub: "Views of the last 14 days",
    none: "No data yet", never: "–", starred: "Star by", aStar: "A star", noGl: "WebGL is not available, so the galaxy is missing. All figures are below.",
    publications: "Publications and their effect", publicationsSub: "Where others write about your repositories. Visitors and stars per day: 7 days before → up to 7 days after. A coincidence in time, not a proof.",
    posts: (n) => `Posts on ${n}`, noPublications: "No publication found yet.", morePublications: (n) => `${n} more, including those without a known date`,
    source: { github: "GitHub list", hackernews: "Hacker News", x: "X", reddit: "Reddit", linkedin: "LinkedIn", youtube: "YouTube", website: "Website" },
    reach: { github: (n) => `${n} ★`, x: (n) => `shown ${n} times`, points: (n) => `${n} points` }, comments: (n) => `${n} comments`,
    sent: (n) => `sent ${n} visitors in 14 days`, firstSeen: "first seen", curve: (what) => `${what} per day, 7 days before and after`,
    verdict: { clear: "▲ Clear rise", shared: "▲ Rise, several causes", none: "No rise visible", early: "Too early", no_baseline: "No comparison possible", undated: "Date unknown" },
    verdictWhy: {
      clear: "More than chance usually explains, and no other known event from 3 days before to 6 days after.", shared: "More than usual, but there were other publications or a release from 3 days before to 6 days after.",
      none: "The difference is within the usual fluctuation.", early: "Days after the publication are still missing.", no_baseline: "Too few known days before, for example because the repository was too young.", undated: "The entry already existed when Sternwarte looked for the first time.",
    },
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
