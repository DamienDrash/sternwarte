// Sternwarte, "the instrument": one sky, one wheel, one focus. This file holds the state, the sentences, the labels and the input.
import { D, fmt, TAG, STD, MIN, T_JETZT, T_MAX, FARBEN, css, haltFrisch } from "./daten.js";
import { t, lang, esc, sicher, wechsleSprache } from "./i18n.js";
import { baueHimmel } from "./himmel.js";
import { baueRing } from "./ring.js";
import { baueAnsicht, ANSICHTEN as GEMELDET } from "./ansichten.js";
import { baueBild } from "./bild.js";
import { messeBuehne } from "./buehne.js";
import { hash } from "./erw-daten.js";

const E = D.ereignis, $ = (id) => document.getElementById(id);
// The fixed parts of the page get their words here, before anything is measured.
{ document.documentElement.lang = lang; for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t); for (const el of document.querySelectorAll("[data-t-aria]")) el.setAttribute("aria-label", t(el.dataset.tAria));
  $("legende").innerHTML = t("haupt.legende") + (D.kornJe > 1 ? t("haupt.kornJe", D.kornJe) : ""); $("spiel").textContent = t("haupt.vonAnfang"); $("stoertext").textContent = t("seite.angehalten"); $("stoermehr").textContent = t("seite.kommtZurueck"); $("neu").textContent = t("seite.neuLaden");
  $("tasten").innerHTML = `<button class="zu" data-zu="tasten" aria-label="${t("haupt.hilfeZu")}">${t("haupt.schliessen")}</button>${t("haupt.hilfe", true)}<p><button id="sprache">${t("haupt.sprache")}</button></p>`;
  const demo = $("demo"), code = $("code"); demo.hidden = !D.demo; code.hidden = !D.demo || !code.href; if (D.demo) { demo.innerHTML = t("haupt.demoKnopf"); code.textContent = t("haupt.demoCode"); } }
const P = new URLSearchParams(location.hash.slice(1)), mq = matchMedia("(prefers-reduced-motion: reduce)");
let still = mq.matches || P.get("still") === "1"; mq.addEventListener?.("change", () => { still = mq.matches; weck(); });
const ruhig = () => still, klemm = (v, a, b) => Math.min(b, Math.max(a, v));
const S = { ansicht: "himmel", repo: -1, nah: false, stern: null, kandidat: "k0", tabelle: false, vorspiel: false, spielt: false };
const QM = matchMedia("(max-width:700px),(max-width:900px) and (orientation:portrait)"), QF = matchMedia("(max-height:480px) and (min-width:701px)");
let W = innerWidth, H = innerHeight, mobil = QM.matches, flach = !mobil && QF.matches, RH = 150, himmel = null, ansicht = null, plan = null, wartet = null, now = 0, M = null, messSchmutz = false;
// The bar shows what is registered and visible. #nav7=1 also shows, as a trial, prebuilt entries that do not open anything yet.
const ANSICHTEN = GEMELDET.filter((a) => a.sichtbar !== false || P.get("nav7") === "1").map((a) => [a.id, t("haupt.ansicht." + a.id), a.taste, a.id === "himmel" || !!a.bau]);
const STUFE = t("haupt.stufe");
const mz = (n) => t("haupt.neueSterne", n), etwa = (m) => t("haupt.etwa", m);
// The four moments of the newest jump, for the demo panel and the address (t=ruhig and so on): before it, cause open, first stage, last stage.
const MOMENTE = (() => { if (!E.da) return {}; const k = E.kand[0], o = { ruhig: E.start - 2 * TAG, offen: Math.min(E.start + 140 * MIN, k ? k.ab - 5 * MIN : T_JETZT) }; if (k) k.stufen.forEach((s, j) => { o[j ? "spaeter" : "jetzt"] = Math.min(T_JETZT, Math.max(s.ab + 5 * MIN, j ? s.ab : E.ende + 9 * MIN)); }); for (const key in o) if (o[key] > T_JETZT || o[key] < E.start - 3 * TAG) delete o[key]; return o; })();
const privat = (r) => (r.privat ? ` · ${t("haupt.privat")}` : "");
// A name in the head line: cut with an ellipsis where it is longer than its place (GitHub allows 100 characters).
const rn = (r) => `<span class="rn">${r.name}</span>`;
$("dtafel").innerHTML = `<button class="zu" data-zu="dtafel" aria-label="${t("haupt.demoZu")}">${t("haupt.schliessen")}</button><h2>${t("haupt.demoTitel")}</h2><p class="zeiten">${Object.entries(MOMENTE).sort((a, b) => a[1] - b[1]).map(([id, ms]) => `<button data-zeit="${id}"><b>${fmt.wt(ms)} ${fmt.kurz(ms)} ${fmt.uhr(ms)}</b>${t("haupt.moment." + id)}</button>`).join("")}</p><p>${t("haupt.demoText")}</p>${$("code").href ? `<p><a href="${esc($("code").href)}">${t("haupt.demoCode")}</a></p>` : ""}`;   // the demo is written with the address of the project (demo.py)

const ring = baueRing($("ring"), D, ruhig, () => {});
try { if (P.get("ohnegl")) throw new Error("Test"); himmel = baueHimmel($("himmel"), D, ruhig); baueBild(himmel); /* light layer of the wheel views */ } catch (e) { himmel = null; if (!P.get("ohnegl")) console.error(e); }   // without WebGL 2 the drawn still image takes over; the reason goes to the console

// ---------- Camera poses: distances instead of pages ----------
const wk = Math.atan2(E.mitte[2], E.mitte[0]), azZeit = wk + Math.PI / 2;   // azZeit: in the image of the jump, time runs from left to right
// Free field of the data view in pixels and the box in world units that fills it
const feld = () => { const breitRechts = S.ansicht === "verlauf", l = mobil ? 48 : flach ? 70 : 104, r = mobil ? (breitRechts ? 112 : 24) : flach ? 150 : S.ansicht === "herkunft" ? 250 : 170, t = mobil ? (H < 700 ? 150 : 196) : flach ? 124 : 196, b = mobil ? RH + 108 : flach ? RH + 48 : RH + 58; return { l, r, t, b, aw: Math.max(120, W - l - r), ah: Math.max(100, H - t - b) }; };
const kasten = () => { const F = feld(); return mobil ? { w: Math.round(klemm((F.aw / F.ah) * 150, 100, 150)), h: 124 } : flach ? { w: 420, h: 62 } : { w: Math.round(klemm((F.aw / F.ah) * 158, 250, 400)), h: 132 }; };
// Phone: centre and height of the free sky between header and sentence
let freiC = null;
const frei = (oben = 0, unten = 0) => { if (!freiC) { const kr = $("kopf").getBoundingClientRect(), an = $("anker"), ar = an.style.display !== "none" ? an.getBoundingClientRect() : null; freiC = [kr.bottom, ar && ar.height ? ar.top : ringOben() - 100]; } const t = freiC[0] + oben, b = Math.max(t + 80, freiC[1] - unten); return { sy: ((t + b) / 2 - H / 2) / H, hoch: b - t }; };
function pose(name) {
  if (name === "diagramm" && plan && plan.pose) return plan.pose;   // every view brings its own camera position
  const hw = H / W / 2.164, eng = Math.max(1, (1048 / Math.max(300, W - 392)) * (H / 900));   // eng: narrow windows move the scene away instead of pushing it under the text   // 1 on a 390 x 844 phone
  if (name === "diagramm") { const B = kasten(), F = feld(), fov = 30, s = Math.max(B.w / F.aw, (B.h + 26) / F.ah), dist = (H * s) / (2 * Math.tan((fov * Math.PI) / 360));
    return { az: Math.PI / 2 + (mobil ? 0.05 : 0.1), pol: mobil ? 1.4 : 1.33, dist: dist * (mobil ? 1.03 : 1.08), x: 0, y: B.h / 2 + 3, z: 0, sx: (F.l + F.aw / 2 - W / 2) / W, sy: (F.t + F.ah / 2 - H / 2) / H, fov }; }
  // The jump: the camera flies to the tip of the arm and looks from outside across the arc of the day into the galaxy.
  // Time runs from left to right, the arc curves like the time wheel, behind it lie the arm and the core.
  // The arc fills the free area beside the texts (landscape) or between them (upright): computed from the measured rectangles.
  if (name === "ereignis") { const B = himmel.BOGEN, fov = mobil ? 46 : 40, pol = mobil ? 1.04 : 1.15, an = $("anker"), ar = an.style.display !== "none" ? an.getBoundingClientRect() : null, kt = mobil ? 0.7 : 0; let hf = flach ? 0.8 : 1;
    const l = mobil ? 10 : Math.max(M.kopf.r, ar ? ar.right : 0) + (flach ? 10 : 44), r = mobil ? 10 : flach ? 20 : 48, t = mobil ? M.kopf.b + 38 : flach ? Math.max(M.frei.t, M.werk ? M.werk.b : 0) + 2 : M.frei.t + 16, b = mobil ? (ar && ar.height ? ar.top - 6 : M.frei.b - 6) : M.frei.b - (flach ? 2 : 10);
    // What needs room above and below the apex (in world units, as it stands in the image): above, bodies and their text; below, rim, brackets and numbers
    // Upright the arc fills the width. If the free height is tight, bodies and brackets stand flatter (hf) instead of the whole arc shrinking.
    if (mobil) { const cs0 = Math.sin(pol), ppuB = (W - l - r) / (B.breite + 1.2), fest = 2.2 + 1.2 + B.RK * (1 - Math.cos(B.TH)) * Math.cos(pol); hf = klemm(((b - t - 54) / ppuB - fest) / ((B.HK.k0 + kt - B.LAGE.klammer[1]) * cs0), 0.55, 1); } himmel.setzeBogenHoch(hf, kt);
    const cs = Math.sin(pol), oben = B.HK.k0 * hf * cs + 2.2, unten = (kt - B.LAGE.klammer[1]) * hf * cs + 1.2 + B.RK * (1 - Math.cos(B.TH)) * Math.cos(pol), schrift = mobil ? 54 : flach ? 46 : 96;   // the ends of the arc lie nearer and so lower in the image than its apex
    const ppu = Math.max(6, Math.min((W - l - r) / (B.breite + 1.2), (b - t - schrift) / (oben + unten))), dist = H / (2 * Math.tan((fov * Math.PI) / 360) * ppu), yS = t + (mobil ? 44 : flach ? 30 : 66) + oben * ppu + Math.max(0, (b - t - schrift - (oben + unten) * ppu) * 0.5);
    return { az: wk, pol, dist, x: B.scheitel[0], y: 0, z: B.scheitel[2], sx: ((l + W - r) / 2 - W / 2) / W, sy: (yS - H / 2) / H, fov }; }
  if (name === "stern") { const p = S.nah && S.stern.nah ? S.stern.nah : S.stern.pos; return { ...himmel.soll, dist: 12, x: p[0], y: p[1], z: p[2], sx: mobil ? 0 : 0.1, sy: mobil ? frei(20).sy : 0, fov: mobil ? 46 : 38 }; }
  if (name === "repo") { const r = D.repos[S.repo], l = r.sterne, c = l.length ? [0, 0, 0] : D.punkt(r, r.radStart); for (const s of l) for (let j = 0; j < 3; j++) c[j] += s.pos[j] / l.length; let e = l.length ? 0 : 12; for (const s of l) e = Math.max(e, Math.hypot(s.pos[0] - c[0], s.pos[2] - c[2]));
    return { az: Math.atan2(c[2], c[0]) + 0.55, pol: 0.74, dist: e * (mobil ? 3.6 * Math.max(0.8, hw) : 2.2) + 40, x: c[0], y: 0, z: c[2], sx: mobil ? 0 : 0.09, sy: mobil ? frei(20).sy : -0.02, fov: mobil ? 46 : 38 }; }
  if (mobil) { const f = frei(); return { az: wk - 0.62, pol: 1.02, dist: Math.max(470 * hw, (470 * 250 * (H / 844)) / f.hoch), x: 0, y: 0, z: 0, sx: 0, sy: f.sy, fov: 46 }; }
  return flach ? (H <= 350 ? { az: wk - 0.95, pol: 1.12, dist: 330, x: 0, y: 0, z: 0, sx: 0.29, sy: -0.1, fov: 38 } : { az: wk - 0.95, pol: 1.08, dist: 300, x: 0, y: 0, z: 0, sx: 0.18, sy: -0.08, fov: 38 }) : { az: wk - 0.95, pol: 0.9, dist: 286 * eng * (1 + klemm((900 - H) / 900, 0, 0.4) * 0.5), x: 0, y: -2, z: 0, sx: klemm(151 / W, 0.07, 0.19), sy: -0.095 - klemm((900 - H) / 900, 0, 0.4) * 0.1, fov: 38 };   // low windows: a little further away and higher, so that the galaxy stays above the clock
}
const zielT = () => ring.zielT();
const lagePose = () => (S.ansicht !== "himmel" ? "diagramm" : S.stern ? "stern" : S.nah ? "ereignis" : S.repo >= 0 ? "repo" : "ueber");
const baueA = (name) => baueAnsicht(name, { D, S, T: ring.Z.T, mobil: mobil || flach, flach, W, H, M });
// The registered view that is open right now, and its hooks (see ansichten.js and SCHNITTSTELLE.md)
const gemeldet = (id = S.ansicht) => GEMELDET.find((a) => a.id === id) || {};
const messe = () => messeBuehne(ring, mobil, flach);
// Plan the view: its header (number, line, explanatory text) decides how much room is left for the figure. So build first, write the header, measure, and if the field has changed, build once more.
function plane() { if (S.ansicht === "himmel") { plan = null; texte(); M = messe(); return; } plan = baueA(S.ansicht); texte(); const m = messe(); if (m.key !== M.key) { M = m; plan = baueA(S.ansicht); texte(); } }
// A control has changed its size (font loaded, text wrapped, inset, visible area): measure again and fit the figure again
function stelleNeu() { const m = messe(); if (M && m.key === M.key) return; M = m; freiC = null; if (!himmel) return;
  if (S.ansicht !== "himmel") { if (!wartet) { plane(); wende(); himmel.flieg(pose("diagramm"), still, 3.6); } } else if (!himmel.istFrei() && !S.vorspiel) { const z = pose(lagePose()); himmel.soll.sx = z.sx; himmel.soll.sy = z.sy; if (!S.spielt && lagePose() !== "ueber") himmel.soll.dist = z.dist; } }

// ---------- Apply the state ----------
function zeige(hart) {
  document.body.classList.toggle("diagramm", S.ansicht !== "himmel"); for (const a of GEMELDET) if (a.zeige) a.zeige(S.ansicht === a.id);   // views with a surface of their own show and hide it here
  for (const b of $("ansichten").children) { const an = b.dataset.a === S.ansicht; b.setAttribute("aria-current", an); if (an) leisteZeig(b); }
  document.body.classList.toggle("nah", S.nah && S.ansicht === "himmel"); kurzK = {};
  plane(); freiC = null;   // header line and number belong to the selected view at once, not to the previous one
  if (himmel) {
    himmel.setzeWahl(S.ansicht === "himmel" ? (S.nah ? E.repo : S.stern ? S.stern.repo : S.repo) : -1); himmel.setzeStern(S.ansicht === "himmel" && S.stern ? S.stern.i : -1); himmel.sperre(S.ansicht !== "himmel"); himmel.setzeHi(); tippWeg();
    if (S.ansicht === "himmel") { himmel.setzeMorph(0); himmel.neige(0, 0); wartet = null; himmel.flieg(pose(lagePose()), hart, S.nah || S.stern ? 3.4 : 3.9); }
    else { const fertig = () => { wende(); himmel.setzeMorph(1); himmel.flieg(pose("diagramm"), hart, 3.6); };
      if (himmel.morph() > 0.3 && ansicht && ansicht.name !== S.ansicht && !still) { himmel.setzeMorph(0); wartet = fertig; } else fertig(); }
  }
  ringSchmutz = true; adresse(); texte(); weck();
}
// Write the planned view into the sky: target places, lines, surfaces
function wende() { ansicht = plan; if (!ansicht) return; himmel.setzeBuehne(ansicht.buehne); himmel.setzeAlt(ansicht.stern, ansicht.korn); himmel.setzeZeichnung(ansicht.zeichnung()); himmel.setzeFarbart(ansicht.farbart); himmel.setzeSpaet(ansicht.spaet || 0); if (S.tabelle) tabelle(true); }
function adresse() { const p = []; if (S.ansicht !== "himmel") p.push("a=" + S.ansicht); if (S.nah) p.push("e=1"); if (S.repo >= 0) p.push("repo=" + encodeURIComponent(D.repos[S.repo].roh)); const T = zielT(); if (T !== T_JETZT) p.push("t=" + Math.round(T / MIN)); for (const a of GEMELDET) if (a.adresse) p.push(...(a.adresse() || [])); try { history.replaceState(null, "", p.length ? "#" + p.join("&") : location.pathname + location.search); } catch {} }
const geh = {
  ereignis() { if (!E.da) return; S.ansicht = "himmel"; S.nah = true; S.stern = null; S.repo = -1; if (zielT() < E.start) ring.geh(T_JETZT); zeige(); },
  repo(i) { if (S.ansicht === "himmel") { S.nah = false; S.stern = null; } S.repo = i; zeige(); },
  sprung(j) { const sp = D.spruenge[j]; halteSpiel(); S.ansicht = "himmel"; S.nah = false; S.stern = null; S.repo = sp.repo; ring.geh(sp.ende + TAG); zeige(); },
  stern(s) { S.stern = s; zeige(); },
  zurueck() { if (S.tabelle) return tabelle(false); { const a = gemeldet(); if (a.zurueck && a.zurueck()) return; }   // the view first takes back its own steps
    if (S.ansicht !== "himmel") S.ansicht = "himmel"; else if (S.stern) S.stern = null; else if (himmel && himmel.istFrei() && !S.nah && S.repo < 0) { /* only fly back to the overview */ } else if (S.nah) S.nah = false; else S.repo = -1; zeige(); },
  ansicht(a) { S.ansicht = a; S.stern = null; zeige(); },
};

// ---------- Sentences: what happened, why probably, and how sure is that ----------
const cache = new Map(), setz = (el, html) => { if (cache.get(el) !== html) { cache.set(el, html); el.innerHTML = html; } };
const ersterStern = D.sterne.length ? D.sterne[0] : null, tausend = D.sterne[999];
const KAPITEL = [...D.repos.filter((r) => !r.leer).map((r) => ({ t: r.start, dauer: 115 * TAG, satz: t(ersterStern && ersterStern.repo === r.i ? "haupt.kapitelErster" : "haupt.kapitelRepo", r.name), stufe: t(ersterStern && ersterStern.repo === r.i ? "haupt.kapitelInnen" : "haupt.kapitelArm") })),
  ...D.spruenge.map((sp) => ({ t: sp.t, dauer: 80 * TAG, satz: t("haupt.sprungSatz", D.repos[sp.repo].name, sp.n, sp.tage), stufe: ursacheOffen(sp) })),
  ...(tausend ? [{ t: tausend.t, dauer: 50 * TAG, satz: t("haupt.kapitelTausend") }] : []),
  ...(D.besVon < D.RECN ? [{ t: D.REC0 + D.besVon * TAG, dauer: 40 * TAG, satz: t("haupt.kapitelBesucher"), stufe: t("haupt.kapitelDavor") }] : []),
  ...(E.da ? [{ t: E.start, dauer: 9 * TAG, satz: t("haupt.kapitelSprung", D.repos[E.repo].name, E.vorher, E.vorher + D.repos[E.repo].sterne.filter((s) => s.sprung).length), stufe: t("haupt.kapitelWarum") }] : [])].sort((a, b) => a.t - b.t);
// A jump whose cause nobody recorded: say whether publications were looked for at all then, and whether some lie near it.
// Publications near it are counted first: those stored before `found_at` existed have no first sighting, but they are known.
function ursacheOffen(sp) { const name = D.repos[sp.repo].roh;
  const nahe = D.roh.publications.filter((p) => p.repo === name && p.published_at && Date.parse(p.published_at) >= sp.t - 2 * TAG && Date.parse(p.published_at) <= sp.ende).length;
  if (nahe) return t("haupt.offenNahe", nahe);
  return t(D.T_ERW == null || sp.ende < D.T_ERW ? "haupt.offenDamals" : "haupt.offenNichts"); }
// The best supported publication for an earlier jump, as the server judged it. Its counts hold for the whole jump, so they are shown only once it is over.
function spurVon(sp, T) { const k = sp.kand[0]; if (!k || T < sp.ende) return null; let s = null; for (const x of k.stufen) if (x.ab <= T) s = x.stufe; if (!s) return null;
  const wann = `${fmt.kurz(k.t)} ${fmt.uhr(k.t)} ${t("zeit.utc")}`, r = k.roh;
  // A channel without a known moment sent more visitors: naming the dated publication as the likely one would mislead.
  if (sp.offen && s !== "supported") return { satz: t("haupt.spurKanal", sp.offen.kanal, sp.offen.besucher, k.wer, fmt.kurz(k.t)), id: hash(D.repos[sp.repo].roh + "|" + r.url), knopf: t("haupt.zurErwaehnung") };
  return { satz: s === "supported" ? t("haupt.spurGestuetzt", k.wer, wann, r.visitors_sent_14d, r.visitors_14d, k.kanal) : t(s === "probable" ? "haupt.spurWahrscheinlich" : "haupt.spurMoeglich", k.wer, wann, r.stars_after, r.stars_before), id: hash(D.repos[sp.repo].roh + "|" + r.url), knopf: t(r.source === "x" ? "haupt.zumPost" : "haupt.zurErwaehnung") }; }
// Usual for a week: up to two standard deviations of a count around the median. A week with twice the usual stars is not a quiet one.
const gewohnt = (n, m) => n <= m + 2 * Math.sqrt(Math.max(m, 1)) + 1;
// Where the additional light comes from: one repository with at least half of the new stars is named, otherwise the sentence says that none stands out.
const meiste = (T, n7) => { const l = D.repos.map((r) => [D.woche(T, r.i), r]).sort((a, c) => c[0] - a[0])[0]; return l && l[0] * 2 >= n7 ? t("haupt.meisteBei", rn(l[1]), l[0]) : t("haupt.keinsStichtHeraus"); };
const dringend = { critical: 0, warning: 1, notice: 2, chance: 3 };
function texte() {
  const T = ring.Z.T, lage = E.lage(T), ges = D.zaehle(T), eRepo = E.da ? D.repos[E.repo] : null, nRepos = D.repos.filter((r) => r.start <= T).length;
  let zahl = !D.repos.length && !D.roh.listed_at ? "?" : fmt.zahl(ges), unter = t(D.demo ? "haupt.unterDemo" : "haupt.unterAlle", nRepos), satz = "", stufe = "", tat = "", folge = "", tatId = "";
  const b = D.bekanntBis(T), bes14 = (i) => { if (b < 0) return null; let n = null; for (let d = Math.max(0, b - 13); d <= b; d++) for (const r of D.repos) if ((i < 0 || r.i === i) && D.bes[r.i][d] != null) n = (n || 0) + D.bes[r.i][d]; return n; };
  const kandSatz = (k, st, nah) => { const u = fmt.uhr(k.veroeffentlicht), nach = k === E.kand[0] ? lage.danach : D.repos[E.repo].sterne.filter((s) => s.sprung && s.t <= T && s.t >= k.t).length, vor = lage.neu - nach;
    if (st === "gestuetzt") return t("haupt.gestuetzt", k.geschickt, k.besucher14, k.kurz, u);
    if (st === "wahrscheinlich") return t(nah ? "haupt.wahrscheinlichNah" : "haupt.wahrscheinlich", k.kurz, u, nach, vor);
    return t("haupt.moeglich", k.kurz, u, nach, vor) + (k.reichweite == null && k.geschickt == null ? " " + t("haupt.dagegenReichweite") : ""); };
  const ereignisText = () => {
    satz = S.nah ? t("haupt.sprungNah", E.vorher, lage.gesamt, E.ueblich) : t("haupt.sprungFern", eRepo.name, lage.neu, `${fmt.wt(E.start)} ${fmt.uhr(E.start)}`);
    const k = S.nah && S.kandidat === "k1" && E.kand[1] && E.stufeVon(E.kand[1], T) ? E.kand[1] : E.kand[0];
    if (lage.stufe === "offen") stufe = D.T_ERW == null ? t("haupt.offenNie") : t("haupt.offenJetzt");
    else stufe = kandSatz(k, k === E.kand[0] ? lage.stufe : E.stufeVon(k, T), S.nah);
    folge = lage.stufe === "offen" ? "" : t("haupt.naehe");
    if (E.ohneZeit) folge = (folge ? folge + " " : "") + t("haupt.ohneZeit", E.ohneZeit);
  };
  // Earlier jumps are events of their own. "Usual" means: measured by the median of the eight weeks before.
  const alt = lage ? null : D.auffaellig(T), sprungText = (a) => { const r = D.repos[a.repo]; satz = t("haupt.sprungSatz", r.name, a.n, a.sprung.tage) + " " + t("haupt.ueblichWaren", a.m); const spur = spurVon(a.sprung, T); stufe = spur ? spur.satz : ursacheOffen(a.sprung); if (spur) { folge = t("haupt.naehe"); tat = spur.knopf; tatId = spur.id; } };
  if (S.ansicht !== "himmel") { if (plan) { zahl = plan.kopf[0]; unter = plan.kopf[1]; } }
  else if (S.spielt) { const k = [...KAPITEL].reverse().find((c) => c.t <= T && T - c.t < c.dauer), n30 = ges - D.zaehle(T - 30 * TAG); satz = k ? k.satz : ges ? `${fmt.monat(T)}.` : t("haupt.keinStern"); stufe = k && k.stufe ? k.stufe : ges ? t("haupt.in30", mz(n30)) : ersterStern ? t("haupt.ersterZuendet", fmt.tag(ersterStern.t)) : ""; }
  else if (S.stern) { const s = S.stern, r = D.repos[s.repo], alter = (T - s.t) / TAG; zahl = fmt.zahl(s.nr); unter = t("haupt.sternNr", s.nr, rn(r)) + privat(r);
    satz = alter >= 0 ? t("haupt.lichtAlt", fmt.dauer(alter)) : t("haupt.nochNicht"); stufe = `${fmt.wt(s.t)} ${fmt.tag(s.t)}${wannGenau(s)} · ${t("haupt.sternKonto", fmt.zahl(s.gnr))}${s.klasse ? " · " + t("haupt.meilenstein") : ""}. ${s.login ? t("haupt.sternVon", s.login) : t("haupt.sternNamenlos")}`; folge = mobil ? "" : t("haupt.sternTasten"); }
  else if (S.nah && lage) { zahl = String(lage.neu); unter = t("haupt.unterSprung", rn(eRepo), `${fmt.wt(E.start)} ${fmt.uhr(E.start)}`); ereignisText(); }
  else if (S.repo >= 0 && !(S.repo === E.repo && lage)) { const r = D.repos[S.repo], n = D.zaehle(T, r.i), v = bes14(r.i); zahl = fmt.zahl(n); unter = (r.leer ? t("haupt.unterRepoLeer", rn(r)) : mobil && r.roh.length > 12 ? t("haupt.unterRepoKurz", rn(r)) : t("haupt.unterRepo", rn(r), fmt.tag(r.start))) + privat(r);
    if (alt && alt.repo === r.i) sprungText(alt);
    else { const n7 = D.woche(T, r.i), m = D.median8(T, r.i); satz = r.leer ? t("haupt.repoLeer") : n ? (m == null ? t("haupt.wocheJung", mz(n7)) : t("haupt.woche", mz(n7), m)) : t("haupt.repoNochNicht");
      stufe = v == null ? t("haupt.besucherNichts") : t("haupt.besucher14", fmt.zahl(v), fmt.kurz(D.REC0 + b * TAG)) + (m != null && gewohnt(n7, m) ? " " + t("haupt.nichtsUngewoehnlich") : ""); } }
  else if (lage) { if (S.repo === E.repo) { zahl = String(lage.gesamt); unter = (mobil && eRepo.roh.length > 12 ? t("haupt.unterRepoKurz", rn(eRepo)) : t("haupt.unterRepo", rn(eRepo), fmt.tag(eRepo.start))) + privat(eRepo); } ereignisText(); }
  else if (alt) sprungText(alt);
  else { const n7 = D.woche(T, -1), m = D.median8(T, -1), ueblich = m != null && gewohnt(n7, m), offen = D.hinweise.some((a) => dringend[a.severity] < 2);
    satz = !D.repos.length ? t("haupt.keinRepo") : ges ? t(m == null ? "haupt.ersteWochen" : ueblich ? "haupt.ruhig" : "haupt.mehrLicht") : t("haupt.keinStern");
    stufe = !D.repos.length ? t("haupt.keinRepoMehr") : !ges ? (ersterStern ? t("haupt.ersterZuendet", fmt.tag(ersterStern.t)) : t("haupt.keinSternMehr")) : m == null ? t("haupt.wocheJung", mz(n7)) : t("haupt.woche", mz(n7), m) + " " + (ueblich ? (offen ? "" : t("haupt.nichtsZuTun")) : meiste(T, n7)); }
  setz($("jahr"), S.spielt && T >= D.E0 ? String(new Date(T).getUTCFullYear()) : ""); setz($("zahl"), zahl); setz($("unter"), unter); setz($("lese"), S.ansicht !== "himmel" && plan ? plan.lies || "" : ""); setz($("satz"), satz); setz($("stufe"), stufe); setz($("folge"), folge);
  const tb = $("tat"); setz(tb, tat); tb.className = tat ? "da leise" : ""; tb.dataset.id = tatId; $("hin").disabled = !(lage && !S.nah && !S.stern && S.ansicht === "himmel" && !S.spielt); $("hin").tabIndex = $("hin").disabled ? -1 : 0;
  $("anker").style.display = satz && S.ansicht === "himmel" ? "" : "none";
  { const wann = Math.abs(T - T_JETZT) < MIN ? t("haupt.jetzt") : t("haupt.zurueck", fmt.dauer((T_JETZT - T) / TAG));   // upright in two lines: day and time above, year and distance below. So the line fits beside time travel, capture and sources.
    setz($("uhr"), mobil || flach ? `${fmt.wt(T)} ${fmt.kurz(T)} · ${fmt.uhr(T)}<span>${new Date(T).getUTCFullYear()} · ${wann}${Math.abs(T - T_JETZT) < MIN ? " · " + t("zeit.utc") : ""}</span>` : `${fmt.wt(T)} ${fmt.tag(T)} · ${fmt.uhr(T)} ${t("zeit.utc")}<span>${wann}</span>`); }
  // State of the sources: one line at the wheel names only what is not fresh, and how many warnings there are. The panel behind it names everything.
  const q = D.quellenStand(), hinweise = D.hinweise.filter((a) => S.repo < 0 || !a.repo || a.repo === D.repos[S.repo].roh).sort((a, c) => dringend[a.severity] - dringend[c.severity]), key = q.map((x) => x.kurz + x.zustand).join("|") + "|" + hinweise.length + "|" + S.repo;
  if (cache.get("q") !== key) { cache.set("q", key); const frisch = q.filter((x) => x.zustand === "frisch").length, rest = q.filter((x) => x.zustand !== "frisch").map((x) => (x.zustand === "gestoert" ? `<b>${t("haupt.qGestoert", x.name)}</b>` : `${x.name} ${x.kurz}`)), nh = hinweise.length, ernst = hinweise.filter((a) => dringend[a.severity] < 2).length;
    const hw = nh ? (ernst ? `<b>${t("haupt.hinweise", nh)}</b>` : t("haupt.hinweise", nh)) : "";
    // Upright the line stands beside the clock and names only the most urgent thing: what is failing, else a warning that asks for action, else what is late.
    const qk = $("qknopf"), dring = q.find((x) => x.zustand === "gestoert") || q.find((x) => x.zustand !== "frisch"), lang2 = `${t("haupt.quellen")}: ${t("haupt.qFrisch", frisch)} · ${rest.join(" · ") || t("haupt.qAlleFrisch")}${hw ? " · " + hw : ""}`;
    const gest = q.filter((x) => x.zustand === "gestoert"), kurz = gest.length ? `<b>${gest.length === 1 && gest[0].name.length <= 9 ? t("haupt.qGestoert", gest[0].name) : t("haupt.qGestoertN", gest.length)}</b>` : ernst ? hw : dring ? t("haupt.qNichtFrisch", q.length - frisch) : hw || t("haupt.qKurzFrisch");   // short enough to leave the clock whole
    qk.innerHTML = mobil || flach ? kurz : `${t("haupt.quellen")}: ${t("haupt.qFrisch", frisch)} · ${rest.join(" · ") || t("haupt.qAlleFrisch")}${hw ? " · " + hw : ""}`;
    qk.setAttribute("aria-label", lang2.replace(/<[^>]+>/g, "")); document.documentElement.style.setProperty("--qb", Math.ceil(qk.getBoundingClientRect().width) + "px");
    const link = (a) => { const u = sicher(a.url), titel = esc(a[lang].title); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${titel}</a>` : titel; };
    $("qtafel").innerHTML = `<button class="zu" data-zu="qtafel" aria-label="${t("haupt.qSchliessen")}">${t("haupt.schliessen")}</button><h2>${t("haupt.qTitel")}</h2>` + q.map((x) => `<p data-z="${x.zustand}">${x.text}</p>`).join("") + (D.roh.synced_at ? `<p>${t("haupt.qStand", `${fmt.wt(Date.parse(D.roh.synced_at))} ${fmt.tag(Date.parse(D.roh.synced_at))}, ${fmt.uhr(Date.parse(D.roh.synced_at))} ${t("zeit.utc")}`)}</p>` : "")
      + `<h2>${t("haupt.hTitel")}</h2>` + (nh ? hinweise.map((a) => `<p data-h="${a.severity}"><b>${t("haupt.schwere." + a.severity)}</b> · ${link(a)}<br>${esc(a[lang].action)}</p>`).join("") : `<p>${t("haupt.hKeine")}</p>`); }
  const lies = `${zahl} ${unter.replace(/<[^>]+>/g, "")}. ${satz.replace(/<[^>]+>/g, "")} ${stufe.replace(/<[^>]+>/g, "")}`; if (!ring.Z.greif && !ring.Z.spiel && ring.Z.ziel == null && ring.Z.v === 0) setz($("lies"), lies);
  { const zt = zielT(); for (const bz of document.querySelectorAll("[data-zeit]")) bz.setAttribute("aria-current", String(Math.abs(MOMENTE[bz.dataset.zeit] - zt) < MIN)); }
  const ar = `${fmt.wt(T)} ${fmt.tag(T)}, ${fmt.uhr(T)}`; if (cache.get("ar") !== ar) { cache.set("ar", ar); const rg = $("ring"); rg.setAttribute("aria-valuetext", ar); rg.setAttribute("aria-valuenow", Math.round((T - ring.T_MIN) / MIN)); }
}
// How well the moment of a star is known, as a short addition after its date.
const wannGenau = (s) => (s.genau ? ", " + fmt.uhr(s.t) : s.art === "seen" ? ", " + t("haupt.gesehen", fmt.uhr(s.t)) : ", " + t("haupt.nurTag"));

// ---------- Labelling in the sky: text sits at the object, never in a box and never on a star ----------
const namen = D.repos.map((r) => { const b = document.createElement("button"); b.className = "name"; b.dataset.repo = r.i; b.dataset.treffer = ""; b.style.setProperty("--c", css(FARBEN[r.i])); $("namen").appendChild(b); return { r, b, w: 0, text: "" }; });
const marken = new Map(); let markenLauf = 0, kurzK = {}, novaDimm = 1;
function marke(key, x, y, html, cls = "", knopf = null) { let m = marken.get(key); if (!m) { m = { el: document.createElement(knopf ? "button" : "div") }; m.el.dataset.key = key; if (knopf) { m.el.dataset.treffer = ""; for (const k in knopf) m.el.dataset[k] = knopf[k]; } $("marken").appendChild(m.el); marken.set(key, m); } if (m.html !== html || m.cls !== cls) { m.html = html; m.el.innerHTML = html; m.cls = cls; m.el.className = "marke " + cls; m.w = m.el.offsetWidth; m.h = m.el.offsetHeight; }
  m.el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(${cls.includes("rechts") ? "-100%" : / mitte|^mitte/.test(cls) ? "-50%" : "0"},${cls.includes("ueber") ? "-100%" : cls.includes("mittig") ? "-50%" : "0"})`; m.lauf = markenLauf; return m.el; }
const schneidet = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
const ringOben = () => H - RH;
// Figure grid: computed once per view, point in time and camera state
let figC = null;
function figurRaster(pr, T) { if (!(mobil || flach) || !himmel) return (figC = null); const nah = S.ansicht === "himmel" && S.nah && himmel.BOGEN.nahM() > 0.8, an = S.ansicht !== "himmel" && ansicht && ansicht.name === S.ansicht && himmel.morph() > 0.9; if (!nah && !an) return (figC = null);
  const k = himmel.kam, sig = [nah ? "nah" : ansicht.key, W, H, Math.round(T / 6e4), k.dist.toFixed(1), k.az.toFixed(3), k.pol.toFixed(3), k.sx.toFixed(3), k.sy.toFixed(3), k.x.toFixed(1), k.z.toFixed(1)].join("|"); if (figC && figC.sig === sig) return figC;
  const z = 8, cols = Math.ceil(W / z), rows = Math.ceil(H / z), c = new Uint8Array(cols * rows), pk = [], setz = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return; c[((y / z) | 0) * cols + ((x / z) | 0)] = 1; pk.push(x, y); }, punkt = (q) => { const p = pr(q); if (p) setz(p[0], p[1]); };
  const strecke = (a, b) => { const p = pr(a), q = pr(b); if (!p || !q) return; const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 6)); if (n > 400) return; for (let i = 0; i <= n; i++) setz(p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n); };
  if (nah) { const B = himmel.BOGEN; for (const s of D.repos[E.repo].sterne) if (s.nah && s.t <= T) punkt(s.nah); for (let h = B.H0 + 0.3; h < B.H1 - 0.3; h += 0.12) { punkt(B.punkt(h, B.LAGE.reifO)); punkt(B.punkt(h, B.LAGE.reifU)); punkt(B.punkt(h, B.LAGE.reifO, -0.75)); } }
  else { for (const s of D.sterne) { if (s.t > T) break; if (s.alt && s.alt[3] > 0) punkt(s.alt); }
    if (ansicht.korn) { let i = 0; for (const kk of D.koerner) { if (++i % 2) continue; const a = ansicht.korn(kk); if (!a) continue; if (a.length > 5 && ansicht.fluss) { for (const t of [0.1, 0.3, 0.5, 0.7, 0.9]) { const u = 1 - t; punkt([u * u * a[0] + 2 * u * t * (a[6] ?? (a[0] + a[3]) / 2) + t * t * a[3], u * u * a[1] + 2 * u * t * (a[7] ?? (a[1] + a[4]) / 2) + t * t * a[4], u * u * a[2] + 2 * u * t * (a[8] ?? (a[2] + a[5]) / 2) + t * t * a[5]]); } } else punkt(a); } }
    const zn = ansicht.zeichnung(), lp = zn.lp || [], lc = zn.lc || []; for (let i = 0; i + 5 < lp.length; i += 6) if (Math.max(lc[i], lc[i + 1], lc[i + 2]) > 0.2) strecke([lp[i], lp[i + 1], lp[i + 2]], [lp[i + 3], lp[i + 4], lp[i + 5]]);
    if (ansicht.figur) for (const q of ansicht.figur()) punkt(q); }
  return (figC = { sig, z, cols, rows, c, pk }); }
function beschrifte() {
  markenLauf++; const T = ring.Z.T, lage = E.lage(T), belegt = [], pr = (p) => himmel.projiziere(p[0], p[1], p[2]), m = himmel.morph(), imHimmel = S.ansicht === "himmel" && m < 0.15, imBild = S.ansicht !== "himmel" && m > 0.9 && ansicht && ansicht.name === S.ansicht;
  const kr = $("kopf").getBoundingClientRect(), sp1 = (q) => { q.sperr = true; belegt.push(q); }; sp1([kr.left - 10, kr.top, kr.right + 10, kr.bottom + 6]); if (flach || mobil) { const wr = $("werk").getBoundingClientRect(); sp1([wr.left - 6, 0, W, wr.bottom + 2]); }
  const anker = $("anker"); if (!mobil) anker.style.top = Math.round(kr.bottom + (flach ? 8 : 26)) + "px"; else if (anker.style.top) anker.style.top = "";
  if (document.body.classList.contains("tief")) for (const id of ["zurueck", "blaettern"]) { const zr = $(id).getBoundingClientRect(); if (zr.width) sp1(mobil ? [zr.left - 14, zr.top - 8, zr.right + 14, zr.bottom + 12] : [zr.left - 6, zr.top + 4, zr.right + 6, zr.bottom - 4]); }
  if (anker.style.display !== "none") { const ar = anker.getBoundingClientRect(); sp1([ar.left - 8, ar.top - 8, ar.right + 8, ar.bottom + 8]);
    // N The burst dims as long as it lies behind the sentence
    const np = lage && !S.nah ? pr(E.mitte) : null; novaDimm += ((np && np[0] > ar.left - 30 && np[0] < ar.right + 30 && np[1] > ar.top - 24 && np[1] < ar.bottom + 24 ? 0.12 : 1) - novaDimm) * 0.12; } else novaDimm = 1;
  // Measured controls are blocked: bar, line of sources, clock, tools and the wheel with its pointer. Upright, everything below the bar is blocked.
  { const zu = (r, a = 6, b = 4) => { if (r) belegt.push([r.l - a, r.t - b, r.r + a, r.b + b]); }; if (mobil) belegt.push([0, M.frei.b - 2, W, H]); else { if (flach) belegt.push([0, ringOben() - 40, W, H]); zu(M.nav, 10, 4); zu(M.uhr, 10, 2); zu(M.werk, 8, 4); belegt.push([0, M.rad.zeiger - 4, W, H]); const fr = $("fuss").getBoundingClientRect(); belegt.push([fr.left - 8, fr.top - 6, fr.right + 8, fr.bottom + 6]); } }
  // Text protection: behind header, sentence and bar the stars step back. Only in the sky; the data views keep their figure clear themselves.
  { const l = []; if (S.ansicht === "himmel" && !S.vorspiel) { l.push([kr.left, kr.top, kr.right, kr.bottom]); if (anker.style.display !== "none") { const ar = anker.getBoundingClientRect(); l.push([ar.left, ar.top, ar.right, ar.bottom]); } if (M.nav) l.push([M.nav.l + 6, M.nav.t + 8, M.nav.r - 6, M.nav.b - 8]); } himmel.setzeSchutz(l); }
  // If the height is not enough, first the legend gives way, then the line below the button: the sentence never lies on the legend or the line of sources
  if (mobil) { document.body.classList.remove("ohnelegende", "ohnefolge"); } else { const ab = anker.style.display !== "none" ? anker.getBoundingClientRect().bottom : 0, bd = document.body, lt = $("legende").getBoundingClientRect(), ohneF = bd.classList.contains("ohnefolge"), fh = $("folge").offsetHeight || 28, ab0 = ab - (ohneF ? 0 : fh), qt = M.quelle ? M.quelle.t : H;
    bd.classList.toggle("ohnelegende", lt.height > 0 && ab0 + 6 > lt.top && ab0 > 0); bd.classList.toggle("ohnefolge", ab0 + fh + 4 > (bd.classList.contains("ohnelegende") || !lt.height ? qt : lt.top)); }
  // Where stars stand in the image: names and labels avoid them
  const sternOrte = []; if (imHimmel && !S.nah && !S.stern) for (const s of D.sterne) { if (s.t > T) break; const p = pr(s.pos); if (p) sternOrte.push(p[0], p[1]); }
  const aufStern = (bx) => { for (let j = 0; j < sternOrte.length; j += 2) if (sternOrte[j] > bx[0] - 5 && sternOrte[j] < bx[2] + 5 && sternOrte[j + 1] > bx[1] - 4 && sternOrte[j + 1] < bx[3] + 4) return true; return false; };
  let fuehr = "", klammer = "";
  // Put a label at a pixel. It avoids occupied areas (o.aus: offsets in pixels), stays on the screen (o.klemm pushes it in horizontally)
  // and stays away if it finds no place. The place found last is checked first, so that nothing jumps.
  // Figure grid (upright and in the flat window): where stars, grains and bright lines of the view stand in the image, in cells of 8 pixels.
  // Labels avoid these cells as far as there is room. If a label finds places only on a figure, it stays away (the value comes on tapping).
  const FR = figurRaster(pr, T), aufFigur = (bx) => { if (!FR) return 0; let n = 0; const x0 = Math.max(0, ((bx[0] + 5) / FR.z) | 0), x1 = Math.min(FR.cols - 1, ((bx[2] - 5) / FR.z) | 0), y0 = Math.max(0, ((bx[1] + 3) / FR.z) | 0), y1 = Math.min(FR.rows - 1, ((bx[3] - 3) / FR.z) | 0); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) n += FR.c[y * FR.cols + x]; return n; };
  // Put a label at a pixel. It avoids occupied areas (o.aus: offsets in pixels, optionally with an alignment of their own "links", "rechts", "mitte"),
  // stays on the screen (o.klemm pushes it in horizontally) and stays away if it finds no place. The place found last is checked first, so that nothing jumps.
  // o.fuehr draws a fine line from the place to the label when it stands further away. o.aufFigur: the label belongs on its figure (year on its ring).
  const setze = (key, p, html, cls, o = {}) => { const el = marke(key, p[0], p[1], html, cls, o.knopf || null), m = marken.get(key);
    const klasse = (v) => (v[2] ? cls.replace(/\b(rechts|mitte)\b ?/g, "").trim() + (v[2] === "links" ? "" : " " + v[2]) : cls), axVon = (c) => (c.includes("rechts") ? -m.w : / mitte|^mitte/.test(c) ? -m.w / 2 : 0);
    const ay = cls.includes("ueber") ? -m.h : cls.includes("mittig") ? -m.h / 2 : 0, wahl = [[o.dx || 0, o.dy || 0], ...(o.aus || [])]; if (m.platz) wahl.unshift(m.platz); let ok = null, kasten = null, best = null;
    for (const v of wahl) { const ax = axVon(klasse(v)); let x = p[0] + v[0] + ax; const y = p[1] + v[1] + ay; if (o.klemm) x = klemm(x, o.xmin ?? 8, rechts() - m.w - 8); else if (flach && x + m.w > rechts()) x = rechts() - m.w - 1; const bx = [x - 3, y - 1, x + m.w + 3, y + m.h + 1];
      if (o.hart) { ok = [x - ax - p[0], v[1], v[2]]; kasten = bx; break; }
      if (!(x > 4 && x + m.w < W - 4 && y > 4 && y + m.h < H - 4 && !belegt.some((q) => schneidet(bx, q)))) continue; const nf = o.aufFigur ? 0 : aufFigur(bx), kand = { ok: [x - ax - p[0], v[1], v[2]], bx, nf };
      if (!nf) { best = kand; break; } if (!best || nf < best.nf) best = kand; }
    if (!ok && best && (best.nf <= (o.figurMax ?? 0) || o.pflicht)) { ok = best.ok; kasten = best.bx; } if (kasten) belegt.push(kasten);
    m.platz = ok && !o.klemm ? ok : null; el.style.visibility = ok ? "visible" : "hidden"; if (o.aufFigur) el.dataset.af = "1"; else if (el.dataset.af) delete el.dataset.af; if (ok && (ok[0] || ok[1] || ok[2])) marke(key, p[0] + ok[0], p[1] + ok[1], html, klasse(ok), o.knopf || null);
    if (ok && o.fuehr) { const qx = klemm(p[0], kasten[0], kasten[2]), qy = klemm(p[1], kasten[1], kasten[3]), d = Math.hypot(qx - p[0], qy - p[1]); if (d > 16) fuehr += `M${(p[0] + ((qx - p[0]) / d) * 5).toFixed(1)},${(p[1] + ((qy - p[1]) / d) * 5).toFixed(1)}L${(qx - ((qx - p[0]) / d) * 3).toFixed(1)},${(qy - ((qy - p[1]) / d) * 3).toFixed(1)}`; }
    return kasten; };
  // The jump from close up: the arc of the day with hours, light bodies of the publications with stage, time and counter-argument, brackets for before and after
  if (imHimmel && S.nah && lage && himmel.BOGEN.nahM() > 0.8 && himmel.kam.dist < 140) {
    const B = himmel.BOGEN, knapp = mobil || flach || W < 1100, ppu = H / (2 * Math.tan((himmel.kam.fov * Math.PI) / 360) * himmel.kam.dist), hn = S.kandidat !== "k1", ank = anker.style.display !== "none" && !mobil ? anker.getBoundingClientRect().right + 12 : 8;
    if (lage.stufe === "offen") { const p = pr(B.offen()), gr = ppu * 2.2; if (p) setze("offen", mobil ? [p[0] + gr + 12, p[1] - 6] : [p[0], p[1] - gr - 14], `<b><u class="st-offen">${STUFE.offen}</u></b><br>${t("haupt.offenMarke")}`, mobil ? "mittig auflicht" : "mitte ueber auflicht", { klemm: true, xmin: ank, aus: mobil ? [[0, -14], [0, 14], [20, -28], [40, 0]] : [[0, -12], [0, 14], [0, -26], [60, 0], [120, 0]] }); }
    else E.kand.forEach((k, j) => { const p = pr(B.koerper(j)); if (!p) return; const nl = k.id === "k1", st = E.stufeVon(k, T) || "moeglich", wl = S.kandidat === k.id ? " wahl" : "", ab = ppu * himmel.koerperGr(j) * (nl ? 0.55 : 0.3) + 8;
      const nachK = D.repos[E.repo].sterne.filter((x) => x.sprung && x.t <= T && x.t >= k.t).length, vorK = lage.neu - nachK;
      const arg = st === "gestuetzt" ? t("haupt.argGestuetzt", k.geschickt, k.besucher14, vorK) : t("haupt.argZeit", nachK, vorK) + "<br>" + t(k.geschickt == null ? "haupt.argOhneBesucher" : "haupt.argWenigBesucher", k.geschickt);
      const html = (kurz) => `<b>${fmt.uhr(k.veroeffentlicht)} ${k.kurz}</b>${mobil && nl ? "<br>" : " · "}<u class="st-${st}">${STUFE[st]}</u>${knapp || kurz ? "" : `<span class="arg"><br>${arg}</span>`}`;
      // The earlier candidate writes to the left above its body, the later one to the right: the texts run apart. If there is no room, the text first gets shorter.
      const cls = (nl ? "rechts " : "") + "ueber auflicht" + wl, ort = [p[0] + (nl ? 14 : -14), p[1] - ab], o = { knopf: { k: k.id }, klemm: true, xmin: ank, pflicht: true, aus: [[0, -10], [0, 10], [0, -22], [nl ? 40 : 30, 0], [nl ? 90 : 60, 8], [nl ? 140 : 0, 14]] };
      if (!setze("k-" + k.id, ort, html(kurzK[k.id]), cls, o) && !knapp && !kurzK[k.id]) { kurzK[k.id] = true; setze("k-" + k.id, ort, html(true), cls, o); } });
    // Brackets below the arc: how many stars came before, how many after the publication. Closeness in time, no proof.
    if (lage.stufe !== "offen") for (const [h0, h1, art] of B.klammern()) { const p = pr(B.punkt((h0 + h1) / 2, B.LAGE.marke, -B.tief())); if (!p) continue; const n = art === "davor" ? lage.davor : hn ? lage.danach : lage.neu;
      setze(art, [p[0], p[1] + 2], art === "davor" ? `<b>${t("haupt.davor", n)}</b>${mobil ? "" : "<br>" + t("haupt.imSchatten")}` : `<b>${t("haupt.danach", n)}</b>${mobil ? "" : "<br>" + t("haupt.imLicht")}`, "mitte" + (art === "danach" ? " auflicht" : ""), { klemm: true, aus: [[0, 8], [0, 18], [0, 30]], pflicht: true }); }
    { const stunden = []; for (let st = Math.ceil((E.h0 + 0.6) / 3) * 3; st <= E.h1 - 0.6; st += 3) stunden.push(st); stunden.forEach((st, j) => { const p = pr(B.punkt(st, B.LAGE.stunde)); if (p) setze("st" + st, p, String(st).padStart(2, "0") + (j === (stunden.length >> 1) ? " " + t("haupt.uhr") : ""), "mitte " + (mobil ? "jahr" : "leise"), { aufFigur: true }); }); }
  }
  if (imBild && ansicht.sperr) for (const q of ansicht.sperr) belegt.push(q);   // areas that the view keeps clear itself (for example the distant galaxy)
  if (imBild) for (const mk of ansicht.marken) { const p = mk.fest ? mk.fest(W, H, kr, pr) : pr(mk.p); if (p) setze("a-" + mk.key, p, mk.html, mk.cls, mk); }
  // Earlier jumps: a small label beside the knot, leads to the jump of that time
  if (imHimmel && !S.nah && !S.stern && !S.spielt && !document.body.classList.contains("vorspiel")) D.spruenge.forEach((sp, j) => { if (sp.t > T || (S.repo >= 0 && S.repo !== sp.repo) || (mobil && S.repo < 0)) return; const r = D.repos[sp.repo], a = pr(sp.pos); if (!a) return; let q = null, re = false, box = null;
    for (const dq of [1, -1, 1.6, -1.6, 2.3, -2.3]) for (const dr of [2, -5, 9]) { if (q) break; const k = pr(D.punkt(r, sp.rad + dr, dq * (r.breite * 1.4 + 5), 0)); if (!k) continue; const l = k[0] < a[0], bx = l ? [k[0] - 124, k[1] - 10, k[0] - 4, k[1] + 10] : [k[0] + 4, k[1] - 10, k[0] + 124, k[1] + 10]; if (bx[0] < 4 || bx[2] > W - 4 || bx[1] < 58 || bx[3] > ringOben() - 30 || belegt.some((x) => schneidet(bx, x)) || aufStern(bx)) continue; q = k; re = l; box = bx; }
    if (!q) return; belegt.push(box);
    marke("sp" + j, q[0] + (re ? -6 : 6), q[1], `<b>+${sp.n}</b> ${fmt.monat(sp.t)}`, (re ? "rechts " : "") + "mittig leise", { sprung: j }); const d = Math.hypot(q[0] - a[0], q[1] - a[1]); if (d > 26) fuehr += `M${(a[0] + ((q[0] - a[0]) / d) * 14).toFixed(1)},${(a[1] + ((q[1] - a[1]) / d) * 14).toFixed(1)}L${q[0].toFixed(1)},${q[1].toFixed(1)}`; });
  if (imHimmel && (S.nah || S.repo >= 0) && !S.stern) { const r = D.repos[S.nah ? E.repo : S.repo]; himmel.RINGE.forEach((g, j) => { if (g.rad < r.radStart - 4 || (S.nah && g.jahr) || g.rad > D.radius(T) + 1) return; const p = pr(D.punkt(r, g.rad, -(r.breite * 2.4 + 3), 0)); if (p && p[0] > 20 && p[0] < W - 80 && p[1] > 70 && p[1] < ringOben() - 40 && !belegt.some((x) => schneidet([p[0], p[1] - 18, p[0] + 64, p[1] + 6], x))) { belegt.push([p[0], p[1] - 18, p[0] + 64, p[1] + 6]); marke("ring" + j, p[0] + 4, p[1] - 17, g.name, "leise"); } }); }
  // Names of the repos: outside at the end of their arm, in the black, with a short leader. In data views at the end of their curve.
  const zeigeNamen = (imHimmel && !S.nah && !S.stern) || (imBild && ansicht.namen), mitte = pr([0, 0, 0]), radJ = Math.max(16, Math.min(100, D.radius(T)));
  const folge = [...namen].sort((a, b) => (b.r.i === S.repo) - (a.r.i === S.repo) || (lage && b.r.i === E.repo ? 1 : 0) - (lage && a.r.i === E.repo ? 1 : 0) || b.r.n - a.r.n);
  for (const e of folge) { let ok = zeigeNamen && e.r.start <= T && !document.body.classList.contains("vorspiel"), x = 0, y = 0, strich = ""; const anz = D.zaehle(T, e.r.i);
    const zusatz = imHimmel && lage && e.r.i === E.repo ? `<em>${t("haupt.seit", lage.neu, fmt.uhr(E.start))}</em>` : "", text = `<b>${e.r.name}</b>${imBild && ansicht.nurName ? "" : `<i>${fmt.zahl(anz)}</i>`}${zusatz}`;
    if (e.text !== text) { e.text = text; e.b.innerHTML = text; e.w = e.b.offsetWidth; }
    if (ok && imBild) { const a = ansicht.namen(e.r, anz), p = a && pr(a); if (p) { x = Math.min(p[0], rechts() - e.w - 6); ok = false; for (const dy of [0, 18, -18, 36, -36]) { y = p[1] - 12 + dy; if (!belegt.some((bx) => schneidet([x, y + 3, x + e.w, y + 21], bx))) { ok = true; break; } } } else ok = false; }
    else if (ok) { const sa = e.r.sterne[Math.max(0, Math.floor(anz * 0.88) - 1)], ra = Math.min(radJ, sa ? sa.rad : radJ); ok = false;
      // outside beside the visible end of the arm; the place found last is checked first, so that nothing jumps
      const wahl = []; for (const ab of [7, 11, 16, 22, 29, 36]) for (const dw of [0, 0.08, -0.08, 0.17, -0.17, 0.28, -0.28, 0.4, -0.4]) wahl.push([dw, ab, ab + Math.abs(dw) * ra * 1.1]); wahl.sort((a, b) => a[2] - b[2]); if (e.platz && e.platz[2] <= 16) wahl.unshift(e.platz);
      for (const [dw, ab] of wahl) { const w = D.winkel(e.r, ra) + dw, cw = Math.cos(w), sw = Math.sin(w), p = pr([(ra + ab) * cw, 0, (ra + ab) * sw]), a = pr([(ra + 3) * cw, 0, (ra + 3) * sw]); if (!p || !a || !mitte) break; const re = p[0] < mitte[0]; x = re ? p[0] - e.w - 5 : p[0] + 5; y = p[1] - 12; if (mobil || flach) x = klemm(x, 6, rechts() - e.w - 6);
        const box = [x, y + 2, x + e.w, y + 22]; if (x < 6 || x + e.w > W - 6 || y < 56 || y > H - 30 || belegt.some((bx) => schneidet(box, bx)) || aufStern(box)) continue; ok = true; e.platz = [dw, ab, ab + Math.abs(dw) * ra * 1.1]; const d = Math.hypot(p[0] - a[0], p[1] - a[1]); if (d > 14 && d < 120) strich = `M${a[0].toFixed(1)},${a[1].toFixed(1)}L${(a[0] + (p[0] - a[0]) * 0.82).toFixed(1)},${(a[1] + (p[1] - a[1]) * 0.82).toFixed(1)}`; break; } }
    if (ok) { belegt.push([x - 4, y - 2, x + e.w + 4, y + 26]); fuehr += strich; }
    e.b.style.visibility = ok ? "visible" : "hidden"; e.b.tabIndex = ok ? 0 : -1; if (ok) e.b.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; e.b.classList.toggle("wahl", e.r.i === S.repo); e.b.classList.toggle("fern", imHimmel && S.repo >= 0 && e.r.i !== S.repo); }
  // Year rings: today lies outside. The number sits on its ring where neither a star nor a name stands.
  if (imHimmel && !S.nah && !S.stern && S.repo < 0 && !document.body.classList.contains("vorspiel")) himmel.RINGE.forEach((g, j) => { if (!g.jahr || g.rad > D.radius(T)) return; for (const dw of [0.5, 0.2, 0.8, -0.1, 1.1, -0.4, 1.5, -0.8]) { const w = himmel.kam.az + dw; const p = pr([g.rad * Math.cos(w), 0, g.rad * Math.sin(w)]); if (!p) continue; const bx = [p[0] - 20, p[1] - 10, p[0] + 20, p[1] + 10]; if (bx[0] < 8 || bx[2] > W - 8 || belegt.some((x) => schneidet(bx, x)) || aufStern(bx)) continue; belegt.push(bx); marke("jr" + j, p[0], p[1], g.name, "mitte mittig jahr"); break; } });
  for (const [k, mk] of marken) if (mk.lauf !== markenLauf) { mk.el.remove(); marken.delete(k); }
  if (cache.get("klammer") !== klammer) { cache.set("klammer", klammer); $("klammer").setAttribute("d", klammer); }
  if (cache.get("fuehr") !== fuehr) { cache.set("fuehr", fuehr); $("fuehr").setAttribute("d", fuehr); }
  // Crosshair around the selected star
  const kz = $("kreuz"), sp = imHimmel && S.stern ? pr(himmel.ort(S.stern)) : null; kz.classList.toggle("da", !!sp); if (sp) kz.setAttribute("transform", `translate(${sp[0].toFixed(1)},${sp[1].toFixed(1)})`);
  document.body.classList.toggle("tief", S.ansicht === "himmel" && (S.nah || S.repo >= 0 || !!S.stern || (himmel.istFrei() && !S.spielt)));
  document.body.classList.toggle("amrepo", S.ansicht === "himmel" && (S.repo >= 0 || S.nah) && !S.stern);
  const zt = t(S.stern ? "haupt.zurueckKnopf" : "haupt.ganzerHimmel"); if ($("zurueck").textContent !== zt) $("zurueck").textContent = zt;
}

// ---------- Table: every view has a second form ----------
function tabelle(an = !S.tabelle) { S.tabelle = an; const el = $("tabelle"); el.hidden = !an; if (!an) { zoomZurueck(); $("tab").focus({ preventScroll: true }); return; }
  const tb = plan && S.ansicht !== "himmel" ? plan.tabelle() : himmelTabelle();
  el.innerHTML = `<button id="tzu">${t("haupt.tabelleZu")}</button><table><caption>${tb.titel}</caption><thead><tr>${tb.kopf.map((k, j) => `<th scope="col" class="${j ? "z" : ""}">${k}</th>`).join("")}</tr></thead><tbody>${tb.zeilen.map((z) => `<tr>${z.map((c, j) => (j ? `<td class="z">${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table><p class="tfuss">${tb.fuss || ""}${D.demo ? " " + t("haupt.demodaten") + "." : ""}</p>`; $("tzu").focus(); }
// The table of the galaxy: the repositories compared, as the old dashboard listed them. Figures of now, null shown as a dash.
function himmelTabelle() { const z = (n) => (n == null ? "–" : fmt.zahl(n)), pfeil = (jetzt, vor) => (jetzt == null || vor == null || jetzt === vor ? "" : jetzt > vor ? " ▲" : " ▼"), mitPypi = !!D.roh.total.pypi;
  const zeile = (name, m) => [name, z(m.stars), z(m.stars_7d) + pfeil(m.stars_7d, m.stars_previous7), z(m.visitors.last7) + pfeil(m.visitors.last7, m.visitors.previous7), z(m.views.last7), z(m.cloners.last7), z(m.downloads), ...(mitPypi ? [m.pypi ? z(m.pypi.last30) : "–"] : []), m.conversion14 == null ? "–" : fmt.komma(m.conversion14) + " %", z(m.open_issues), z(m.open_prs), z(m.forks), z(m.watchers), m.last_release ? fmt.tag(Date.parse(m.last_release)) : "–"];
  const repos = [...D.repos].sort((a, c) => c.n - a.n || (c.summe.visitors.last7 || 0) - (a.summe.visitors.last7 || 0));
  return { titel: t("haupt.tabTitel"), kopf: [t("haupt.tabRepo"), ...t("haupt.tabKopf").filter((_, j) => mitPypi || j !== 6)],
    zeilen: [...repos.map((r) => { const u = sicher(r.url), name = (u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${r.voll}</a>` : r.voll) + (r.privat ? ` <small>${t("haupt.privat")}</small>` : "") + (r.ci ? ` <small>${t("haupt.ciRot", esc(r.ci))}</small>` : ""); return zeile(name, r.summe); }), ...(D.repos.length > 1 ? [zeile(t("haupt.tabAlle"), D.roh.total)] : [])], fuss: t("haupt.tabFuss", fmt.kurz(Date.parse(D.roh.window_end))) }; }
const TAFELN = { tasten: "hilfe", qtafel: "qknopf", dtafel: "demo" };
function tafel(id, an) { const el = $(id); if (an == null) an = el.hidden; for (const x in TAFELN) if (x !== id) { $(x).hidden = true; $(TAFELN[x]).setAttribute("aria-expanded", "false"); } const war = !el.hidden; el.hidden = !an; $(TAFELN[id]).setAttribute("aria-expanded", String(an)); if (an) { el.scrollTop = 0; el.querySelector(".zu").focus({ preventScroll: true }); } else if (war && el.contains(document.activeElement)) $(TAFELN[id]).focus({ preventScroll: true }); }
const tafelnZu = () => { let war = false; for (const x in TAFELN) if (!$(x).hidden) { war = true; tafel(x, false); } return war; };

// ---------- Frame loop ----------
let letzt = 0, laeuft = false, letzteEingabe = -9, letzterT = NaN, ringSchmutz = true, zeiten = [], stufeFest = P.get("q") != null, stufe = stufeFest ? +P.get("q") : 2, messung = { n: 0, sum: 0 }, staubB = null, bildNr = 0;
let nachmessen = 0, nachmessen2 = 0, autoRepo = false, szeit = 0, vorspielStart = 0, vorspielLaeuft = false, zeigerXY = null, hand = false; const lupe = +(P.get("lupe") || 1); const WIEGE = P.has("wiege") ? +P.get("wiege") : null;   // for measuring only: holds the idle motion at its end (-1 or 1)
function weck() { letzteEingabe = performance.now() / 1000; if (!laeuft && !document.hidden) { laeuft = true; letzt = performance.now(); requestAnimationFrame(lauf); } }
function masse() { kurzK = {}; freiC = null; for (const m of marken.values()) m.platz = null; for (const e of namen) e.platz = null;   // after a change of size no old place counts any more: the image must equal the freshly loaded one
  W = innerWidth; H = innerHeight; mobil = QM.matches; flach = !mobil && QF.matches; RH = $("ring").getBoundingClientRect().height || 150; const dpr = Math.min(devicePixelRatio || 1, stufe === 2 ? 2 : stufe === 1 ? 1.5 : 1); if (himmel) { himmel.qualitaet(stufe); himmel.groesse(W, H, dpr); } ring.groesse(W, RH, Math.min(devicePixelRatio || 1, 2), mobil, parseFloat(getComputedStyle($("rand")).paddingBottom) || 0); $("zeichnung").setAttribute("viewBox", `0 0 ${W} ${H}`); ringSchmutz = true; cache.delete("q"); M = messe(); randTeile(); M = messe(); leisteStand(); }
// Line of sources (bottom left) and tools (bottom right) stand beside the wheel. In narrow windows the edge of the wheel rises below them:
// then they move up far enough that their text stays above the wheel and its strokes.
function randTeile() { const f = $("fuss"), w = $("werk"); if (mobil || flach || !M) { f.style.bottom = w.style.bottom = ""; return; } const g = M.rad, oben = (x) => g.cy - Math.sqrt(Math.max(0, g.Rr * g.Rr - (x - g.cx) ** 2));
  const fr = f.getBoundingClientRect(), wr = w.getBoundingClientRect(); f.style.bottom = Math.round(Math.max(52, H - oben(Math.min(fr.right, g.cx)) + 14)) + "px"; w.style.bottom = Math.round(Math.max(10, H - oben(Math.max(wr.left, g.cx)) + 2)) + "px"; }
function lauf(ts) {
  if (document.hidden) { laeuft = false; return; }   // hidden tab: draw nothing, compute nothing
  // An embedded frame can start without a size and get one without a resize event. Then draw nothing (no empty frame buffer) and catch up on the size.
  // On rotation Safari does not always report the new size and the new orientation (upright, landscape) at the same moment. So both are checked in every frame.
  if (innerWidth !== W || innerHeight !== H || QM.matches !== mobil || (!QM.matches && QF.matches) !== flach) dispatchEvent(new Event("resize")); if (!W || !H) { letzt = ts; requestAnimationFrame(lauf); return; }
  if (messSchmutz || (nachmessen && ts > nachmessen)) { if (!messSchmutz) nachmessen = nachmessen2 > ts ? nachmessen2 : 0; messSchmutz = false; stelleNeu(); }
  // The camera of a view belongs to its plan. If it deviates without the hand leading it, it is brought back in line (for example after a race while loading).
  if (himmel && S.ansicht !== "himmel" && !wartet && ansicht && ansicht === plan && plan.pose && !himmel.istFrei()) { const p = plan.pose, q = himmel.soll; if (["dist", "pol", "x", "y", "z", "sx", "sy", "fov"].some((k) => Math.abs(p[k] - q[k]) > 1e-4 * Math.max(1, Math.abs(p[k])))) himmel.flieg(p, still, 3.6); }
  const roh = ts - letzt, ruheSeit = ts / 1000 - letzteEingabe;
  // Untouched for long: half the frame rate, the sky lives on, and so does the battery
  if (!still && ruheSeit > 40 && !S.spielt && ++bildNr % 2) { requestAnimationFrame(lauf); return; }
  const dt = Math.min(0.05, (ts - letzt) / 1000) * lupe; letzt = ts; now = ts / 1000; szeit += dt;
  const zeitAktiv = ring.schritt(dt), T = ring.Z.T;
  if (S.vorspiel) { if (!vorspielLaeuft && szeit > vorspielStart + 0.5) { vorspielLaeuft = true; ring.spiele(VORSPIEL_AB, T_JETZT, 2.0); } if (szeit > vorspielStart + 2.9) endeVorspiel(); }
  if (T !== letzterT) { letzterT = T; if (!zeigerXY) tippWeg(); himmel && himmel.setzeZeit(T, szeit, still); ringSchmutz = true; const b = D.bekanntBis(T); if (b !== staubB) { himmel && himmel.setzeStaubHi(b, staubB == null || Math.abs(b - staubB) > 1); staubB = b; }
    if (S.ansicht !== "himmel" && plan && !wartet) { const neu = baueA(S.ansicht); plan = neu; if (ansicht && neu.key !== ansicht.key) wende(); else if (himmel) { ansicht = neu; himmel.setzeZeichnung(neu.zeichnung()); } }
    texte(); }
  if (wartet && himmel.morph() < 0.34) { const f = wartet; wartet = null; f(); }
  let ruhe = true;
  if (himmel) {
    // The sky breathes: a very slow rotation of its own once the hand rests. Still at once on input, then softly on again.
    const sanft = still || hand ? 0 : klemm((ruheSeit - 1.6) / 3, 0, 1);
    if (S.ansicht === "himmel" && !S.vorspiel) himmel.treib(dt * sanft * (S.spielt ? 0.05 : S.nah ? 0 : S.stern ? 0.02 : 0.014));
    if (S.ansicht === "himmel") himmel.neige(S.nah && !still ? Math.sin(szeit * 0.21) * 0.035 * sanft : 0, 0);
    else { const zx = zeigerXY ? zeigerXY[0] / W - 0.5 : 0, zy = zeigerXY ? zeigerXY[1] / H - 0.5 : 0, nf = ansicht && ansicht.neig != null ? ansicht.neig : 1; himmel.neige(WIEGE != null ? WIEGE * 0.07 * nf : still ? 0 : (Math.sin(szeit * 0.16) * 0.07 + zx * 0.16) * nf, still ? 0 : -zy * 0.1 * nf); }
    // Time travel: the camera starts close to the first star and pulls back with the growth
    // The framing follows the size of the galaxy at the selected point in time. In time travel the camera thus starts close to the first star and pulls back with the growth.
    if (S.ansicht === "himmel" && lagePose() === "ueber" && !S.vorspiel && !himmel.istFrei()) { const z = pose("ueber"), k = klemm((D.radius(T) + 6) / 104, 0.2, 1); himmel.soll.dist = z.dist * (0.14 + 0.86 * k); if (S.spielt) himmel.soll.pol = z.pol - (1 - k) * 0.22; }
    // Moving in freely gives orientation: the nearest constellation is selected without the camera being taken over
    if (S.ansicht === "himmel" && !S.nah && !S.stern && !S.spielt && himmel.istFrei()) { const d = himmel.soll.dist; if (d < 80 && S.repo < 0) { const n = himmel.naechsterBei(); if (n) { S.repo = n.repo; autoRepo = true; himmel.setzeWahl(S.repo); adresse(); texte(); } } else if (d > 135 && autoRepo && S.repo >= 0) { S.repo = -1; himmel.setzeWahl(-1); adresse(); texte(); } if (S.repo < 0) autoRepo = false; }
    const lage = E.lage(T), b = D.bekanntBis(T);
    ruhe = himmel.bild(dt, still ? 1000 : szeit, { T, repo: S.ansicht === "himmel" ? (S.nah ? E.repo : S.repo) : -1, stern: !!S.stern, lage, radJetzt: Math.min(D.radius(T), D.radius(T_JETZT) + 0.9), ereignisNah: S.nah && S.ansicht === "himmel", kandidat: S.nah ? S.kandidat : "k0", ringe: S.ansicht === "himmel" && (S.nah || S.repo >= 0), jahre: S.ansicht === "himmel" && !S.nah && !S.stern && !S.vorspiel, reich: autoRepo && himmel.istFrei(), fluss: !!(ansicht && ansicht.fluss) && S.ansicht === "herkunft" && !wartet, staubLo: S.ansicht !== "himmel" && !wartet ? 0 : b - 13, novaDimm });
    beschrifte(); }
  for (const a of GEMELDET) if (a.bild) a.bild(dt, still ? 1000 : szeit);   // once per frame for views that draw themselves
  if (ringSchmutz || zeitAktiv) { ring.zeichne({ repo: S.nah ? E.repo : S.repo }); ringSchmutz = false; }
  // Quality level by measured frame time, not by device name
  zeiten.push(roh); if (zeiten.length > 240) zeiten.shift();
  if (!stufeFest && roh < 200 && ruheSeit <= 40) { messung.n++; messung.sum += roh; if (messung.n >= 90) { const mittel = messung.sum / messung.n; messung = { n: 0, sum: 0 }; if (mittel > 26 && stufe > 0) { stufe--; masse(); } } }
  if (!$("diag").hidden && himmel) { const s = [...zeiten].sort((a, b) => a - b), st = himmel.stats(); $("diag").textContent = t("haupt.diag", (zeiten.reduce((a, b) => a + b, 0) / zeiten.length).toFixed(1), s[Math.floor(s.length * 0.95)].toFixed(1), stufe, st.aufrufe, himmel.zahlSichtbar(), D.zaehle(T), st.nebel, st.dunkel, st.fern); }
  // With reduced motion, drawing happens only while something changes
  if (!still || !ruhe || zeitAktiv || ring.Z.greif || wartet || nachmessen || ruheSeit < 1.5) requestAnimationFrame(lauf); else laeuft = false;
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) weck(); });
addEventListener("resize", () => setTimeout(() => { const b = $("ansichten").querySelector("[aria-current=page],[aria-current=true],[aria-selected=true],[aria-pressed=true]"); if (b) leisteZeig(b); leisteStand(); }, 260));   // after rotating, scroll the active entry back into view
addEventListener("resize", () => { masse(); if (S.ansicht !== "himmel" && himmel) { plane(); wende(); himmel.flieg(pose("diagramm"), true); } else if (himmel) himmel.flieg(pose(lagePose()), true); texte(); nachmessen = performance.now() + 220; nachmessen2 = performance.now() + 700; weck(); });   // measure twice more shortly after: the bars of the browser are still moving
for (const q of [QM, QF]) q.addEventListener?.("change", () => dispatchEvent(new Event("resize"))); addEventListener("orientationchange", () => { nachmessen = performance.now() + 120; nachmessen2 = performance.now() + 600; weck(); });
// The visible area (address bar, keyboard) and the insets of the device change without resize. Then, and when a control changes its size, it is measured again.
{ const neu = () => { messSchmutz = true; weck(); }; if (window.visualViewport) { visualViewport.addEventListener("resize", () => { if (innerWidth !== W || innerHeight !== H) dispatchEvent(new Event("resize")); else neu(); }); }
  if (window.ResizeObserver) { const ro = new ResizeObserver(neu); for (const id of ["kopf", "ansichten", "fuss", "uhrzeile", "ring", "rand", "anker"]) ro.observe($(id)); } }

// ---------- Prelude: the camera rises from deep in the disc, the optics focus, the stars of the day ignite ----------
const VORSPIEL_AB = Math.max(D.E0, E.da && T_JETZT - E.start < 3 * TAG ? E.start - 25 * MIN : T_JETZT - 2 * TAG);   // the prelude replays the newest jump, or the last two days
function vorspiel() { S.vorspiel = true; const z = pose("ueber"); himmel.flieg({ ...z, az: z.az - 0.55, dist: z.dist * 0.5, pol: 1.28, sx: z.sx * 0.4, sy: 0 }, true); himmel.setzeDefokus(0.4, true); ring.Z.T = VORSPIEL_AB; himmel.setzeZeit(ring.Z.T, 0, true);
  requestAnimationFrame(() => { himmel.flieg(z, false, 1.7); himmel.setzeDefokus(0); }); vorspielStart = szeit; vorspielLaeuft = false; }
function endeVorspiel(hart) { if (!S.vorspiel) return; S.vorspiel = false; document.body.classList.remove("vorspiel"); if (hart) { ring.geh(T_JETZT, true); himmel.setzeDefokus(0, true); himmel.flieg(pose("ueber"), true); } }

// ---------- Time travel: calmly through the years, pausing briefly at every jump ----------
function reiseBahn() { const halt = [...D.repos.filter((r) => !r.leer && r.start > D.E0).slice(0, 12).map((r) => [r.start - 4 * TAG, r.start + 24 * TAG, 1.0]), ...D.spruenge.map((sp) => [sp.t - 2 * TAG, sp.ende + 3 * TAG, 2.3]), ...(D.besVon < D.RECN ? [[D.REC0 + D.besVon * TAG - 2 * TAG, D.REC0 + D.besVon * TAG + 12 * TAG, 1.2]] : []), ...(E.da ? [[E.start - 3 * TAG, T_JETZT, 2.8]] : [])].filter((h) => h[1] <= T_JETZT + 1).sort((a, b) => a[0] - b[0]), seg = []; let t = D.E0 - 2 * TAG;
  for (const [a, b, d] of halt) { if (a <= t) continue; seg.push([t, a, Math.max(0.3, (a - t) / TAG / 110)]); seg.push([a, b, d]); t = b; } const summe = seg.reduce((a, s) => a + s[2], 0);
  return { dauer: summe, bahn: (p) => { let s = p * summe; for (const [a, b, d] of seg) { if (s <= d) return a + (b - a) * (s / d); s -= d; } return T_JETZT; } }; }
function halteSpiel() { if (S.spielt) { S.spielt = false; document.body.classList.remove("reise"); $("spiel").classList.remove("laeuft"); $("spiel").textContent = t("haupt.vonAnfang"); texte(); } }
function spiele() { if (S.spielt) { ring.halt(); halteSpiel(); if (S.ansicht === "himmel") zeige(); return; } if (S.ansicht === "himmel") { S.nah = false; S.stern = null; S.repo = -1; zeige(); } S.spielt = true; document.body.classList.add("reise"); $("spiel").classList.add("laeuft"); $("spiel").textContent = t("haupt.anhalten");
  const r = reiseBahn(); ring.spieleBahn(r.bahn, r.dauer);
  // Hard cut: the journey starts with an empty sky, number and image agree from the first frame on
  if (himmel) { himmel.setzeZeit(ring.Z.T, szeit, true); himmel.schnitt(); letzterT = ring.Z.T; if (S.ansicht === "himmel") { const z = pose("ueber"); himmel.flieg({ ...z, dist: z.dist * 0.2, pol: z.pol - 0.2 }, true); } } texte();
  const pruef = () => { if (!S.spielt) return; if (!ring.Z.spiel) { const himmelAn = S.ansicht === "himmel"; halteSpiel(); if (himmelAn && E.lage(ring.Z.T)) geh.ereignis(); } else setTimeout(pruef, 300); }; setTimeout(pruef, 400); weck(); }

// ---------- Input ----------
// Otherwise Safari zooms the whole page when two fingers lie on a control, and there is no way back. Zoom belongs to the sky.
// Only in the table may the page be zoomed. Closing it while zoomed gives the page back at its base size.
for (const n of ["gesturestart", "gesturechange", "gestureend"]) document.addEventListener(n, (e) => { if (!e.target.closest || !e.target.closest("#tabelle")) e.preventDefault(); }, { passive: false });
document.addEventListener("touchmove", (e) => { if (e.touches.length > 1 && !(e.target.closest && e.target.closest("#tabelle"))) e.preventDefault(); }, { passive: false });
function zoomZurueck() { const vv = window.visualViewport, m = document.querySelector('meta[name="viewport"]'); if (!vv || !m || vv.scale < 1.02) return; const alt = m.getAttribute("content"); m.setAttribute("content", alt + ",minimum-scale=1,maximum-scale=1"); setTimeout(() => m.setAttribute("content", alt), 350); }
// Stars take precedence over labelling: names, labels and the sentence catch no pointers themselves, the sky asks them only after the stars.
function trefferBei(x, y, rand) { for (const el of document.querySelectorAll("[data-treffer]")) { if (el.disabled || el.style.visibility === "hidden") continue; const r = el.getBoundingClientRect(); if (r.width && x >= r.left - rand && x <= r.right + rand && y >= r.top - rand && y <= r.bottom + rand) return el; } return null; }
function loese(el) { if (el.dataset.repo != null && +el.dataset.repo === E.repo && S.ansicht === "himmel" && !S.nah && E.lage(ring.Z.T)) geh.ereignis(); else if (el.dataset.repo != null) geh.repo(+el.dataset.repo === S.repo && S.ansicht === "himmel" ? -1 : +el.dataset.repo); else if (el.dataset.k) { S.kandidat = el.dataset.k; texte(); } else if (el.dataset.sprung != null) geh.sprung(+el.dataset.sprung); else if (el.id === "hin") geh.ereignis(); }
const hc = $("himmel"), finger = new Map(); let zug = null, kneif = 0, kmitte = null;
hc.addEventListener("contextmenu", (e) => e.preventDefault());
hc.addEventListener("pointerdown", (e) => { weck(); hand = true; if (S.vorspiel) endeVorspiel(true); tafelnZu(); if (ring.greif(e.clientX, e.clientY)) { hc.setPointerCapture(e.pointerId); zug = { ring: true }; halteSpiel(); return; }
  finger.set(e.pointerId, [e.clientX, e.clientY]); hc.setPointerCapture(e.pointerId);
  if (finger.size === 1) zug = { x: e.clientX, y: e.clientY, t: performance.now(), vx: 0, vy: 0, weg: 0, schieb: e.button === 2 || e.shiftKey }; else { const [a, b] = [...finger.values()]; kneif = Math.hypot(a[0] - b[0], a[1] - b[1]); kmitte = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; zug = null; } hc.classList.add("zieht"); });
hc.addEventListener("pointermove", (e) => { if (zug && zug.ring) { ring.bewege(e.clientX); weck(); return; }
  if (finger.has(e.pointerId)) { finger.set(e.pointerId, [e.clientX, e.clientY]); weck();
    if (finger.size >= 2) { const [a, b] = [...finger.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mi = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (himmel && kneif) { himmel.zoom(kneif / d, mi[0], mi[1]); himmel.schieb(mi[0] - kmitte[0], mi[1] - kmitte[1]); } kneif = d; kmitte = mi; }
    else if (zug) { const dx = e.clientX - zug.x, dy = e.clientY - zug.y, jetzt = performance.now(), dtm = Math.max(1, jetzt - zug.t); zug.weg += Math.abs(dx) + Math.abs(dy); zug.vx = zug.vx * 0.5 + (dx / dtm) * 500; zug.vy = zug.vy * 0.5 + (dy / dtm) * 500; zug.x = e.clientX; zug.y = e.clientY; zug.t = jetzt; if (zug.weg > 5 && himmel) { halteReise(); zug.schieb ? himmel.schieb(dx, dy) : himmel.dreh(dx, dy); tippWeg(); } } return; }
  if (e.pointerType === "mouse") { zeigerXY = [e.clientX, e.clientY]; zeiger(e.clientX, e.clientY); if (still) weck(); } });
const hoch = (e) => { if (zug && zug.ring) { ring.los(); zug = null; hand = false; adresse(); weck(); return; } if (!finger.has(e.pointerId)) return; finger.delete(e.pointerId); hc.classList.remove("zieht"); kneif = 0; if (finger.size === 0) hand = false;
  if (zug && finger.size === 0) { if (zug.weg <= 6) tipp(e.clientX, e.clientY, e.pointerType !== "mouse"); else if (!zug.schieb && performance.now() - zug.t < 80 && himmel) himmel.schwung(zug.vx, zug.vy); } zug = null; weck(); };
hc.addEventListener("pointerup", hoch); hc.addEventListener("pointercancel", hoch);
hc.addEventListener("wheel", (e) => { e.preventDefault(); weck(); if (S.vorspiel) endeVorspiel(true); if (ring.bandBei(e.clientX, e.clientY)) { ring.rad(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY); halteSpiel(); return; } if (himmel && S.ansicht === "himmel") { halteReise(); himmel.zoom(Math.exp(klemm(e.deltaY, -160, 160) * 0.0022), e.clientX, e.clientY); } }, { passive: false });
hc.addEventListener("dblclick", (e) => { if (himmel && S.ansicht === "himmel" && !ring.bandBei(e.clientX, e.clientY) && !himmel.greifStern(e.clientX, e.clientY, 14)) himmel.zoom(0.45, e.clientX, e.clientY); });
hc.addEventListener("pointerleave", (e) => { if (e.pointerType !== "mouse") return; tippWeg(); zeigerXY = null; himmel && himmel.setzeHi(); });
hc.addEventListener("webglcontextlost", (e) => { e.preventDefault(); $("stoer").hidden = false; $("schicht").style.visibility = $("zeichnung").style.visibility = "hidden"; });
hc.addEventListener("webglcontextrestored", () => { $("stoer").hidden = true; $("schicht").style.visibility = $("zeichnung").style.visibility = ""; masse(); zeige(true); weck(); });
const rechts = () => (M ? M.frei.r : W);   // right edge for text: in landscape it ends before the Dynamic Island
function tippWeg() { $("tipp").classList.remove("da"); $("lese").classList.remove("weicht"); $("unter").classList.remove("weicht"); }
function halteReise() { if (S.spielt) { ring.halt(); halteSpiel(); } }
const LICHT_TRENNER = " · " + t("haupt.licht") + " ";
function sternText(s) { const T = ring.Z.T; return `<b>${D.repos[s.repo].name}</b> · ${t("haupt.sternKurz", s.nr)} · ${fmt.tag(s.t)}${wannGenau(s)}${LICHT_TRENNER}${t("haupt.alt", fmt.dauer(Math.max(0, (T - s.t) / TAG)))}`; }
function zeiger(x, y) { const tp = $("tipp"); let html = null, px = x, py = y, hi = {}, hand2 = false;
  if (ring.bandBei(x, y)) { hc.style.cursor = "ew-resize"; tippWeg(); return; } hc.style.cursor = "";
  if (himmel && S.ansicht !== "himmel") { if (ansicht && ansicht.zeiger && himmel.morph() > 0.95 && ansicht.zeiger(x, y)) { tippWeg(); himmel.setzeHi(); hc.classList.add("zeigt"); return; }   // the view has something of its own under the pointer, that comes first
    if (ansicht && himmel.morph() > 0.95) { const s = himmel.greifStern(x, y, 9);   // first the single star, else the value of the view at this place
      if (s && s.alt) { html = sternText(s); const p = himmel.projiziere(s.alt[0], s.alt[1], s.alt[2]); if (p) { px = p[0]; py = p[1]; } hi = { repo: S.ansicht === "verlauf" ? s.repo : -1 }; }
      else { const h = ansicht.zeig(x, y, himmel.projiziere); if (h) { const p = himmel.projiziere(...h.p); html = h.html; if (p) { px = p[0]; py = p[1]; } hi = { tag: h.tag ?? -1, quelle: h.quelle ?? -1, repo: h.repo ?? -1 }; } } } }
  else if (himmel) { const s = S.stern ? null : himmel.greifStern(x, y, 12), el = s ? null : trefferBei(x, y, 3);
    if (s) { html = sternText(s); const p = himmel.projiziere(...himmel.ort(s)); if (p) { px = p[0]; py = p[1]; } hand2 = true; }
    else if (el) { hand2 = true; if (el.dataset.repo != null && S.repo < 0 && !S.nah) hi = { repo: +el.dataset.repo }; }
    else if (!S.nah && !S.stern) { const m = himmel.projiziere(0, 0, 0); if (m && Math.hypot(m[0] - x, m[1] - y) < Math.min(30, 4000 / himmel.kam.dist)) { html = t("haupt.kern", fmt.zahl(D.zaehle(ring.Z.T))); px = m[0]; py = m[1]; } } }
  himmel && himmel.setzeHi(hi); hc.classList.toggle("zeigt", hand2);
  if (html) { setz(tp, html); const L = $("lese"), dia = S.ansicht !== "himmel", lr = W < 700 && dia && L.textContent ? L.getBoundingClientRect() : null, links = flach && dia && M && M.uhr, zeile = !!((lr && lr.height > 20) || links); tp.classList.toggle("zeile", zeile); tp.classList.toggle("quer", !!links); tp.classList.toggle("schmal", !zeile && W < 700);
    // Upright the value takes the place of the explanatory line so that it covers nothing, and a small ring shows the tapped stroke. Otherwise it stands at the pointer, never beyond the edge.
    // In landscape it stands on the left below the header. If the height there is not enough, the subline gives way.
    L.classList.toggle("weicht", zeile && !links); const U = $("unter"); U.classList.remove("weicht"); if (zeile) { let x0, y0; if (links) { x0 = Math.round(M.kopf.l); tp.style.width = Math.round(Math.max(200, M.kopf.r - M.kopf.l)) + "px"; let h = tp.offsetHeight; let bis = M.uhr.t; if (h > 36 && html.includes(LICHT_TRENNER)) { setz(tp, html.slice(0, html.lastIndexOf(LICHT_TRENNER))); h = tp.offsetHeight; } for (const e of document.querySelectorAll(".marke")) { if (e.style.visibility === "hidden") continue; const q = e.getBoundingClientRect(); if (q.left < M.kopf.r + 6 && q.top > M.kopf.b - 20) bis = Math.min(bis, q.top); } y0 = Math.round(Math.min(M.kopf.b + 6, bis - h - 4)); if (y0 < M.kopf.b - 1) U.classList.add("weicht"); } else { x0 = Math.round(lr.left); y0 = Math.round(lr.top); tp.style.width = Math.round(Math.min(lr.width, W - 2 * x0)) + "px"; } tp.style.setProperty("--mx", Math.round(px - x0) + "px"); tp.style.setProperty("--my", Math.round(py - y0) + "px"); tp.style.transform = `translate(${x0}px,${y0}px)`; }
    else { tp.style.width = ""; const w = tp.offsetWidth, h = tp.offsetHeight, sm = W < 700; tp.style.transform = `translate(${Math.round(Math.max(12, Math.min(sm ? px - w / 2 : px + 14, rechts() - w - 12)))}px,${Math.round(Math.max(60, sm ? py - h - 22 : py - 32))}px)`; }
    tp.classList.add("da"); } else tippWeg(); }
function tipp(x, y, finger2) { if (!himmel) return; if (S.ansicht !== "himmel") { if (ansicht && ansicht.tipp && ansicht.tipp(x, y, finger2)) return; zeiger(x, y); return; } const s = himmel.greifStern(x, y, finger2 ? 24 : 14), el = s && !finger2 ? null : trefferBei(x, y, finger2 ? 12 : 4);
  // Finger: a tapped label wins only if no star lies nearer than 10 px
  if (el && !(finger2 && himmel.greifStern(x, y, 10))) { tippWeg(); return loese(el); }
  if (!s) { tippWeg(); return; } halteReise();
  const lage = E.lage(ring.Z.T); if (lage && s.repo === E.repo && s.sprung && !S.nah) return geh.ereignis(); if (S.nah || S.repo === s.repo || S.stern) geh.stern(s); else geh.repo(s.repo); }
function schrittStern(v) { const repo = S.stern ? S.stern.repo : S.nah ? E.repo : S.repo, l = (repo >= 0 ? D.repos[repo].sterne : D.sterne).filter((s) => s.t <= ring.Z.T); if (!l.length) return; const i = S.stern ? l.indexOf(S.stern) : v > 0 ? -1 : l.length; S.ansicht = "himmel"; geh.stern(l[klemm(i + v, 0, l.length - 1)]); }

for (const [a, name, , geht] of ANSICHTEN) { const b = document.createElement("button"); b.dataset.a = a; b.textContent = name; if (!geht) b.setAttribute("aria-disabled", "true"); $("ansichten").appendChild(b); }
// The bar can be swiped horizontally. Where it continues, it fades out softly and the next entry is cut off.
function leisteStand() { const n = $("ansichten"), max = n.scrollWidth - n.clientWidth; n.classList.toggle("mehr-l", n.scrollLeft > 4); n.classList.toggle("mehr-r", n.scrollLeft < max - 4); }
function leisteZeig(b) { const n = $("ansichten"); if (n.scrollWidth <= n.clientWidth + 1) return; const ziel = klemm(b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, 0, n.scrollWidth - n.clientWidth); if (Math.abs(ziel - n.scrollLeft) > 2) n.scrollTo({ left: ziel, behavior: still ? "auto" : "smooth" }); }
$("ansichten").addEventListener("scroll", leisteStand, { passive: true });
document.addEventListener("click", (e) => { weck(); const kn = e.target.closest("button"); if (!kn) return; if (S.vorspiel) endeVorspiel(true);
  if (kn.dataset.a) { if (kn.getAttribute("aria-disabled") === "true") return; halteReise(); geh.ansicht(kn.dataset.a); } else if (kn.dataset.treffer != null) loese(kn); else if (kn.dataset.zu) tafel(kn.dataset.zu, false); else if (kn.id === "qknopf") tafel("qtafel");
  else if (kn.id === "zurueck") { halteReise(); geh.zurueck(); } else if (kn.id === "spiel") spiele(); else if (kn.id === "tab") tabelle(); else if (kn.id === "tzu") tabelle(false); else if (kn.id === "hilfe") tafel("tasten"); else if (kn.id === "demo") tafel("dtafel"); else if (kn.id === "tat") { const id = kn.dataset.id; halteReise(); gemeldet("erw").oeffne(id); geh.ansicht("erw"); } else if (kn.id === "neu") location.reload(); else if (kn.id === "sprache") wechsleSprache();
  else if (kn.id === "bild" || kn.id === "pzu") { halteReise(); document.body.classList.toggle("aufnahme"); } else if (kn.id === "png") sichere(false); else if (kn.id === "png2") sichere(true);
  else if (kn.dataset.zeit && MOMENTE[kn.dataset.zeit] != null) { halteReise(); tafel("dtafel", false); ring.geh(MOMENTE[kn.dataset.zeit]); if (S.ansicht !== "himmel") { adresse(); weck(); } else if (kn.dataset.zeit !== "ruhig") geh.ereignis(); else { S.nah = false; S.stern = null; S.repo = -1; S.ansicht = "himmel"; zeige(); } }
  else if (kn.dataset.blatt) blaettere(+kn.dataset.blatt); });
function blaettere(v) { const da = D.repos.filter((r) => r.start <= ring.Z.T).sort((a, b) => a.basis - b.basis), akt = S.nah ? E.repo : S.repo, i = da.findIndex((r) => r.i === akt); if (!da.length) return; halteReise(); S.ansicht = "himmel"; geh.repo(da[(i + v + da.length) % da.length].i); }
addEventListener("keydown", (e) => { if (e.metaKey || e.ctrlKey) return; weck();
  if (S.tabelle) { const el = $("tabelle"), k = e.key; if (k === "Escape" || k === "t" || k === "T") tabelle(false); else if (k === "Tab") { $("tzu").focus(); e.preventDefault(); } else if (k === "ArrowDown" || k === "ArrowUp" || k === "PageDown" || k === "PageUp" || k === " ") { el.scrollBy(0, (k === "ArrowDown" ? 60 : k === "ArrowUp" ? -60 : k === "PageUp" ? -0.8 * H : 0.8 * H)); e.preventDefault(); } else if (k === "Home") el.scrollTop = 0; else if (k === "End") el.scrollTop = el.scrollHeight; if (k !== "Enter") return; return; }
  { const off = Object.keys(TAFELN).find((x) => !$(x).hidden); if (off && e.key === "Tab") { const f = [...$(off).querySelectorAll("button")], i = f.indexOf(document.activeElement); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); e.preventDefault(); return; } } if (S.vorspiel) endeVorspiel(true); const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, T = zielT();
  if (k === "ArrowLeft" || k === "ArrowRight") { const v = k === "ArrowLeft" ? -1 : 1; halteSpiel(); if (e.altKey) { const l = [...ring.rastFein(), ...ring.sprungTage].sort((a, b) => a - b), z = v > 0 ? l.find((t) => t > T + MIN) : l.reverse().find((t) => t < T - MIN); if (z != null) ring.geh(z); } else ring.geh(T + v * (e.shiftKey ? STD : TAG)); e.preventDefault(); setTimeout(adresse, 50); }
  else if (k === "Home") ring.geh(D.E0); else if (k === "End" || k === "j") { halteSpiel(); ring.geh(T_JETZT); } else if (k === "Escape" || k === "0") { if (document.body.classList.contains("aufnahme")) document.body.classList.remove("aufnahme"); else if (tafelnZu()) {} else { halteReise(); geh.zurueck(); } } else if (k >= "1" && k <= "9") { if (D.repos[+k - 1]) geh.repo(+k - 1); } else if (k === "l") wechsleSprache(); else if (k === "e") geh.ereignis(); else if (k === "n" || k === "p") schrittStern(k === "n" ? 1 : -1); else if (k === "ArrowUp" || k === "ArrowDown") { const a = gemeldet(), v = k === "ArrowUp" ? -1 : 1; if (a.schritt) a.schritt(v); else blaettere(v); e.preventDefault(); } else if (k === " " && e.target.tagName !== "BUTTON") { spiele(); e.preventDefault(); }
  else if ((k === "+" || k === "-") && himmel) himmel.zoom(k === "+" ? 0.75 : 1.33, W / 2, H / 2);
  else if (k === "t") tabelle(); else if (k === "a") document.body.classList.toggle("aufnahme"); else if (k === "d") $("diag").hidden = !$("diag").hidden; else if (k === "q") { stufe = (stufe + 2) % 3; stufeFest = true; masse(); } else { const a = ANSICHTEN.find((x) => x[2] === k && x[3]); if (a) geh.ansicht(a[0]); } });
// Capture: the sky without controls, with number, time wheel mark, wordmark and date. Landscape like the screen or tall (4:5) for phones.
function sichere(hoch) { if (!himmel) return; const url = himmel.standbild(), img = new Image(); img.onload = () => { const c = document.createElement("canvas"), f = img.width / W, m0 = himmel.projiziere(himmel.kam.x, 0, himmel.kam.z) || [W / 2, H / 2], me = E.lage(ring.Z.T) && !S.nah && S.repo < 0 ? himmel.projiziere(...E.mitte) : null, m = me ? [m0[0] * 0.74 + me[0] * 0.26, m0[1]] : m0;
    const bw = hoch ? Math.min(img.width, Math.round(img.height * 0.8)) : img.width, bh = hoch ? Math.round(bw * 1.25) : img.height, x0 = 0; c.width = bw; c.height = bh; const x = c.getContext("2d"), k = hoch ? bw / (430 * f) : 1;
    if (hoch) { const sw = Math.min(img.width, Math.round(bw * 1.24)), sx = Math.round(klemm(m[0] * f - sw / 2, 0, img.width - sw)), ma = bw / sw, dh = Math.round(img.height * ma); x.fillStyle = "#000"; x.fillRect(0, 0, bw, bh);
      if (dh <= bh) { const y0 = Math.round((bh - dh) * 0.56); x.drawImage(img, sx, 0, sw, img.height, 0, y0, bw, dh); for (const [ya, yb] of [[y0, y0 + dh * 0.14], [y0 + dh, y0 + dh * 0.86]]) { const g = x.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, Math.min(ya, yb) - 1, bw, Math.abs(yb - ya) + 2); } }
      else { const sh = Math.round(bh / ma), sy = Math.round(klemm(m[1] * f - sh * 0.52, 0, img.height - sh)); x.drawImage(img, sx, sy, sw, sh, 0, 0, bw, bh); } } else x.drawImage(img, x0, 0, bw, bh, 0, 0, bw, bh); const u = f * Math.min(1, k), rand = 48 * u;
    x.fillStyle = "#eef0f5"; x.font = `200 ${Math.round(104 * u)}px ${getComputedStyle($("zahl")).fontFamily}`; x.fillText($("zahl").textContent, rand, 148 * u); x.font = `400 ${Math.round(16 * u)}px -apple-system,system-ui,sans-serif`; x.fillStyle = "rgba(238,240,245,.82)"; x.fillText($("unter").textContent, rand + 3 * u, 182 * u);
    // Mark: the time wheel with amber pointer, drawn here
    const zx = rand + 13 * u, zy = bh - 44 * u; x.lineWidth = 3 * u; x.strokeStyle = "#6b717c"; x.beginPath(); x.arc(zx, zy, 11 * u, 0, 6.2832); x.stroke(); x.fillStyle = "#fff3dc"; x.beginPath(); x.arc(zx, zy, 2.6 * u, 0, 6.2832); x.fill(); x.strokeStyle = "#ffb326"; x.lineWidth = 2.4 * u; x.beginPath(); x.moveTo(zx, zy - 15 * u); x.lineTo(zx, zy - 7 * u); x.stroke();
    x.fillStyle = "#eef0f5"; x.font = `600 ${Math.round(13 * u)}px -apple-system,system-ui,sans-serif`; try { x.letterSpacing = `${(3 * u).toFixed(1)}px`; } catch {} x.fillText("STERNWARTE", zx + 24 * u, zy + 5 * u); try { x.letterSpacing = "0px"; } catch {}
    x.fillStyle = "rgba(238,240,245,.82)"; x.font = `400 ${Math.round(13 * u)}px -apple-system,system-ui,sans-serif`; x.textAlign = "right"; x.fillText(`${fmt.wt(ring.Z.T)} ${fmt.tag(ring.Z.T)}${D.demo ? " · " + t("haupt.demodaten") : ""}`, bw - rand, zy + 5 * u);
    const a = document.createElement("a"); a.download = hoch ? "sternwarte-4x5.png" : "sternwarte.png"; a.href = c.toDataURL("image/png"); window.__aufnahme = { w: c.width, h: c.height }; if (P.get("probe") !== "1") a.click(); else window.__aufnahme.url = a.href; }; img.src = url; }

// ---------- Without WebGL 2: a drawn sky with the same sentences ----------
function ohneGL() { const c = hc.getContext("2d") || document.createElement("canvas").getContext("2d"); hc.width = W * 2; hc.height = H * 2; if (!c) return; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = "source-over"; c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
  const az = wk + (mobil ? 0.2 : 0.74), k = mobil ? Math.min(1.6, W / 250) : Math.min(3.4, H / 265, (W - 420) / 250), mx = W * (mobil ? 0.5 : 0.58), my = mobil ? H * 0.36 : H * 0.45, T = ring.Z.T, sa = Math.sin(az), ca = Math.cos(az), ort = (p) => [mx + (p[0] * sa - p[2] * ca) * k, my - (p[0] * ca + p[2] * sa) * k * 0.55 - p[1] * k];
  const schein = (x, y, r, farbe, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, farbe.replace("A", a)); g.addColorStop(1, farbe.replace("A", 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  c.globalCompositeOperation = "lighter"; let n = 0;
  // Decoration: nebula in the colour of the repo along the arms, core in the middle
  for (const s of D.sterne) { if (s.t > T) continue; n++; if (s.gnr % 5) continue; const [x, y] = ort(s.pos), f = FARBEN[s.repo]; schein(x, y, 20 * k, `rgba(${Math.round(f[0] * 255)},${Math.round(f[1] * 255)},${Math.round(f[2] * 255)},A)`, 0.014); }
  if (n) { const [x, y] = ort([0, 0, 0]); schein(x, y, 26 * k, "rgba(255,226,180,A)", 0.3); schein(x, y, 7 * k, "rgba(255,250,240,A)", 0.8); }
  // Every bright point with a core is a star, the colour its age
  for (const s of D.sterne) { if (s.t > T) continue; const [x, y] = ort(s.pos), a = (T - s.t) / TAG, f = a < 1.5 ? "170,205,255" : a < 60 ? "255,246,234" : a < 400 ? "255,214,140" : "250,130,70", g = a < 1.5 ? 2.1 : 1 + s.klasse * 0.45; schein(x, y, g * 3.4, `rgba(${f},A)`, 0.2); c.fillStyle = `rgb(${f})`; c.beginPath(); c.arc(x, y, g, 0, 6.3); c.fill(); }
  const lage = E.lage(T); if (lage) { const [x, y] = ort(E.mitte); c.strokeStyle = "rgba(190,215,255,.7)"; c.lineWidth = 1.2; for (const r of [14, 22]) { c.beginPath(); c.ellipse(x, y, r, r * 0.55, 0, 0, 6.3); c.stroke(); } }
  c.globalCompositeOperation = "source-over"; }

// ---------- Start ----------
// Registered views with a surface of their own get the host once: data, state, wheel, sky and a few callbacks
{ const wirt = { D, S, ring, himmel, ruhig, P, weck: () => weck(), zeige: () => zeige(), angewandt: () => ansicht, setzeRepo: (i) => { S.repo = i; zeige(); }, buehne: () => M,
    // stelle(): the view has rearranged its own surface. The host plans again and brings the camera in line, so that plan and camera never drift apart.
    stelle: () => { if (S.ansicht !== "himmel" && himmel && !wartet) { plane(); wende(); himmel.flieg(pose("diagramm"), still, 3.6); weck(); } } }; for (const a of GEMELDET) if (a.start) a.start(wirt); }
$("ring").setAttribute("aria-valuemax", Math.round((T_MAX - ring.T_MIN) / MIN));   // Time wheel as a slider: minutes since its start
masse();
{ const tp = P.get("t"); if (tp) { const v = MOMENTE[tp] ?? (/^\d+$/.test(tp) ? +tp * MIN : NaN); if (Number.isFinite(v)) ring.Z.T = klemm(v, ring.T_MIN, T_MAX); } if (P.get("repo")) S.repo = D.repos.findIndex((r) => r.roh === P.get("repo")); if (P.get("a") && ANSICHTEN.some((x) => x[0] === P.get("a") && x[3])) S.ansicht = P.get("a"); if (P.get("e") === "1" && S.ansicht === "himmel" && E.lage(ring.Z.T)) { S.nah = true; S.repo = -1; } if (P.get("k") === "k1" && E.kand[1]) S.kandidat = "k1"; if (P.get("diag")) $("diag").hidden = false; }
if (himmel) {
  const direkt = still || P.get("intro") === "0" || (location.hash.length > 1 && !P.get("lupe") && P.get("intro") !== "1");
  if (direkt) { document.body.classList.remove("vorspiel"); himmel.setzeZeit(ring.Z.T, 0, true); zeige(true); } else { zeige(true); vorspiel(); }
} else { document.body.classList.remove("vorspiel"); $("namen").style.display = "none"; texte(); if (!mobil) $("anker").style.top = Math.round($("kopf").getBoundingClientRect().bottom + 26) + "px"; ohneGL(); ring.zeichne({ repo: -1 }); $("legende").textContent = t("haupt.ohneGl"); setInterval(() => { if (ring.schritt(0.05)) { texte(); ohneGL(); ring.zeichne({ repo: -1 }); } }, 50); }
weck();
haltFrisch(() => Math.abs(zielT() - T_JETZT) < MIN && !S.spielt && !S.tabelle);
window.__sternwarte = { D, S, ring, himmel, geh, zeige, weck, spiele, pose, buehne: () => M, ansicht: () => ansicht, figur: () => figC, zahlen: () => ({ gezeichnet: himmel ? himmel.zahlSichtbar() : null, daten: D.zaehle(ring.Z.T), lage: E.lage(ring.Z.T), zeiten: [...zeiten], stufe }) };
