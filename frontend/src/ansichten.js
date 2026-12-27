// Registration of the views: which ones exist, in which order they stand in the bar, and who builds them.
//   ansichten-raum.js    growth, shares, origin: the galaxy itself, deformed and seen from another place
//   ansichten-rad.js     hours, visitors: arcs around the centre of the time wheel, turning with it
//   ansichten-umlauf.js  orbit: what is fetched. Three engraved lanes around the galaxy, one stroke a day
//   bild.js              the light of the wheel views (nebula, traces, engraved lines), a layer of its own in the scene
// Rule: the galaxy shows the whole, the time wheel shows days and hours.
// The name of a view in the bar comes from the texts (haupt.ansicht.<id>).
import { baueRaum } from "./ansichten-raum.js";
import { baueRad } from "./ansichten-rad.js";
import { baueErw } from "./erwaehnungen.js";
import { baueUmlauf } from "./ansichten-umlauf.js";

export const ANSICHTEN = [];
// a = { id, taste, bau(kontext) -> view, sichtbar } and, for views with a surface of their own, optional hooks:
//   start(wirt)   once at the start; wirt = { D, S, ring, himmel, ruhig, P, weck, zeige, angewandt, setzeRepo, buehne }
//   zeige(an)     the view was opened or left
//   adresse()     further parts of the address as a list ("m=abc")
//   oeffne(id)    select one entry before the view is opened
//   zurueck()     true if the view took back a step of its own (Esc)
//   bild(dt, now) once for each frame
//   schritt(v)    arrow up and down in this view
// Without bau the entry is the sky itself.
export function melde(a) { const i = ANSICHTEN.findIndex((x) => x.id === a.id); if (i >= 0) ANSICHTEN[i] = a; else ANSICHTEN.push(a); return a; }
export const sichtbare = () => ANSICHTEN.filter((a) => a.sichtbar !== false);
export const baueAnsicht = (id, kontext) => { const a = ANSICHTEN.find((x) => x.id === id); return a && a.bau ? a.bau(kontext) : null; };

melde({ id: "himmel", taste: "g" });
melde({ id: "verlauf", taste: "v", bau: (k) => baueRaum("verlauf", k) });
melde({ id: "anteile", taste: "c", bau: (k) => baueRaum("anteile", k) });
melde({ id: "stunden", taste: "s", bau: (k) => baueRad("stunden", k) });
melde({ id: "besucher", taste: "b", bau: (k) => baueRad("besucher", k) });
melde({ id: "herkunft", taste: "h", bau: (k) => baueRaum("herkunft", k) });
melde({ id: "umlauf", taste: "u", bau: (k) => baueUmlauf(k) });
// The eighth view brings its own list, bodies and text (erwaehnungen.js, erw-himmel.js, erw-daten.js, erw-stil.js).
let erw;
melde({ id: "erw", taste: "w",
  start: (wirt) => { erw = baueErw(wirt); erw.lies(wirt.P); },
  bau: (k) => erw.plan(k), zeige: (an) => erw.zeige(an), adresse: () => erw.adresse(),
  oeffne: (id) => erw.oeffne(id), zurueck: () => erw.zurueck(), bild: (dt, jetzt) => erw.bild(dt, jetzt), schritt: (v) => erw.schritt(v) });
