// The data of the instrument: the answer of /api/instrument.json, turned into what the views read.
// Nothing here invents a figure. Places in the sky follow from the moments alone (the same data give the same galaxy);
// what the server does not know stays null, and null is never drawn as zero.
import { t, fmt, esc } from "./i18n.js";
export { fmt };

// Tint of each repository (nebula, lines, curves) and of each source of visitors. The colour of a star stays its age.
const PALETTE = [[0.3, 0.55, 1], [1, 0.64, 0.2], [1, 0.3, 0.48], [0.14, 0.9, 0.72], [0.66, 0.42, 1], [0.6, 0.86, 1], [0.54, 1, 0.4]];
export const MAX_REPOS = 64;   // size of the colour table in the shaders
export const FARBEN = [];      // filled by baueDaten: one tint for each repository, by its lasting slot
export const QFARBEN = [[1, 0.52, 0.14], [0.36, 0.6, 1], [0.18, 0.9, 0.74], [1, 0.36, 0.58], [0.4, 0.42, 0.5]];
export const css = (c, a = 1) => `rgba(${c.map((v) => Math.round(Math.pow(v, 0.6) * 255)).join(",")},${a})`;
export const TAG = 864e5, STD = 36e5, MIN = 6e4;
export const utc = (y, m, d, h = 0, mi = 0) => Date.UTC(y, m - 1, d, h, mi);
const zeit = (s) => (s ? Date.parse(s.length === 10 ? s + "T00:00:00Z" : s) : null);
const tagVonText = (s) => Math.floor(zeit(s.slice(0, 10)) / TAG);

function zufall(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gaussFrei = (r) => { let u = 0; while (u < 1e-9) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * r()); }, gauss = gaussFrei;
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
// The first seven slots keep the tints of the design; later ones turn the hue by the golden angle, so that neighbours differ.
function tint(slot) { if (slot < PALETTE.length) return PALETTE[slot]; const h = (slot * 0.618034) % 1, f = (n) => { const k = (n + h * 6) % 6; return 1 - 0.72 * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)]; }

// GitHub allows names of 100 characters. Labels show a long one with its beginning and its end; tables show it whole.
const kurzName = (s) => (s.length > 24 ? s.slice(0, 14) + "…" + s.slice(-9) : s);
export const KORN_HOECHSTENS = 36000;   // more visitors than this are drawn as one grain for several

export function baueDaten(roh) {
  const jetzt = zeit(roh.generated_at), heute = Math.floor(jetzt / TAG) * TAG, konto = "sternwarte";
  // ---- repositories and stars -------------------------------------------------------------------------------------
  const namen = new Map();
  const repos = roh.repos.slice(0, MAX_REPOS).map((r, i) => { namen.set(r.name, i); FARBEN[i] = tint(r.slot ?? i);
    return { i, name: esc(kurzName(r.name)), voll: esc(r.name), roh: r.name, kurzRoh: kurzName(r.name), slot: r.slot, privat: !!r.private, url: r.url, sprache: r.language, beschreibung: r.description, ci: r.ci_failing, geboren: zeit(r.created_at), summe: r.summary, n: 0, sterne: [], spruenge: [] }; });
  while (FARBEN.length < MAX_REPOS) FARBEN.push([0.5, 0.55, 0.7]);
  const zeiten = repos.map(() => []);
  for (const s of roh.stars) { const i = namen.get(s.repo); if (i == null) continue; const ms = zeit(s.at); if (ms > jetzt) continue; zeiten[i].push([ms, s.precision, s.login]); }
  for (const r of repos) { zeiten[r.i].sort((a, b) => a[0] - b[0]); r.n = zeiten[r.i].length; r.leer = !r.n; r.start = r.n ? zeiten[r.i][0][0] : Math.min(r.geboren ?? jetzt, jetzt); }
  const T_MAX = jetzt, E0 = repos.length ? Math.min(...repos.map((r) => r.start)) : jetzt - 30 * TAG, E0TAG = Math.floor(E0 / TAG) * TAG, A = Math.max(1, (T_MAX - E0) / TAG);
  // Radius = time. The last days are stretched so that hours stay readable; the rings in the picture name that.
  // A young account has fewer knots: only those that lie well inside its age.
  const KN = [[0, 100], ...[[2, 80], [7, 75], [30, 68], [365, 41]].filter(([a]) => a < A / 1.5), [A, 7]];
  const radiusAlter = (a) => { if (a <= 0) return 100 + Math.min(8, -a * 10); for (let j = 1; j < KN.length; j++) if (a <= KN[j][0]) { const [a0, r0] = KN[j - 1], [a1, r1] = KN[j]; return r0 + ((a - a0) / (a1 - a0)) * (r1 - r0); } return 7; };
  const radius = (ms) => radiusAlter((T_MAX - ms) / TAG);
  const ordnung = [...repos].sort((a, b) => a.start - b.start || a.i - b.i);
  ordnung.forEach((r, o) => { r.basis = (o / Math.max(1, repos.length)) * 6.2831853 + ((hash(konto + r.roh) % 1000) / 1000 - 0.5) * 0.12; r.breite = (1.6 + 0.3 * Math.sqrt(Math.min(r.n, 900))) * Math.min(1, 9 / Math.max(9, repos.length) + 0.35); });
  const winkel = (r, rad) => r.basis + 2.5 * Math.log(1 + (3 * rad) / 100);
  const punkt = (r, rad, quer = 0, hoch = 0) => { const w = winkel(r, rad) + quer / Math.max(rad, 2.5); return [rad * Math.cos(w), hoch, rad * Math.sin(w)]; };

  // ---- the jump of the close-up, if the server found one ----------------------------------------------------------
  const ev = roh.event && namen.has(roh.event.repo) ? roh.event : null, evRepo = ev ? repos[namen.get(ev.repo)] : null, evTag = ev ? zeit(ev.day) : -1;
  const evStart = ev ? zeit(ev.start) : Infinity, evEnde = ev ? zeit(ev.end) : -Infinity;
  const stunde = (h, m = 0) => evTag + h * STD + m * MIN;
  const R0 = ev ? radius((evStart + evEnde) / 2) : 100, punktE = (rad, quer = 0, hoch = 0) => { const w = winkel(evRepo, R0) + quer / R0; return [rad * Math.cos(w), hoch, rad * Math.sin(w)]; };
  const imSprung = (r, ms, genau) => ev && r === evRepo && genau && ms >= evStart && ms <= evEnde;

  const sterne = [], viele = roh.stars.length > 3000;
  for (const r of repos) {
    // With thousands of stars the rare far outliers of the scatter would reach under the controls: there the scatter is bounded.
    const z = zufall(hash(konto + "/" + r.roh)), l = zeiten[r.i], jeTag = new Map(), tagMitte = new Map(), gauss = viele ? (q) => Math.max(-2.3, Math.min(2.3, gaussFrei(q))) : gaussFrei;
    for (const [ms] of l) { const d = Math.floor(ms / TAG); jeTag.set(d, (jeTag.get(d) || 0) + 1); }
    l.forEach(([ms, art, login], j) => {
      const d = Math.floor(ms / TAG), nTag = jeTag.get(d), rad = radius(ms), schmal = Math.pow(Math.max(rad, 4) / 100, 0.35), genau = art === "exact";
      if (!tagMitte.has(d)) tagMitte.set(d, [gauss(z) * r.breite * schmal, gauss(z) * r.breite * 0.42 * (0.6 + 2.2 * Math.exp(-rad / 16))]);
      const [q0, h0] = tagMitte.get(d), eng = nTag > 8 ? 0.2 * Math.sqrt(nTag) : nTag > 1 ? 0.36 * Math.sqrt(nTag) : 0;
      const sprung = imSprung(r, ms, genau), quer = q0 + gauss(z) * (sprung ? 0.26 : eng), hoch = sprung ? gauss(z) * 0.06 : h0 * (nTag > 8 ? 0.3 : 1) + gauss(z) * (nTag > 8 ? 0.5 : eng * 0.5);
      // genau: GitHub named the moment. art "seen": first seen at this moment, given earlier that day. art "day": only the day is known.
      const nr = j + 1, s = { t: ms, genau, art, sprung, login: login ? esc(login) : null, repo: r.i, nr, quer, rad, pos: sprung ? punktE(rad, quer, hoch) : punkt(r, rad, quer, hoch), klasse: nr === 1 || nr % 100 === 0 ? 3 : nr % 50 === 0 ? 2 : nr % 10 === 0 ? 1 : 0, saat: z() };
      r.sterne.push(s); sterne.push(s);
    });
    r.radStart = radius(r.start);
  }
  sterne.sort((a, b) => a.t - b.t || a.repo - b.repo); sterne.forEach((s, j) => { s.i = j; s.gnr = j + 1; if (s.gnr % 1000 === 0) s.klasse = 4; });
  const zaehle = (T, repo = -1) => { const l = repo < 0 ? sterne : repos[repo].sterne; let lo = 0, hi = l.length; while (lo < hi) { const m = (lo + hi) >> 1; if (l[m].t <= T) lo = m + 1; else hi = m; } return lo; };

  // ---- recorded days: visitors, clones, downloads, PyPI, open issues ----------------------------------------------
  const tage = [...roh.traffic.map((x) => x.day), ...roh.snapshots.map((x) => x.day), ...roh.pypi.map((x) => x.day)].sort();
  const REC0 = tage.length ? Math.min(zeit(tage[0]), heute) : heute, RECN = Math.round((heute - REC0) / TAG) + 1, tagNr = (s) => Math.round((zeit(s) - REC0) / TAG);
  const leer = () => new Array(RECN).fill(null), bes = repos.map(leer), aufrufe = repos.map(leer), klone = repos.map(leer);
  let besBis = -1, besVon = RECN;
  for (const x of roh.traffic) { const i = namen.get(x.repo), d = tagNr(x.day); if (i == null || d < 0 || d >= RECN) continue;
    if (x.kind === "views") { bes[i][d] = x.uniques; aufrufe[i][d] = x.count; besBis = Math.max(besBis, d); besVon = Math.min(besVon, d); } else klone[i][d] = { n: x.count, u: x.uniques }; }
  // Until which recorded day were figures known at the moment T? Now it is what the server has. For an earlier moment nobody
  // recorded it, so the page assumes the delay it sees now (the time from the end of the newest known day until now, at most 36 hours).
  const verzug = (bis) => Math.min(36 * STD, Math.max(0, jetzt - (REC0 + (bis + 1) * TAG)));
  const bekanntBis = (T) => Math.min(besBis, Math.floor((T - verzug(besBis) - REC0) / TAG) - 1);

  // Sources of visitors: GitHub names them as a list over 14 days for each repository, not for each visitor.
  // The grains of those days carry the shares of that list; which grain came from where is not known.
  const liste14 = (rows) => { const je = repos.map(() => ({ tag: -1, zeilen: [] })); for (const x of rows) { const i = namen.get(x.repo); if (i == null) continue; je[i].tag = tagNr(x.day); je[i].zeilen.push(x); } return je; };
  const verweise = liste14(roh.referrers), seitenJe = liste14(roh.paths), gesamt = new Map();
  for (const v of verweise) for (const x of v.zeilen) gesamt.set(x.name, (gesamt.get(x.name) || 0) + x.uniques);
  const spitze = [...gesamt].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 4).map(([name]) => name);
  const QUELLEN = [...spitze.map(esc), ...Array(4 - spitze.length).fill(null), t("daten.uebrige")], qNr = (name) => { const j = spitze.indexOf(name); return j < 0 ? 4 : j; };

  let besucherAlle = 0; for (const b of bes) for (const n of b) besucherAlle += n || 0;
  const kornJe = Math.max(1, Math.ceil(besucherAlle / KORN_HOECHSTENS)), koerner = [], tagRad = (d, f) => radius(REC0 + (d + f) * TAG);
  for (const r of repos) {
    const z = zufall(hash(konto + "#" + r.roh)), v = verweise[r.i], anteil = [0, 0, 0, 0, 0]; let summe = 0;
    for (const x of v.zeilen) { anteil[qNr(x.name)] += x.uniques; summe += x.uniques; }
    let rest = 0, lauf = 0;
    for (let d = 0; d < RECN; d++) {
      const n = bes[r.i][d]; if (n == null) { z(); continue; }
      const inListe = summe > 0 && d <= v.tag && d > v.tag - 14, eigen = ev && r === evRepo && REC0 + d * TAG === evTag;
      rest += n / kornJe; const stueck = Math.floor(rest); rest -= stueck;
      for (let j = 0; j < stueck; j++) {
        // The share of each source, spread evenly over the grains of the listed days. Outside the list the source is unknown.
        let q = 4; if (inListe) { const stelle = ((lauf++ * 0.6180339887) % 1) * summe; let bis = 0; for (let k = 0; k < 5; k++) { bis += anteil[k]; if (stelle < bis) { q = k; break; } } }
        const rad = tagRad(d, z());
        koerner.push({ repo: r.i, tag: d, quelle: q, bekannt: inListe, saat: z(), pos: (eigen ? punktE : (a, b, c) => punkt(r, a, b, c))(rad, gauss(z) * r.breite * (eigen ? 1.1 : 2.1) + (eigen ? sprungQuer() : 0), gauss(z) * r.breite * 0.45) });
      }
    }
  }
  function sprungQuer() { const l = evRepo.sterne.filter((s) => s.sprung); return l.length ? l.reduce((a, s) => a + s.quer, 0) / l.length : 0; }

  // ---- what is usual, and what stood out --------------------------------------------------------------------------
  const woche = (T, i) => zaehle(T, i) - zaehle(T - 7 * TAG, i);
  // The usual week: the median of up to eight weeks before, counting only weeks in which the repository (or the account) existed.
  // With fewer than two such weeks nothing is usual yet: null.
  const median8 = (T, i) => { const seit = i >= 0 ? repos[i].start : E0, n = Math.min(8, Math.floor((T - 7 * TAG - seit) / (7 * TAG))); if (n < 2) return null; const l = []; for (let k = 1; k <= n; k++) l.push(woche(T - k * 7 * TAG, i)); l.sort((a, b) => a - b); return n % 2 ? l[(n - 1) / 2] : (l[n / 2 - 1] + l[n / 2]) / 2; };
  // Earlier jumps come from the server (one rule for the page and for assistants). Each gets its place among its stars.
  const spruenge = [];
  for (const j of roh.jumps || []) { const i = namen.get(j.repo); if (i == null) continue; const r = repos[i], von = zeit(j.from), bis = zeit(j.to) + TAG - 1, l = r.sterne.filter((s) => s.t >= von && s.t <= bis); if (!l.length) continue;
    if (ev && r === evRepo && zeit(j.peak_day) === evTag) continue;   // the newest one is the close-up itself
    const c = [0, 0, 0]; for (const s of l) for (let k = 0; k < 3; k++) c[k] += s.pos[k] / l.length;
    spruenge.push({ repo: i, t: l[0].t, ende: l[l.length - 1].t, n: l.length, tage: Math.round((zeit(j.to) - von) / TAG) + 1, vor: zaehle(l[0].t - 1, i), pos: c, rad: radius((l[0].t + l[l.length - 1].t) / 2), ueblich: Math.max(1, Math.round(j.usual_per_week)), gipfel: zeit(j.peak_day), offen: j.undated_channel && { besucher: j.undated_channel.visitors_sent_14d, kanal: j.undated_channel.source === "website" && j.undated_channel.site ? esc(j.undated_channel.site) : t("quelle." + j.undated_channel.source) }, kand: (j.candidates || []).map((k) => ({ roh: k, t: zeit(k.published_at), wer: k.author ? t("quelle.postVon", esc(k.author)) : k.source === "website" && k.site ? esc(k.site) : k.source === "github" ? esc(k.title) : t("quelle." + k.source), kanal: k.source === "website" && k.site ? esc(k.site) : t("quelle." + k.source), stufen: k.stages.map((s) => ({ ab: zeit(s.from), stufe: s.stage })) })) }); }
  // Is a past jump still fresh at the moment T? Then the sentence names it.
  const auffaellig = (T) => { let best = null; for (const sp of spruenge) if (sp.t <= T && T - sp.ende < 7 * TAG) { const n = zaehle(T, sp.repo) - zaehle(sp.t - 1, sp.repo); if (!best || n > best.n) best = { repo: sp.repo, n, m: sp.ueblich, sprung: sp }; } return best; };

  // ---- the close-up: stars of one day over their hours, and the publications near them ---------------------------
  let ereignis;
  if (ev) {
    const neu = evRepo.sterne.filter((s) => s.sprung), quer = sprungQuer();
    const kand = ev.candidates.slice(0, 2).map((k, j) => ({ id: "k" + j, name: esc(k.title), kurz: k.source === "website" && k.site ? esc(k.site) : k.source === "github" ? esc(k.title) : t("quelle." + k.source), art: k.source, t: zeit(k.published_at), veroeffentlicht: zeit(k.published_at), ab: zeit(k.found_at) ?? zeit(k.published_at), url: k.url,
      quelleNr: spitze.findIndex((n) => !!k.site && n.toLowerCase().replace(/^www\./, "") === k.site), davor: k.stars_before, danach: k.stars_after, geschickt: k.visitors_sent_14d, besucher14: k.visitors_14d, reichweite: k.reach, stufen: k.stages.map((s) => ({ ab: zeit(s.from), stufe: { possible: "moeglich", probable: "wahrscheinlich", supported: "gestuetzt" }[s.stage] || "moeglich" })) }));
    const alle = [evStart, evEnde, ...kand.map((k) => k.t).filter((x) => x >= evTag && x < evTag + TAG)];
    const h0 = Math.max(0, Math.floor((Math.min(...alle) - evTag) / STD - 1.7)), h1 = Math.min(24, Math.max(h0 + 8, Math.ceil((Math.max(...alle) - evTag) / STD + 1)));
    for (const k of kand) { k.t = Math.max(k.t, stunde(h0 + 0.3)); k.rad = radius(k.t); k.seite = quer - 1.2; k.pos = punktE(k.rad, k.seite, 0); }
    const T_FUND = kand.length ? Math.min(...kand.map((k) => k.ab)) : Infinity, w0 = winkel(evRepo, R0) + quer / R0;
    const stufeVon = (k, T) => { let s = null; for (const x of k.stufen) if (x.ab <= T) s = x.stufe; return s; };
    ereignis = {
      da: true, repo: evRepo.i, start: evStart, ende: evEnde, tag: evTag, vorher: ev.before, ohneZeit: ev.without_time, ueblich: ev.usual_per_week, quer, kand, T_FUND, h0, h1, oben: -1, lang: [Math.cos(w0), Math.sin(w0)], stunde,
      mitte: punktE(R0, quer - 0.15, 0), radVon: radius(stunde(h0 + 1)), offenPos: punktE(radius(evStart - 50 * MIN), quer - 1.0, 0), punkt: punktE, stufeVon,
      // The stage at the moment T comes from the server's list: nothing here weighs evidence.
      lage(T) { if (T < evStart) return null; const da = neu.filter((s) => s.t <= T), k0 = kand[0], davor = k0 ? da.filter((s) => s.t < k0.t).length : 0;
        return { neu: da.length, davor, danach: da.length - davor, stufe: (k0 && stufeVon(k0, T)) || "offen", gesamt: ev.before + da.length }; },
    };
  } else {
    // No jump: every question about it answers "none". The camera still needs a direction: the tip of the youngest arm.
    const r = ordnung[ordnung.length - 1], w = r ? winkel(r, 100) : 0;
    ereignis = { da: false, repo: -1, start: Infinity, ende: -Infinity, tag: -1, vorher: 0, quer: 0, kand: [], T_FUND: Infinity, h0: 6, h1: 18, oben: -1, lang: [Math.cos(w), Math.sin(w)], stunde, mitte: [100 * Math.cos(w), 0, 100 * Math.sin(w)], radVon: 100, offenPos: [0, 0, 0], punkt: (rad, q = 0, h = 0) => [rad * Math.cos(w), h, rad * Math.sin(w)], stufeVon: () => null, lage: () => null };
  }

  // From when on were publications looked for? The first sighting on record; null if none was ever recorded.
  const funde = (roh.publications || []).map((p) => zeit(p.found_at)).filter((x) => x != null), T_ERW = funde.length ? Math.min(...funde) : null;

  // ---- the state of the sources, as the last collection left it ---------------------------------------------------
  const quellen = (roh.sources || []).map((q) => ({ ...q, ok: zeit(q.last_ok), seit: zeit(q.failing_since) }));
  const quellenStand = () => quellen.map((q) => {
    const name = t("quellen.name." + q.name), wann = q.ok == null ? "" : jetzt - q.ok < TAG ? fmt.uhr(q.ok) : fmt.kurz(q.ok);
    if (q.state === "never") return { id: q.name, name, zustand: "nie", kurz: t("quellen.nie"), text: t("quellen.textNie", name), archiv: false };
    if (q.state === "failing") return { id: q.name, name, zustand: "gestoert", kurz: t("quellen.gestoert"), text: t("quellen.textGestoert", name, q.seit == null ? null : `${fmt.wt(q.seit)} ${fmt.kurz(q.seit)}, ${fmt.uhr(q.seit)}`, q.errors.map(esc).join(", "), q.failing.length, q.asked), archiv: false };
    if (q.state === "stale") return { id: q.name, name, zustand: "verzug", kurz: t("quellen.bis", wann), text: t("quellen.textAlt", name, `${fmt.wt(q.ok)} ${fmt.kurz(q.ok)}, ${fmt.uhr(q.ok)}`), archiv: false };
    const mehr = q.name === "traffic" && besBis >= 0 ? " " + t("quellen.verkehrBis", fmt.kurz(REC0 + besBis * TAG)) : "";
    return { id: q.name, name, zustand: "frisch", kurz: wann, text: t("quellen.textFrisch", name, `${fmt.wt(q.ok)} ${fmt.kurz(q.ok)}, ${fmt.uhr(q.ok)}`) + mehr, archiv: false }; });

  return { roh, demo: !!roh.demo, jetzt, heute, repos, sterne, koerner, kornJe, bes, aufrufe, klone, besVon, besBis, spruenge, woche, median8, auffaellig, T_ERW, E0, E0TAG, A, radius, radiusAlter, winkel, punkt, REC0, RECN, QUELLEN, verweise, seitenJe, ereignis, zaehle, bekanntBis, verzug, quellen, quellenStand, hinweise: roh.alerts || [], namen, tagNr, tagRel: (ms) => (ms - E0) / TAG };
}

// ---- loading: the page waits for its data, and says so when they do not come --------------------------------------
async function lade() {
  const antwort = await fetch("api/instrument.json", { cache: "no-store" });
  if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
  return antwort.json();
}
let geladen;
try { geladen = baueDaten(await lade()); } catch (fehler) {
  const p = document.getElementById("stoer"); if (p) { p.hidden = false; document.getElementById("stoertext").textContent = t("seite.ladefehler"); }
  document.body.classList.remove("vorspiel"); throw fehler;
}
export const D = geladen;
export const T_JETZT = D.jetzt, T_MAX = D.jetzt;
// Looks for a newer answer every quarter of an hour and reloads when there is one, unless the person is turning the wheel.
export function haltFrisch(ruhtAufJetzt) { setInterval(async () => { if (document.hidden || !ruhtAufJetzt()) return; try { const neu = await lade(); if (neu.synced_at !== D.roh.synced_at || neu.generated_at.slice(0, 10) !== D.roh.generated_at.slice(0, 10)) location.reload(); } catch {} }, 15 * 60000); }
