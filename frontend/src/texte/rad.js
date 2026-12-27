// Sentences of ansichten-rad.js: the views on the time wheel, "Stunden" (hours) and "Besucher" (visitors).
const z = (n, lang) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "de" ? "." : ",");
export default {
  de: {
    alle: "alle Repos", unbekannt: "unbekannt", nochNicht: "noch nicht",
    neueSterne: (n) => (n === 1 ? "1 neuer Stern" : `${z(n, "de")} neue Sterne`),
    // Stunden
    umMitternacht: (text, kurz) => `<b>${text}</b>${kurz ? "" : " um Mitternacht"}`,
    sterneFett: (text, n) => `<b>${text}</b> ${n === 1 ? "Stern" : "Sterne"}`,
    davor: (n, kurz) => `<b>${n} davor</b>${kurz ? "" : "<br>im Schatten"}`,
    danach: (n, kurz) => `<b>${n} danach</b>${kurz ? "" : " im Licht<br>zeitliche Nähe, kein Beweis"}`,
    offen: (kurz) => `<b>Ursache offen.</b>${kurz ? "<br>" : " "}Noch keine Erwähnung${kurz ? "<br>" : " "}gefunden.`,
    spaeter: (kurz) => (kurz ? "später:<br>noch nicht<br>geschehen" : "später: noch nicht geschehen"),
    bisKein: (uhr, kurz) => `Bis ${uhr}${kurz ? "<br>" : " "}kein neuer Stern.`,
    keinAmTag: (kurz) => `Kein neuer Stern${kurz ? "<br>" : " "}an diesem Tag.`,
    gemessen: "Gemessen, nicht geschätzt.",
    letzter: (wann, name) => `Der letzte kam ${wann}${name ? ", " + name : ""}.`,
    nurOhneZeit: (n, kurz) => `<b>${n === 1 ? "1 neuer Stern" : z(n, "de") + " neue Sterne"}${kurz ? "<br>" : " "}ohne bekannte Uhrzeit.</b><br>GitHub nennt nur den Tag.`,
    liesStd: (kurz, tag) => (kurz ? `<b>${tag}.</b> Jede Stufe ist ein Stern.` : `<b>Der Tag über dem Rad.</b> Jeder Stern steht über seiner Uhrzeit, jeder neue eine Stufe weiter außen. Seine Spur läuft bis zum Ablesestrich.`),
    liesOhneZeit: (n, alle) => (n === alle ? (n === 1 ? "Seine Uhrzeit ist nicht bekannt" : `Alle ${z(n, "de")} ohne bekannte Uhrzeit`) : `${z(n, "de")} der ${z(alle, "de")} neuen Sterne ohne bekannte Uhrzeit`) + ": GitHub nennt nur den Tag.",
    fern: (text, n, kurz, art) => (kurz ? `Dahinter: die Galaxie,<br>${text} ${n === 1 ? "Stern" : "Sterne"}`
      : n === 0 ? "Dahinter, fern: die Galaxie"
      : art === "frueher" ? `Dahinter, fern: die Galaxie<br>mit ${n === 1 ? "einem Stern" : text + " Sternen"} von früher`
      : n === 1 ? `Dahinter, fern: die Galaxie<br>mit einem ${art === "aelter" ? "älteren" : "übrigen"} Stern`
      : `Dahinter, fern: die Galaxie<br>mit ihren ${text} ${art === "aelter" ? "älteren" : "übrigen"} Sternen`),
    zeigSpaeter: (uhr) => `${uhr} · noch nicht geschehen`,
    zeigStd: (uhr, text, n, neu, ohne) => `${uhr} · <b>${text}</b> ${n === 1 ? "Stern" : "Sterne"} · ${neu ? "+" + z(neu, "de") + " seit Mitternacht" : "noch kein neuer"}${ohne ? ` · ${z(ohne, "de")} ohne Uhrzeit nicht mitgezählt` : ""}`,
    kopfStd: (n, tag, wer) => `${n === 1 ? "neuer Stern" : "neue Sterne"} am ${tag} · ${wer}`,
    tabStdTitel: (tag, wer) => `Neue Sterne am ${tag}, ${wer}`,
    tabStdKopf: ["Uhrzeit", "Stern Nr."], tabZu: (wer, wann) => `zu ${wer}, ${wann}`, davorWort: "davor", danachWort: "danach",
    tabOhneZeit: (n) => `${n === 1 ? "1 Stern" : z(n, "de") + " Sterne"} ohne bekannte Uhrzeit: GitHub nennt nur den Tag.`,
    // Besucher
    fehlt: (tag, kurz) => `<b>${tag} unbekannt</b>${kurz ? "" : "<br>kein Abruf"}`,
    weg: (von, bis, kurz) => `<b>${von}${bis ? " bis " + bis : ""}${kurz ? "<br>" : " "}noch unterwegs</b><br>${kurz ? "kommt am Folgetag" : "erwartet am Folgetag"}`,
    nix: (kurz) => `<b>Für diesen Zeitpunkt sind keine${kurz ? "<br>" : " "}Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.`,
    nixNie: (kurz) => `<b>Noch keine Besucher${kurz ? "<br>" : " "}aufgezeichnet.</b><br>Unbekannt, nicht null.`,
    liesBes: (kurz, je) => (kurz ? `<b>Ein Strahl je Tag,</b> ein Korn je ${je === 1 ? "Besucher" : z(je, "de") + " Besucher"}.`
      : `<b>Ein Strahl je Tag, ein Korn je ${je === 1 ? "Besucher" : z(je, "de") + " Besucher"}.</b> Die Farbe ist das Repo. Die Punkte an der Spitze sind die neuen Sterne des Tages.`),
    liesFehlt: (n) => `${z(n, "de")} der gezeigten Tage sind unbekannt: kein Abruf, nicht null.`,
    liesNie: "<b>Noch keine Besucherzahlen aufgezeichnet.</b> Die Sternwarte hat von GitHub noch keine erhalten. Das ist keine Null: Es wurde nichts gezählt, also ist die Zahl unbekannt.",
    kopfJetztUnbekannt: "Besucher: für diesen Zeitpunkt unbekannt", kopfNie: "Besucher: noch nichts aufgezeichnet",
    kopfBes: (tage, bis, wer, fehlt) => `${tage === 1 ? "Besucher am " + bis : `Besucher in ${tage} Tagen bis ${bis}`}${fehlt ? `, ${fehlt === 1 ? "1 Tag" : fehlt + " Tage"} davon unbekannt` : ""} · ${wer}`,
    zeigFehlt: "<b>unbekannt</b>, kein Abruf", zeigVor: "vor der Aufzeichnung", zeigZukunft: "liegt in der Zukunft", zeigWeg: "<b>noch unterwegs</b>",
    zeigBes: (text, n) => `<b>${text}</b> Besucher`,
    tabBesTitel: (wer) => `Besucher je Tag, ${wer}`, tabBesKopf: ["Tag", "Besucher", "neue Sterne"],
    tabWeg: "noch unterwegs", tabFehlt: "unbekannt, kein Abruf", tabVor: "vor der Aufzeichnung",
    tabBesFuss: (seit, fehlt) => `Aufgezeichnet seit ${seit}, davor unbekannt. Tagessummen eindeutiger Besucher laut GitHub, keine Einzelpersonen über mehrere Tage. Unbekannte Tage sind nie 0.${fehlt ? ` Seither ${fehlt === 1 ? "ist 1 Tag" : "sind " + z(fehlt, "de") + " Tage"} unbekannt: kein Abruf.` : ""}`,
    tabBesNie: "Noch keine Besucherzahlen aufgezeichnet: Die Sternwarte hat von GitHub noch keine erhalten. Das ist unbekannt, nicht null.",
  },
  en: {
    alle: "all repositories", unbekannt: "unknown", nochNicht: "not yet",
    neueSterne: (n) => (n === 1 ? "1 new star" : `${z(n, "en")} new stars`),
    // Hours
    umMitternacht: (text, kurz) => `<b>${text}</b>${kurz ? "" : " at midnight"}`,
    sterneFett: (text, n) => `<b>${text}</b> ${n === 1 ? "star" : "stars"}`,
    davor: (n, kurz) => `<b>${n} before</b>${kurz ? "" : "<br>in the shadow"}`,
    danach: (n, kurz) => `<b>${n} after</b>${kurz ? "" : " in the light<br>nearness in time, no proof"}`,
    offen: (kurz) => `<b>Cause open.</b>${kurz ? "<br>" : " "}No mention${kurz ? "<br>" : " "}found yet.`,
    spaeter: (kurz) => (kurz ? "later:<br>has not<br>happened yet" : "later: has not happened yet"),
    bisKein: (uhr, kurz) => `No new star${kurz ? "<br>" : " "}up to ${uhr}.`,
    keinAmTag: (kurz) => `No new star${kurz ? "<br>" : " "}on this day.`,
    gemessen: "Measured, not estimated.",
    letzter: (wann, name) => `The last one came on ${wann}${name ? ", " + name : ""}.`,
    nurOhneZeit: (n, kurz) => `<b>${n === 1 ? "1 new star" : z(n, "en") + " new stars"}${kurz ? "<br>" : " "}without a known time of day.</b><br>GitHub names only the day.`,
    liesStd: (kurz, tag) => (kurz ? `<b>${tag}.</b> Each step is one star.` : `<b>The day above the wheel.</b> Each star stands above its time of day, each new one a step further out. Its trace runs to the reading line.`),
    liesOhneZeit: (n, alle) => (n === alle ? (n === 1 ? "Its time of day is not known" : `All ${z(n, "en")} without a known time of day`) : `${z(n, "en")} of the ${z(alle, "en")} new stars without a known time of day`) + ": GitHub names only the day.",
    fern: (text, n, kurz, art) => (kurz ? `Behind: the galaxy,<br>${text} ${n === 1 ? "star" : "stars"}`
      : n === 0 ? "Behind, far away: the galaxy"
      : art === "frueher" ? `Behind, far away: the galaxy<br>with ${n === 1 ? "one star" : text + " stars"} from earlier`
      : n === 1 ? `Behind, far away: the galaxy<br>with one ${art === "aelter" ? "older" : "other"} star`
      : `Behind, far away: the galaxy<br>with its ${text} ${art === "aelter" ? "older" : "other"} stars`),
    zeigSpaeter: (uhr) => `${uhr} · has not happened yet`,
    zeigStd: (uhr, text, n, neu, ohne) => `${uhr} · <b>${text}</b> ${n === 1 ? "star" : "stars"} · ${neu ? "+" + z(neu, "en") + " since midnight" : "no new one yet"}${ohne ? ` · ${z(ohne, "en")} without a time of day not counted` : ""}`,
    kopfStd: (n, tag, wer) => `${n === 1 ? "new star" : "new stars"} on ${tag} · ${wer}`,
    tabStdTitel: (tag, wer) => `New stars on ${tag}, ${wer}`,
    tabStdKopf: ["Time", "Star no."], tabZu: (wer, wann) => `relative to ${wer}, ${wann}`, davorWort: "before", danachWort: "after",
    tabOhneZeit: (n) => `${n === 1 ? "1 star" : z(n, "en") + " stars"} without a known time of day: GitHub names only the day.`,
    // Visitors
    fehlt: (tag, kurz) => `<b>${tag} unknown</b>${kurz ? "" : "<br>not fetched"}`,
    weg: (von, bis, kurz) => `<b>${von}${bis ? " to " + bis : ""}${kurz ? "<br>" : " "}still on ${bis ? "their" : "its"} way</b><br>${kurz ? "comes the next day" : "expected the following day"}`,
    nix: (kurz) => `<b>No visitors are recorded${kurz ? "<br>" : " "}for this moment.</b><br>Unknown, not zero.`,
    nixNie: (kurz) => `<b>No visitors${kurz ? "<br>" : " "}recorded yet.</b><br>Unknown, not zero.`,
    liesBes: (kurz, je) => (kurz ? `<b>One ray per day,</b> one grain per ${je === 1 ? "visitor" : z(je, "en") + " visitors"}.`
      : `<b>One ray per day, one grain per ${je === 1 ? "visitor" : z(je, "en") + " visitors"}.</b> The colour is the repository. The points at the tip are the new stars of that day.`),
    liesFehlt: (n) => `${z(n, "en")} of the days shown are unknown: not fetched, not zero.`,
    liesNie: "<b>No visitor figures recorded yet.</b> Sternwarte has not received any from GitHub so far. That is not zero: nothing was counted, so the figure is unknown.",
    kopfJetztUnbekannt: "visitors: unknown for this moment", kopfNie: "visitors: nothing recorded yet",
    kopfBes: (tage, bis, wer, fehlt) => `${tage === 1 ? "visitors on " + bis : `visitors in ${tage} days up to ${bis}`}${fehlt ? `, ${fehlt === 1 ? "1 day" : fehlt + " days"} of them unknown` : ""} · ${wer}`,
    zeigFehlt: "<b>unknown</b>, not fetched", zeigVor: "before recording began", zeigZukunft: "lies in the future", zeigWeg: "<b>still on its way</b>",
    zeigBes: (text, n) => `<b>${text}</b> ${n === 1 ? "visitor" : "visitors"}`,
    tabBesTitel: (wer) => `Visitors per day, ${wer}`, tabBesKopf: ["Day", "Visitors", "New stars"],
    tabWeg: "still on its way", tabFehlt: "unknown, not fetched", tabVor: "before recording began",
    tabBesFuss: (seit, fehlt) => `Recorded since ${seit}, unknown before that. Daily sums of unique visitors as GitHub reports them, not individual people across several days. Unknown days are never 0.${fehlt ? ` Since then ${fehlt === 1 ? "1 day is" : z(fehlt, "en") + " days are"} unknown: not fetched.` : ""}`,
    tabBesNie: "No visitor figures recorded yet: Sternwarte has not received any from GitHub so far. That is unknown, not zero.",
  },
};
