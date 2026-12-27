// Sentences of ansichten-raum.js: growth (Verlauf), shares (Anteile), origin of visitors (Herkunft).
const z = (n, lang) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "de" ? "." : ",");
export default {
  de: {
    alleRepos: "alle Repos", alle: "alle", zusammen: "zusammen", unbekannt: "unbekannt", keiner: "noch keiner", nochKeinStern: "noch kein Stern",
    prozent: (p) => (p === 0 ? "0 %" : p < 1 ? "unter 1 %" : Math.round(p) + " %"),
    // Verlauf
    sprungMarke: (n, tage) => `<b>+${z(n, "de")}</b> in ${tage === 1 ? "einem Tag" : tage + " Tagen"}`,
    verlaufLiesKurz: "<b>Höhe = Sterne.</b> Abstand von der Mitte = Zeit. Jeder Arm steigt mit jedem Stern um eine Stufe.",
    verlaufLies: (schritt) => `<b>Die Scheibe bleibt liegen.</b> Der Abstand von der Mitte ist die Zeit, wie in der Galaxie. Jeder Arm steigt mit jedem Stern um eine Stufe. Am Ende steht das Lot mit der Zahl, jede Kerbe sind ${z(schritt, "de")} Sterne.`,
    verlaufKopf: (wer, monat) => `Sterne · ${wer} · Verlauf seit ${monat}`, verlaufKopfLeer: (wer) => `Sterne · ${wer} · noch keiner`,
    verlaufZeig: (name, tag, nr) => `<b>${name}</b> · ${tag} · ${z(nr, "de")} ${nr === 1 ? "Stern" : "Sterne"}`,
    verlaufTitel: (tag) => `Sterne je Repo am ${tag}`, verlaufSpalten: ["Repo", "Sterne", "7 Tage", "30 Tage", "erster Stern"], verlaufFuss: "Die Zahlen sind die gezeichneten Punkte.",
    // Anteile
    plusSeit: (n, uhr) => `<b>+${z(n, "de")}</b> seit ${uhr}`,
    anteileLiesKurz: "<b>Fläche = Anzahl.</b> Jedes Repo ist eine eigene kleine Galaxie. Innen alt, außen frisch.",
    anteileLies: "<b>Jedes Repo ballt sich zu einer eigenen Galaxie.</b> Die Fläche ist die Zahl der Sterne, der Kreis misst sie. Innen liegen die ältesten, außen die frischen. Die Zahl steht darunter.",
    anteileKopf: (n) => (n === 0 ? "Sterne · noch kein Repo" : `Sterne · ${n === 1 ? "1 Repo" : n + " Repos"} · wem sie gehören`),
    anteileZeig: (name, n, ges, anteil, d) => `<b>${name}</b> · ${z(n, "de")} von ${ges === 1 ? "einem Stern" : z(ges, "de") + " Sternen"} · ${anteil} · ${d ? "+" + z(d, "de") : "kein neuer"} in 30 Tagen`,
    anteileTitel: (tag) => `Anteile am ${tag}`, anteileSpalten: ["Repo", "Sterne", "Anteil", "30 Tage"], anteileFuss: "Jede Zahl ist die Zahl der gezeichneten Punkte.",
    // Herkunft
    bindewort: " und ",
    zeitraum: (tage, bis) => (tage === 1 ? `am ${bis}` : `in ${tage} Tagen bis ${bis}`),
    quelleWert: (n, rund, knapp, anteil) => `${rund ? "etwa " : ""}${z(n, "de")}${knapp ? "" : " Besucher"} · ${anteil}`,
    besucherZahl: (n, rund) => `${rund ? "etwa " : ""}${z(n, "de")}`,
    seitenKurz: (liste) => `<b>Meist angesehen:</b> ${liste} Aufrufe`,
    seitenLang: (bis, liste) => `<b>Wohin sie gingen</b> · Aufrufe je Seite, Liste der 14 Tage bis ${bis}<br>${liste}`,
    seitenUnbekannt: "<b>Wohin sie gingen:</b> für diesen Zeitpunkt unbekannt",
    seitenZeile: "Beliebte Seiten", seiteZeile: (name) => `Beliebte Seite: ${name}`,
    aufrufe: (n) => `${z(n, "de")} ${n === 1 ? "Aufruf" : "Aufrufe"}`, besucherN: (n) => `${z(n, "de")} Besucher`,
    herkunftLiesKurz: (sterne) => `<b>Je dicker der Strom, desto mehr Besucher.</b> Verteilt nach GitHubs 14-Tage-Liste je Repo; wer woher kam, ist nicht bekannt. ${sterne === 0 ? "Dazu kein neuer Stern." : sterne === 1 ? "Dazu ein neuer Stern. Von wem, ist nicht bekannt." : `Dazu ${z(sterne, "de")} neue Sterne. Von wem, ist nicht bekannt.`}`,
    herkunftLies: ({ je, tage, von, bis, uebrige, sterne, unbekannt, unterwegs }) => `<b>Lichtströme laufen in die Arme ein.</b> Jedes Korn steht für ${je === 1 ? "einen Besucher" : "etwa " + z(je, "de") + " Besucher"} ${tage === 1 ? `vom ${bis}` : `der Tage vom ${von} bis zum ${bis}`} auf dem Weg zu seinem Repo. `
      + `GitHub nennt Verweise nur als Liste über 14 Tage je Repo, nicht je Besucher: Das Bild verteilt die Besucher dieser Tage nach den Anteilen der Liste. Wer woher kam, ist nicht bekannt. Besucher von Tagen außerhalb der Liste stehen bei »${uebrige}«. `
      + `Je dicker der Strom, desto mehr Besucher. Die Zahl steht an der Quelle${je === 1 ? "" : ", gerundet"}.<br><br>`
      + (sterne === 0 ? "Im selben Zeitraum kam kein neuer Stern." : sterne === 1 ? "<b>Ein neuer Stern</b> im selben Zeitraum leuchtet heller. Ob er von einem der Besucher kam, ist nicht bekannt." : `<b>${z(sterne, "de")} neue Sterne</b> im selben Zeitraum leuchten heller. Wer von den Besuchern einen Stern gab, ist nicht bekannt.`)
      + (unbekannt ? (unbekannt === 1 ? " Ein Tag in diesem Zeitraum ist unbekannt (kein Abruf)." : ` ${unbekannt} Tage in diesem Zeitraum sind unbekannt (kein Abruf).`) : "")
      + (unterwegs ? ` Der ${unterwegs} ist noch unterwegs.` : ""),
    nixUnbekannt: "<b>Für diesen Zeitpunkt sind keine Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.",
    nixNull: "<b>In diesen Tagen kam kein Besucher.</b><br>Gezählt, nicht unbekannt.",
    nixZuWenig: "<b>Zu wenige Besucher für einen Strom.</b><br>Die Zahl steht oben.",
    liesNie: "<b>Herkunft unbekannt.</b> Die Sternwarte hat bisher keine Besucher aufgezeichnet.",
    liesVor: (tag) => `<b>Herkunft unbekannt.</b> Die Sternwarte zählt Besucher erst seit dem ${tag}.`,
    liesLuecke: "<b>Herkunft unbekannt.</b> Für diese Tage liegt kein Abruf vor.",
    liesNull: "<b>Kein Besucher in diesen Tagen.</b> Das ist gezählt, nicht unbekannt. Ohne Besucher gibt es keine Herkunft zu zeigen.",
    liesZuWenig: (je) => `<b>Kein Strom zu zeichnen.</b> Ein Korn steht für etwa ${z(je, "de")} Besucher, hier waren es weniger. Woher sie kamen, lässt sich so nicht zeigen.`,
    herkunftKopf: (zeitraum, hoch, rund) => `Besucher${rund ? ", gerundet," : ""} ${zeitraum}${hoch ? "<br>" : " · "}woher sie kamen`,
    herkunftKopfOhne: (zeitraum) => `Besucher ${zeitraum}`, herkunftKopfUnbekannt: "Herkunft: für diesen Zeitpunkt unbekannt",
    zeigQuelle: (quelle, n, ges, rund) => `<b>${quelle}</b> · ${rund ? "etwa " : ""}${z(n, "de")} von ${z(ges, "de")} Besuchern`,
    zeigRepo: (quelle, repo, n, ges, rund) => `<b>${quelle}</b> nach ${repo} · ${rund ? "etwa " : ""}${z(n, "de")} von ${z(ges, "de")} Besuchern`,
    herkunftTitel: (wer, von, bis) => `Herkunft der Besucher, ${wer}, ${von} bis ${bis}`, herkunftTitelOhne: (wer) => `Herkunft der Besucher, ${wer}`,
    herkunftSpalten: ["Quelle", "Besucher", "Anteil"],
    herkunftFuss: ({ je, uebrige, unbekannt, seitenBis }) => `GitHub nennt Verweise als Liste über 14 Tage je Repo, nicht je Besucher. Die Tabelle verteilt die Besucher dieser Tage nach den Anteilen dieser Liste; wer woher kam, ist nicht bekannt. Besucher von Tagen außerhalb der Liste stehen bei »${uebrige}«.`
      + (je === 1 ? "" : ` Die Zahlen sind gerundet: Ein Korn im Bild steht für etwa ${z(je, "de")} Besucher.`)
      + (unbekannt ? (unbekannt === 1 ? " Ein Tag im Zeitraum ist unbekannt (kein Abruf) und nicht mitgezählt." : ` ${unbekannt} Tage im Zeitraum sind unbekannt (kein Abruf) und nicht mitgezählt.`) : "")
      + (seitenBis ? ` Beliebte Seiten: GitHubs Liste der 14 Tage bis ${seitenBis} mit Aufrufen und Besuchern je Seite. Welche Quelle zu welcher Seite führte, ist nicht bekannt.` : " Beliebte Seiten: für diesen Zeitpunkt unbekannt."),
  },
  en: {
    alleRepos: "all repositories", alle: "all", zusammen: "together", unbekannt: "unknown", keiner: "none yet", nochKeinStern: "no star yet",
    prozent: (p) => (p === 0 ? "0%" : p < 1 ? "under 1%" : Math.round(p) + "%"),
    // Growth
    sprungMarke: (n, tage) => `<b>+${z(n, "en")}</b> in ${tage === 1 ? "one day" : tage + " days"}`,
    verlaufLiesKurz: "<b>Height = stars.</b> Distance from the centre = time. Each arm rises one step with every star.",
    verlaufLies: (schritt) => `<b>The disc stays flat.</b> The distance from the centre is time, as in the galaxy. Each arm rises one step with every star. At its end stands the plumb line with the figure; each notch is ${z(schritt, "en")} stars.`,
    verlaufKopf: (wer, monat) => `stars · ${wer} · growth since ${monat}`, verlaufKopfLeer: (wer) => `stars · ${wer} · none yet`,
    verlaufZeig: (name, tag, nr) => `<b>${name}</b> · ${tag} · ${z(nr, "en")} ${nr === 1 ? "star" : "stars"}`,
    verlaufTitel: (tag) => `Stars per repository on ${tag}`, verlaufSpalten: ["Repository", "Stars", "7 days", "30 days", "First star"], verlaufFuss: "The figures are the points drawn.",
    // Shares
    plusSeit: (n, uhr) => `<b>+${z(n, "en")}</b> since ${uhr}`,
    anteileLiesKurz: "<b>Area = count.</b> Each repository is a small galaxy of its own. Old inside, fresh outside.",
    anteileLies: "<b>Each repository gathers into a galaxy of its own.</b> The area is the number of stars, the circle measures it. The oldest lie inside, the fresh ones outside. The figure stands below.",
    anteileKopf: (n) => (n === 0 ? "stars · no repository yet" : `stars · ${n === 1 ? "1 repository" : n + " repositories"} · whose they are`),
    anteileZeig: (name, n, ges, anteil, d) => `<b>${name}</b> · ${z(n, "en")} of ${z(ges, "en")} ${ges === 1 ? "star" : "stars"} · ${anteil} · ${d ? "+" + z(d, "en") : "no new one"} in 30 days`,
    anteileTitel: (tag) => `Shares on ${tag}`, anteileSpalten: ["Repository", "Stars", "Share", "30 days"], anteileFuss: "Each figure is the number of points drawn.",
    // Origin
    bindewort: " and ",
    zeitraum: (tage, bis) => (tage === 1 ? `on ${bis}` : `in ${tage} days up to ${bis}`),
    quelleWert: (n, rund, knapp, anteil) => `${rund ? "about " : ""}${z(n, "en")}${knapp ? "" : n === 1 ? " visitor" : " visitors"} · ${anteil}`,
    besucherZahl: (n, rund) => `${rund ? "about " : ""}${z(n, "en")}`,
    seitenKurz: (liste) => `<b>Most viewed:</b> ${liste} views`,
    seitenLang: (bis, liste) => `<b>Where they went</b> · views per page, list of the 14 days up to ${bis}<br>${liste}`,
    seitenUnbekannt: "<b>Where they went:</b> unknown for this moment",
    seitenZeile: "Popular pages", seiteZeile: (name) => `Popular page: ${name}`,
    aufrufe: (n) => `${z(n, "en")} ${n === 1 ? "view" : "views"}`, besucherN: (n) => `${z(n, "en")} ${n === 1 ? "visitor" : "visitors"}`,
    herkunftLiesKurz: (sterne) => `<b>The thicker the stream, the more visitors.</b> Spread by GitHub's 14-day list per repository; which visitor came from where is not known. ${sterne === 0 ? "No new star with them." : sterne === 1 ? "One new star with them. From whom is not known." : `${z(sterne, "en")} new stars with them. From whom is not known.`}`,
    herkunftLies: ({ je, tage, von, bis, uebrige, sterne, unbekannt, unterwegs }) => `<b>Streams of light run into the arms.</b> Each grain stands for ${je === 1 ? "one visitor" : "about " + z(je, "en") + " visitors"} ${tage === 1 ? `of ${bis}` : `of the days from ${von} to ${bis}`}, on the way to its repository. `
      + `GitHub names referrers only as a list over 14 days per repository, not per visitor: the picture spreads the visitors of those days by the shares of that list. Which visitor came from where is not known. Visitors of days outside the list are in “${uebrige}”. `
      + `The thicker the stream, the more visitors. The figure stands at the source${je === 1 ? "" : ", rounded"}.<br><br>`
      + (sterne === 0 ? "No new star came in the same period." : sterne === 1 ? "<b>One new star</b> from the same period shines brighter. Whether it came from one of the visitors is not known." : `<b>${z(sterne, "en")} new stars</b> from the same period shine brighter. Which of the visitors gave a star is not known.`)
      + (unbekannt ? (unbekannt === 1 ? " One day in this period is unknown (not fetched)." : ` ${unbekannt} days in this period are unknown (not fetched).`) : "")
      + (unterwegs ? ` ${unterwegs} is still on its way.` : ""),
    nixUnbekannt: "<b>No visitors are recorded for this moment.</b><br>Unknown, not zero.",
    nixNull: "<b>No visitor came in these days.</b><br>Counted, not unknown.",
    nixZuWenig: "<b>Too few visitors for a stream.</b><br>The figure stands above.",
    liesNie: "<b>Origin unknown.</b> Sternwarte has not recorded any visitors so far.",
    liesVor: (tag) => `<b>Origin unknown.</b> Sternwarte has counted visitors only since ${tag}.`,
    liesLuecke: "<b>Origin unknown.</b> These days were never fetched.",
    liesNull: "<b>No visitor in these days.</b> That is counted, not unknown. Without visitors there is no origin to show.",
    liesZuWenig: (je) => `<b>No stream to draw.</b> One grain stands for about ${z(je, "en")} visitors, and there were fewer here. Where they came from cannot be shown this way.`,
    herkunftKopf: (zeitraum, hoch, rund) => `visitors${rund ? ", rounded," : ""} ${zeitraum}${hoch ? "<br>" : " · "}where they came from`,
    herkunftKopfOhne: (zeitraum) => `visitors ${zeitraum}`, herkunftKopfUnbekannt: "Origin: unknown for this moment",
    zeigQuelle: (quelle, n, ges, rund) => `<b>${quelle}</b> · ${rund ? "about " : ""}${z(n, "en")} of ${z(ges, "en")} visitors`,
    zeigRepo: (quelle, repo, n, ges, rund) => `<b>${quelle}</b> to ${repo} · ${rund ? "about " : ""}${z(n, "en")} of ${z(ges, "en")} visitors`,
    herkunftTitel: (wer, von, bis) => `Origin of visitors, ${wer}, ${von} to ${bis}`, herkunftTitelOhne: (wer) => `Origin of visitors, ${wer}`,
    herkunftSpalten: ["Source", "Visitors", "Share"],
    herkunftFuss: ({ je, uebrige, unbekannt, seitenBis }) => `GitHub names referrers as a list over 14 days per repository, not per visitor. The table spreads the visitors of those days by the shares of that list; which visitor came from where is not known. Visitors of days outside the list are in “${uebrige}”.`
      + (je === 1 ? "" : ` The figures are rounded: one grain in the picture stands for about ${z(je, "en")} visitors.`)
      + (unbekannt ? (unbekannt === 1 ? " One day in the period is unknown (not fetched) and not counted." : ` ${unbekannt} days in the period are unknown (not fetched) and not counted.`) : "")
      + (seitenBis ? ` Popular pages: views and visitors per page according to GitHub, list of the 14 days up to ${seitenBis}. Which source led to which page is not known.` : " Popular pages: unknown for this moment."),
  },
};
