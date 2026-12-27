// Views of space: growth (Verlauf), shares (Anteile), origin (Herkunft). "The galaxy never leaves the screen."
// Each view is a deformation of the galaxy itself: the same stars, the same nebula, the same core, the same dust, seen from another standpoint.
// A view delivers: target places for stars and grains, fine guide lines, marks (in space or fixed in the picture), head line, explanatory text (lies), hover, table,
// plus its camera standpoint (pose) and what remains of the sky (buehne: core, nebula, tint). The margins come from the measured stage (buehne.js), not from fixed sizes.
import { fmt, TAG, FARBEN, QFARBEN, css } from "./daten.js";
import { baueZahlen } from "./zahl-daten.js";
import { t, esc } from "./i18n.js";

const fr = (v) => v - Math.floor(v);
const WEISS = [0.86, 0.9, 1], LICHT = [0.7, 0.83, 1], TAU = 6.2831853;
const schoen = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))); return (v / p >= 5 ? 5 : v / p >= 2 ? 2 : 1) * p; };
const mal = (c, a) => [c[0] * a, c[1] * a, c[2] * a];
export const farbe = (c) => `<i style="display:inline-block;width:12px;height:2px;background:${css(c)};margin-right:7px;vertical-align:middle;position:relative;top:-1px"></i>`;
// Clock position on the disc: angle 0 lies at the back, it runs clockwise (seen from above, camera in front)
export const uhr = (R, w, y = 0) => [R * Math.sin(w), y, -R * Math.cos(w)];

export function stift() {
  const lp = [], lc = [], fp = [], fc = [];
  const linie = (a, b, c = WEISS, al = 1) => { lp.push(a[0], a[1], a[2], b[0], b[1], b[2]); lc.push(c[0] * al, c[1] * al, c[2] * al, c[0] * al, c[1] * al, c[2] * al); };
  const strich = (a, b, c = WEISS, al = 1, n = 16) => { for (let i = 0; i < n; i += 2) { const s = i / n, e = (i + 1) / n; linie([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s], [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e], c, al); } };
  // Quad a, b, c, d with its own colour at each corner
  const flaeche = (a, b, c, d, ca, cb, cc, cd) => { fp.push(...a, ...b, ...c, ...a, ...c, ...d); fc.push(...ca, ...cb, ...cc, ...ca, ...cc, ...cd); };
  // Arc around a centre in the plane of the disc, dashed if wanted
  const bogen = (R, w0, w1, c = WEISS, al = 1, o = {}) => { const m = o.m || [0, 0, 0], n = Math.max(2, Math.ceil(Math.abs(w1 - w0) / (o.schritt || 0.05))); for (let j = 0; j < n; j++) { if (o.strich && j % 2) continue; const a = w0 + ((w1 - w0) * j) / n, b = w0 + ((w1 - w0) * (j + 1)) / n; linie([m[0] + R * Math.sin(a), m[1], m[2] - R * Math.cos(a)], [m[0] + R * Math.sin(b), m[1], m[2] - R * Math.cos(b)], c, al); } };
  // Soft glow: a fan around a point, bright in the middle, zero at the rim. o.auf: upright towards the camera instead of lying in the disc.
  const schein = (m, R, c, a, o = {}) => { const n = o.n || 22, ri = R * 0.3, P = (r, w) => (o.auf ? [m[0] + o.auf[0] * r * Math.cos(w), m[1] + r * Math.sin(w), m[2] + o.auf[2] * r * Math.cos(w)] : [m[0] + r * Math.cos(w), m[1], m[2] + r * Math.sin(w)]), ci = mal(c, a * 0.3), cm = mal(c, a), nul = [0, 0, 0];
    for (let j = 0; j < n; j++) { const w0 = (j / n) * TAU, w1 = ((j + 1) / n) * TAU; fp.push(...m, ...P(ri, w0), ...P(ri, w1)); fc.push(...cm, ...ci, ...ci); flaeche(P(ri, w0), P(R, w0), P(R, w1), P(ri, w1), ci, nul, nul, ci); } };
  return { lp, lc, fp, fc, linie, strich, flaeche, bogen, schein };
}
// Choose the camera standpoint so that an object of half width hw and half height hh (in world units, as it stands in the picture) fits into the free area
export function passe(W, H, fov, hw, hh, rand, mehr = 1.06) {
  const aw = W - rand.l - rand.r, ah = H - rand.t - rand.b, f = H / (2 * Math.tan((fov * Math.PI) / 360));
  return { dist: f * Math.max(hw / (aw / 2), hh / (ah / 2)) * mehr, sx: (rand.l + aw / 2 - W / 2) / W, sy: (rand.t + ah / 2 - H / 2) / H, fov };
}
const naechster = (px, py, pr, punkte, max) => { let best = -1, bd = max * max; for (let j = 0; j < punkte.length; j++) { const p = pr(...punkte[j]); if (!p) continue; const d = (p[0] - px) ** 2 + (p[1] - py) ** 2; if (d < bd) { bd = d; best = j; } } return best; };

export function baueRaum(name, { D, S, T, mobil, flach, W = 1440, H = 900, M: BM }) {
  const E = D.ereignis, f = S.repo, Z = stift(), { fp, fc } = Z, { linie, strich, flaeche, bogen, schein } = Z, marken = [], hoch = W < 700;
  const mitPrivat = (r) => r.name + (r.privat ? ` · ${t("haupt.privat")}` : ""), wer = f >= 0 ? mitPrivat(D.repos[f]) : t("raum.alleRepos"), gr = `${W}x${H}`;
  const marke = (key, p, html, cls = "", o = {}) => marken.push({ key, p, html, cls, ...o });
  const AUS = [[0, -18], [0, 18], [0, -34], [0, 34]];
  // Fallback places around a spot: near first, then farther. Right of the spot the mark writes to the right, left of it to the left, above and below centred.
  const rundum = (radien = [14, 30, 50, 76, 104], hoehe = 1) => { const l = []; for (const r of radien) for (const w of [-90, -45, -135, 0, 180, 45, 135, 90]) { const a = (w * Math.PI) / 180, c = Math.cos(a), s2 = Math.sin(a); l.push([Math.round(r * c), Math.round(r * s2 * hoehe), c > 0.3 ? "links" : c < -0.3 ? "rechts" : "mitte"]); } return l; };
  // Reading aid: one or two sentences under the head figure that say how to read the picture
  let liesText = ""; const lies = (html) => { liesText = html; };   // the explanatory text stands in the head under the figure and is measured there with it
  if (!D.qz) { D.qz = D.repos.map(() => Array.from({ length: D.RECN }, () => [0, 0, 0, 0, 0])); for (const k of D.koerner) D.qz[k.repo][k.tag][k.quelle]++; }
  const tagSumme = (d) => { let n = null; for (const r of D.repos) if ((f < 0 || r.i === f) && D.bes[r.i][d] != null) n = (n || 0) + D.bes[r.i][d]; return n; };
  const sterneAm = (d) => { const t0 = D.REC0 + d * TAG; return D.zaehle(Math.min(T, t0 + TAG - 1), f) - D.zaehle(t0 - 1, f); };
  const zeichnung = () => ({ lp: Z.lp, lc: Z.lc, fp: Z.fp, fc: Z.fc });
  const azHimmel = Math.atan2(E.mitte[2], E.mitte[0]) - (hoch ? 0.62 : 0.95);   // the same viewing angle as in the galaxy
  const zf = (j) => fr(Math.sin(j * 12.9898 + 4.1) * 43758.5453);
  // Margins of the figure from the measured stage: at the top the head (portrait) or the bar (landscape) ends, at the bottom the bar (portrait) or the clock (landscape) begins
  const F = BM ? BM.frei : { l: 0, t: hoch ? 172 : 58, r: W, b: hoch ? H - 268 : H - 158 }, ob = F.t, un = H - F.b;
  const rand = hoch ? { l: 6, r: 6, t: ob + 6, b: un + 14 } : flach ? { l: F.l + 24, r: 30, t: ob + 6, b: un + 10 } : { l: 60, r: 60, t: ob + 26, b: un + 38 };

  // ---------- Verlauf (growth): the disc stays flat, each arm rises star by star into a mountain range of nebula ----------
  if (name === "verlauf") {
    const liste = f >= 0 ? [D.repos[f]] : D.repos, nmax = Math.max(12, ...liste.map((r) => r.n)), Hmax = hoch ? 150 : flach ? 40 : 58, hs = Hmax / nmax, pol = hoch ? 1.2 : 1.18;
    // Step of the notches on the plumb line: 100 stars for a few hundred, wider for more, so that the tallest arm carries at most about eight
    let kerbe = Math.max(100, schoen(nmax / 8)); while (nmax / kerbe > 8) kerbe = schoen(kerbe * 2.5);
    // smoothed centre line of each arm, computed once
    if (!D._glatt) D._glatt = D.repos.map((r) => r.sterne.map((s, i, l) => { let x = 0, z = 0, n = 0; for (let j = Math.max(0, i - 4); j <= Math.min(l.length - 1, i + 4); j++) { x += l[j].pos[0]; z += l[j].pos[2]; n++; } return [x / n, z / n]; }));
    const gipfel = [];
    for (const r of liste) { if (r.start > T) continue; const c = FARBEN[r.i], g = D._glatt[r.i], l = r.sterne; let v = null, n = 0;
      for (let i = 0; i < l.length && l[i].t <= T; i++) { const a = [g[i][0], hs * l[i].nr, g[i][1]]; n = l[i].nr;
        if (v) { linie(v, a, c, 0.5); flaeche(v, a, [a[0], 0, a[2]], [v[0], 0, v[2]], mal(c, 0.075), mal(c, 0.075), mal(c, 0), mal(c, 0)); } v = a; }
      if (!v) continue;
      // Plumb line from the summit onto the disc: the figure stands here
      linie(v, [v[0], 0, v[2]], c, 0.55); bogen(1.6, 0, TAU, c, 0.5, { m: [v[0], 0, v[2]], schritt: 0.4 });
      const rr = Math.hypot(v[0], v[2]) || 1, tx = (-v[2] / rr) * 1.6, tz = (v[0] / rr) * 1.6; for (let k = kerbe; k < n; k += kerbe) linie([v[0] - tx, hs * k, v[2] - tz], [v[0] + tx, hs * k, v[2] + tz], c, 0.9);
      gipfel.push({ r, p: v, n }); }
    // Year rings on the disc, the present state outside. One ring for each turn of the year between the first star and T;
    // the small offset of the labels counts from the middle year of all rings up to today, so that a label keeps its place while the wheel turns.
    const j0 = new Date(D.E0).getUTCFullYear(), jMitte = (j0 + 1 + new Date(D.jetzt).getUTCFullYear()) / 2;
    for (let j = j0; ; j++) { const tj = Date.UTC(j, 0, 1); if (tj > T) break; if (tj < D.E0) continue; const R = D.radius(tj); bogen(R, 0, TAU, WEISS, 0.1); const wj = azHimmel + (hoch ? 0.06 * (j - jMitte) : 0.35); marke("j" + j, [R * Math.cos(wj), 0, R * Math.sin(wj)], String(j), "jahr mitte mittig", { aufFigur: true }); }   // portrait: in front on the ring, where no arm stands before it
    bogen(Math.max(8, D.radius(T)), 0, TAU, WEISS, 0.06, { strich: true, schritt: 0.02 });
    gipfel.sort((a, b) => b.n - a.n).forEach((g, k) => { marke("g" + g.r.i, [g.p[0], g.p[1] + 1.5, g.p[2]], `${farbe(FARBEN[g.r.i])}<b>${g.r.name}</b> ${fmt.zahl(g.n)}`, hoch ? "mittig" : "ueber", hoch ? { dx: 10, dy: -6, aus: rundum([14, 28, 46, 68, 94, 124, 156], 0.8), fuehr: true, pflicht: true } : { aus: [[8, 14], [-8, -16], [8, 30], [-40, -16], [8, -34]] });
      if (k === 0 && !hoch) for (let n = kerbe; n < g.n; n += kerbe) marke("y" + n, [g.p[0], hs * n, g.p[2]], fmt.zahl(n), "jahr rechts mittig", { aus: [] , dx: -8 }); });
    // A repository may have several earlier jumps: the first keeps the key "sp" + repo, later ones get a running number.
    if (f < 0 && !hoch) { const je = {}; for (const sp of D.spruenge) { const k = je[sp.repo] = (je[sp.repo] || 0) + 1; if (sp.t <= T) marke("sp" + sp.repo + (k > 1 ? "_" + k : ""), [sp.pos[0], hs * (sp.vor + sp.n * 0.6), sp.pos[2]], t("raum.sprungMarke", sp.n, sp.tage), "leise rechts mittig", { dx: -10, aus: AUS }); } }
    lies(hoch || flach ? t("raum.verlaufLiesKurz") : t("raum.verlaufLies", nmax > kerbe ? kerbe : 0));
    const keiner = f >= 0 ? D.repos[f].leer : !D.sterne.length, erster = (r) => (r.leer || r.start > T ? t("raum.keiner") : fmt.tag(r.start));
    const ges = D.zaehle(T, f), ty = (Hmax * Math.sin(pol) - 100 * Math.cos(pol)) / (2 * Math.sin(pol)) + (hoch ? 0 : 5), hh = (Hmax - ty) * Math.sin(pol);
    return { name, lies: liesText, key: `verlauf|${f}|${gr}`, zeichnung, marken, farbart: 1, fluss: false, namen: null, korn: () => null,
      pose: { az: azHimmel, pol, x: 0, y: ty, z: 0, ...passe(W, H, hoch ? 40 : 30, 100, hh, hoch ? rand : { ...rand, t: ob + 62 }, 1.2) }, buehne: { kern: 1, kernMass: 1, nebel: 1, nebelMass: 1, dunkel: 0.6, ton: 0.34, fern: 0.8, frei: true },
      kopf: [fmt.zahl(ges), keiner ? t("raum.verlaufKopfLeer", wer) : t("raum.verlaufKopf", wer, fmt.monat(f >= 0 ? D.repos[f].start : D.E0))],
      stern: (s) => (f >= 0 && s.repo !== f ? [s.pos[0], s.pos[1], s.pos[2], 0.22, 1] : [s.pos[0], s.pos[1] * 0.4 + hs * s.nr, s.pos[2], 1]),
      zeig: (px, py, pr) => { let best = null, bd = 40 * 40; for (const r of liste) { const g = D._glatt[r.i], l = r.sterne; for (let i = 0; i < l.length && l[i].t <= T; i += 2) { const p = pr(g[i][0], hs * l[i].nr, g[i][1]); if (!p) continue; const d = (p[0] - px) ** 2 + (p[1] - py) ** 2; if (d < bd) { bd = d; best = { p: [g[i][0], hs * l[i].nr, g[i][1]], repo: r.i, html: t("raum.verlaufZeig", r.name, fmt.tag(l[i].t), l[i].nr) }; } } } return best; },
      tabelle: () => ({ titel: t("raum.verlaufTitel", fmt.tag(T)), kopf: t("raum.verlaufSpalten"), zeilen: D.repos.map((r) => { const n = D.zaehle(T, r.i); return [mitPrivat(r), fmt.zahl(n), "+" + fmt.zahl(n - D.zaehle(T - 7 * TAG, r.i)), "+" + fmt.zahl(n - D.zaehle(T - 30 * TAG, r.i)), erster(r)]; }).concat([[t("raum.alle"), fmt.zahl(D.zaehle(T)), "+" + fmt.zahl(D.zaehle(T) - D.zaehle(T - 7 * TAG)), "+" + fmt.zahl(D.zaehle(T) - D.zaehle(T - 30 * TAG)), D.sterne.length && D.sterne[0].t <= T ? fmt.tag(D.sterne[0].t) : t("raum.keiner")]]), fuss: t("raum.verlaufFuss") }) };
  }

  // ---------- Anteile (shares): each repository gathers into a small galaxy of its own. Area = count, old inside, fresh outside. ----------
  if (name === "anteile") {
    const liste = D.repos.filter((r) => r.start <= T).sort((a, c) => c.n - a.n), ges = D.zaehle(T), zahl = {}; for (const r of D.repos) zahl[r.i] = D.zaehle(T, r.i);
    // Without any star there is no share to name: the word says so, never a percentage of nothing.
    const lage = E.lage(T), pz = (n) => (ges ? t("raum.prozent", (n / ges) * 100) : t("raum.nochKeinStern"));
    // Few stars in all get larger galaxies: the scale serves the comparison within one picture, and the names keep their size.
    const gros = Math.min(4, Math.max(1, Math.sqrt(300 / Math.max(1, D.sterne.length)))), C = 1.5 * gros, rad = (n) => C * Math.sqrt(n), pol = hoch || flach ? 0.4 : 0.78, quetsch = Math.cos(pol);
    // Packing: the largest galaxy in the middle, the others settle against it. Under each one room remains for its name. Fixed for all moments.
    // In portrait the packing follows the measured field: each galaxy gets as much room below it as its mark really needs in the picture.
    // For that the scale must be known, which only follows from the packing. So it is approximated in a few steps.
    const inReihe = flach && !hoch, randA = inReihe ? { ...rand, l: F.l + 10, r: 10 + W - F.r } : rand;   // the row in the flat window uses the whole width beside the head
    const feldW = W - randA.l - randA.r, feldH = H - randA.t - randA.b, pk = "_pack" + (hoch || flach ? (hoch ? "h" : "f") + Math.round(feldW / 4) + "x" + Math.round(feldH / 4) : "q");
    const packe = (lw, lh, ax) => { const gap = 3, alle = [...D.repos].sort((a, c) => c.n - a.n), gesetzt = []; if (!alle.length) return { ort: {}, hw: 10, hz: 10 };
      const kast = (o) => [o.x - lw / 2, o.z + o.R + 1, o.x + lw / 2, o.z + o.R + 1 + lh / quetsch];
      const kk = (a, bx) => { const dx = a.x - Math.max(bx[0], Math.min(a.x, bx[2])), dz = a.z - Math.max(bx[1], Math.min(a.z, bx[3])); return dx * dx + dz * dz < (a.R + gap) ** 2; };
      const frei = (o) => { const ko = kast(o); for (const g of gesetzt) { const kg = kast(g); if (Math.hypot(o.x - g.x, o.z - g.z) < o.R + g.R + gap || kk(o, kg) || kk(g, ko) || (ko[0] < kg[2] && ko[2] > kg[0] && ko[1] < kg[3] && ko[3] > kg[1])) return false; } return true; };
      for (const r of alle) { const R = rad(r.n); let best = null, bk = 1e9; if (!gesetzt.length) best = { x: 0, z: 0, R, r };
        else for (const g of gesetzt) for (let w = 0; w < TAU; w += 0.07) for (const ab of [gap, gap + lh / quetsch + 2, gap + lw / 2]) { const o = { x: g.x + (g.R + R + ab) * Math.cos(w), z: g.z + (g.R + R + ab) * Math.sin(w), R, r }, k = (o.x / ax) ** 2 + (o.z * quetsch) ** 2; if (k < bk && frei(o)) { bk = k; best = o; } }
        if (!best) { let x = 0; for (const g of gesetzt) x = Math.max(x, g.x + g.R); best = { x: x + R + gap + lw, z: 0, R, r }; }   // no free place found: outside to the right, so that nothing breaks
        gesetzt.push(best); }
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const g of gesetzt) { const k = kast(g); x0 = Math.min(x0, g.x - g.R, k[0]); x1 = Math.max(x1, g.x + g.R, k[2]); z0 = Math.min(z0, g.z - g.R); z1 = Math.max(z1, k[3]); }
      const ort = {}; for (const g of gesetzt) ort[g.r.i] = [g.x - (x0 + x1) / 2, g.z - (z0 + z1) / 2]; return { ort, hw: (x1 - x0) / 2, hz: (z1 - z0) / 2 }; };
    // Flat window (phone in landscape): there is no height for a packing with marks under each galaxy, marks lay on other circles there.
    // Instead the galaxies stand in a row, large and small in turn. The lettering stands in two lines above and below, at a common height
    // beyond the largest circle, and hangs on a fine line. So no mark touches a circle.
    const einzeilig = feldH < 170;
    const reihe = () => { const g = [...D.repos].sort((a, c) => c.n - a.n); if (!g.length) return { ort: {}, oben: {}, hw: 10, hz: 10, zr: 6, ppu: 1 }; const halb = Math.ceil(g.length / 2), klein = g.slice(halb).reverse(), folge = []; g.slice(0, halb).forEach((r, j) => { folge.push(r); if (klein[j]) folge.push(klein[j]); });
      const lw = einzeilig ? 128 : 124, lh = einzeilig ? 19 : 38, n = folge.length, abstand = (feldW - lw) / Math.max(1, n - 1), Rmax = rad(g[0].n) + 1.2; let paar = 1; for (let j = 0; j + 1 < n; j++) paar = Math.max(paar, rad(folge[j].n) + rad(folge[j + 1].n) + 2.4);
      const ppu = Math.max(0.5, Math.min((feldH - 2 * (lh + 9)) / (2 * Rmax * quetsch), (abstand - 8) / paar)), ort = {}, oben = {}; folge.forEach((r, j) => { ort[r.i] = [((j - (n - 1) / 2) * abstand) / ppu, 0]; oben[r.i] = j % 2 === 1; });
      return { ort, oben, hw: feldW / (2 * ppu), hz: feldH / (2 * ppu * quetsch), zr: Rmax + 5 / ppu, ppu }; };
    if (!D[pk]) { if (inReihe) D[pk] = reihe(); else if (!hoch && !flach) D[pk] = packe(30, 12, 1.75); else { let ppu = 2.4, P = null; for (let i = 0; i < 5; i++) { P = packe(122 / ppu, 46 / ppu, feldW / feldH); const neu = Math.min(feldW / (2 * P.hw), feldH / (2 * P.hz * quetsch)) / 1.04; if (Math.abs(neu - ppu) < 0.02) break; ppu = (ppu + neu) / 2; } D[pk] = P; } }
    const { ort, hw, hz } = D[pk];
    const posA = passe(W, H, hoch ? 34 : 28, hw, hz * quetsch, hoch || flach ? randA : { ...rand, l: 250, r: 40, t: ob + 20, b: un + 56 }, inReihe ? 1 : 1.03), jeA = H / (2 * posA.dist * Math.tan(((hoch ? 34 : 28) * Math.PI) / 360));   // pixels per unit
    const drueber = (r) => { const h = -Math.round((2 * rad(r.n) + 4) * jeA * quetsch + 40), seite = Math.round((rad(r.n) + 1.2) * jeA) + 8, mitte = -Math.round((rad(r.n) + 2.2) * jeA * quetsch + 20); return [[8, 0], [18, 0], [30, 0], [0, h], [20, h], [36, h], [seite, mitte, "links"]]; };
    for (const r of liste) { const o = ort[r.i], n = zahl[r.i], R = rad(n) + 1.2, c = FARBEN[r.i], hell = f < 0 || f === r.i ? 1 : 0.4;
      bogen(R, 0, TAU, c, 0.26 * hell, { m: [o[0], 0, o[1]], schritt: 0.08 }); schein([o[0], 0, o[1]], rad(n) * 0.62 + 1.5, [1, 0.78, 0.52], 0.13 * hell); schein([o[0], 0, o[1]], rad(n) * 0.2 + 0.8, [1, 0.9, 0.74], 0.5 * hell);
      const plus = lage && r.i === E.repo ? (hoch || flach || H < 800 ? ` · <b>+${fmt.zahl(lage.neu)}</b>` : `<br>${t("raum.plusSeit", lage.neu, fmt.uhr(E.start))}`) : "";
      if (inReihe) { const P = D[pk], ob = P.oben[r.i], v = ob ? -1 : 1, luft = 5 / P.ppu; if (P.zr - R > luft + 2) linie([o[0], 0, o[1] + v * (R + 1)], [o[0], 0, o[1] + v * (P.zr - luft)], c, 0.34 * hell);
        marke("n" + r.i, [o[0], 0, o[1] + v * P.zr], einzeilig ? `${farbe(c)}<b>${r.name}</b> ${fmt.zahl(n)}` : `${farbe(c)}<b>${r.name}</b><br><b>${fmt.zahl(n)}</b> · ${pz(n)}${plus}`, ob ? "mitte ueber" : "mitte", { aus: [[0, 4 * v], [0, 8 * v]], pflicht: true, klemm: true }); continue; }
      marke("n" + r.i, [o[0], 0, o[1] + rad(r.n) + 2.2], `${farbe(c)}<b>${r.name}</b><br><b>${fmt.zahl(n)}</b> · ${pz(n)}${plus}`, "mitte", { dy: hoch || flach ? 5 : 0, aus: [[0, 10], [0, -8], [0, 18], ...(hoch || flach ? [] : drueber(r))], pflicht: true }); /* if there is no room below, it stands above */ }
    lies((hoch || flach ? t("raum.anteileLiesKurz") : t("raum.anteileLies")) + (ges ? "" : " " + t("haupt.keinStern")));
    const ortStern = (s) => { const o = ort[s.repo], rr = C * Math.sqrt(s.nr - 0.5), w = D.repos[s.repo].basis + (s.nr % 2) * Math.PI + 2.6 * Math.log(1 + rr / (5 * gros)) + (fr(s.saat * 7.3) + fr(s.saat * 3.1) - 1) * (0.55 + 1.2 * Math.exp(-rr / (5 * gros))); return [o[0] + rr * Math.cos(w), (fr(s.saat * 29) - 0.5) * 2.4 * (0.4 + 1.6 * Math.exp(-rr / 7)), o[1] + rr * Math.sin(w), f < 0 || f === s.repo ? 1 : 0.3]; };
    return { name, neig: inReihe ? 0.1 : 1, lies: liesText, key: `anteile|${f}|${gr}`, zeichnung, marken, farbart: 1, fluss: false, namen: null, korn: () => null,
      pose: { az: Math.PI / 2, pol, x: 0, y: 0, z: 0, ...passe(W, H, hoch ? 34 : 28, hw, hz * quetsch, hoch || flach ? randA : { ...rand, l: 250, r: 40, t: ob + 20, b: un + 56 }, inReihe ? 1 : 1.03) }, buehne: { kern: 0, nebel: 1.5, nebelMass: 0.5, dunkel: 0, ton: 0.1, fern: 0.8, frei: true },
      kopf: [fmt.zahl(ges), t("raum.anteileKopf", liste.length)],
      stern: ortStern,
      zeig: (px, py, pr) => { for (const r of liste) { const o = ort[r.i], R = rad(zahl[r.i]) + 2, m = pr(o[0], 0, o[1]), a = pr(o[0] + R, 0, o[1]), b = pr(o[0], 0, o[1] + R); if (!m || !a || !b) continue; const rx = Math.abs(a[0] - m[0]), ry = Math.abs(b[1] - m[1]) || 1; if (((px - m[0]) / rx) ** 2 + ((py - m[1]) / ry) ** 2 <= 1) { const n = zahl[r.i], d = n - D.zaehle(T - 30 * TAG, r.i); return { p: [o[0], 0, o[1] - R], repo: r.i, html: t("raum.anteileZeig", r.name, n, ges, pz(n), d) }; } } return null; },
      tabelle: () => ({ titel: t("raum.anteileTitel", fmt.tag(T)), kopf: t("raum.anteileSpalten"), zeilen: liste.map((r) => [mitPrivat(r), fmt.zahl(zahl[r.i]), pz(zahl[r.i]), "+" + fmt.zahl(zahl[r.i] - D.zaehle(T - 30 * TAG, r.i))]).concat([[t("raum.zusammen"), fmt.zahl(ges), ges ? t("raum.prozent", 100) : t("raum.nochKeinStern"), "+" + fmt.zahl(ges - D.zaehle(T - 30 * TAG))]]), fuss: t("raum.anteileFuss") }) };
  }

  // ---------- Herkunft (origin): the galaxy stays as it is. From the distant sky streams of light run into the arms, one for each source. ----------
  // The counts c and cr are grains. One grain stands for kJ visitors, so every figure shown as visitors is a count times kJ, and worded as rounded when kJ > 1.
  // The source of a grain follows the shares of GitHub's 14-day list of referrers of its repository; which visitor came from where is not known.
  const b = D.bekanntBis(T), lo = Math.max(0, b - 13), kJ = D.kornJe || 1, rund = kJ > 1, c = [0, 0, 0, 0, 0], cr = D.repos.map(() => [0, 0, 0, 0, 0]);
  if (b >= 0) for (const r of D.repos) if (f < 0 || r.i === f) for (let d = lo; d <= b; d++) for (let q = 0; q < 5; q++) { c[q] += D.qz[r.i][d][q]; cr[r.i][q] += D.qz[r.i][d][q]; }
  // Classes without a name or without a grain are left out: no mark, no table row.
  const da = [0, 1, 2, 3, 4].filter((q) => c[q] > 0 && D.QUELLEN[q] != null), total = da.reduce((a, q) => a + c[q], 0), pol = hoch ? 1.0 : 1.06, az = azHimmel;
  // The days of the window: known ones (with their real sum of visitors) and ones never fetched since recording began. Unknown is not zero.
  let bekannt = 0, unbekannt = 0, bsum = 0; if (b >= 0) for (let d = lo; d <= b; d++) { const n = tagSumme(d); if (n == null) { if (d >= D.besVon) unbekannt++; } else { bekannt++; bsum += n; } }
  // Centre of the dust of each arm: the stream aims there (only for hovering, each grain flies to its own place)
  if (!D._kz) { D._kz = D.repos.map(() => [0, 0, 0, 0]); for (const k of D.koerner) { const z = D._kz[k.repo]; z[0] += k.pos[0]; z[1] += k.pos[1]; z[2] += k.pos[2]; z[3]++; } for (const z of D._kz) if (z[3]) { z[0] /= z[3]; z[1] /= z[3]; z[2] /= z[3]; } }
  // Sources stand as distant lights in an arc above and behind the galaxy (right, up, back as the camera sees it)
  const re = [Math.sin(az), 0, -Math.cos(az)], hi = [-Math.cos(az), 0, -Math.sin(az)];
  // Each class of source has its fixed place by its index, however many are present: the first at one edge, "others and unknown" at the other.
  const PLATZ = hoch ? [[2, 146, 50], [-48, 112, 30], [44, 118, 30], [86, 54, 0], [-84, 48, 0]] : [[-196, 30, 0], [-104, 92, 50], [14, 112, 70], [122, 96, 50], [172, 38, 0]];
  const A = {}, M = {}; for (const q of da) { const [a, h, tf] = PLATZ[q]; A[q] = [re[0] * a + hi[0] * tf, h, re[2] * a + hi[2] * tf]; M[q] = [A[q][0] * 0.42, h * 0.5 + 6, A[q][2] * 0.42]; }
  const bez = (a, m, e, s) => { const u = 1 - s; return [u * u * a[0] + 2 * u * s * m[0] + s * s * e[0], u * u * a[1] + 2 * u * s * m[1] + s * s * e[1], u * u * a[2] + 2 * u * s * m[2] + s * s * e[2]]; };
  const t0 = D.REC0 + lo * TAG, t1 = D.REC0 + (b + 1) * TAG, sterne = b >= 0 ? D.zaehle(Math.min(t1 - 1, T), f) - D.zaehle(t0 - 1, f) : 0, tage = b - lo + 1;
  // The first day after the known ones is still on its way, if it exists and has begun at T.
  const unterwegs = b >= 0 && b + 1 < D.RECN && t1 <= T ? fmt.kurz(t1) : null, zeitraum = b >= 0 ? t("raum.zeitraum", tage, fmt.kurz(t1 - TAG)) : "", bw = t("raum.bindewort");
  for (const q of da) { const a = A[q], seite = PLATZ[q][0] < -150 ? -1 : PLATZ[q][0] > 150 ? 1 : 0, kante = hoch && Math.abs(PLATZ[q][0]) > 60 ? Math.sign(PLATZ[q][0]) : 0;
    // The source as a distant light. Unknown has no body, only a dashed ring.
    if (q === 4) { for (let j = 0; j < 24; j += 2) { const P = (w) => [a[0] + re[0] * 4.5 * Math.cos(w), a[1] + 4.5 * Math.sin(w), a[2] + re[2] * 4.5 * Math.cos(w)]; linie(P((j / 24) * TAU), P(((j + 1) / 24) * TAU), WEISS, 0.8); } }
    else { schein(a, 9, QFARBEN[q], 0.5, { auf: re }); schein(a, 2.6, [1, 0.96, 0.9], 1.6, { auf: re }); }
    const wert = t("raum.quelleWert", c[q] * kJ, rund, hoch, t("raum.prozent", (c[q] / total) * 100)), nam = `${farbe(QFARBEN[q])}<b>${D.QUELLEN[q]}</b>`;
    // portrait: the two outer sources write at the edge of the picture, the inner ones in one line above their light. The long name of the last class breaks at its conjunction.
    if (kante) marke("q" + q, null, `${q === 4 ? nam.replace(bw, "<br>" + bw.trimStart()) : nam}<br>${wert}`, (kante < 0 ? "" : "rechts ") + "ueber auflicht", { fest: (w, h, kr, pr) => { const o = pr(a); return o && [kante < 0 ? 10 : w - 10, o[1] - 12]; }, aus: [[0, -14], [0, -30], [0, -48], [0, -66], [0, 60], [0, 80], [0, 96], [0, 114]], pflicht: true });
    else if (hoch || flach) marke("q" + q, [a[0], a[1] + 7, a[2]], `${nam}<br>${wert}`, "mitte ueber auflicht", { aus: [[0, -10], [24, 0, "links"], [-24, 0, "rechts"], [0, -24], ...rundum([40, 60], 0.7)], pflicht: hoch });   // two lines above the light of the source: no stream runs there
    else marke("q" + q, [a[0], a[1] + (seite ? -7 : 8), a[2]], `${nam}<br>${wert}`, seite ? "mitte auflicht" : "mitte ueber auflicht", { aus: [[0, -14], [0, 14], [-50, 0], [50, 0], [-90, 0], [0, 84], [70, 84], [-70, 84]] }); }
  // Where they went: the popular pages (sources kind=path), GitHub's own list over 14 days up to seiten.bis. GitHub names views for each page, but not which source led to which page.
  // So this is a line of lettering under the galaxy and no stream. If it finds no place, it stays away and stands in the table.
  // seiten is null when no list describes this moment: then the line says unknown, it does not show an empty list.
  const seiten = total ? (D.zahlen || (D.zahlen = baueZahlen(D))).seiten(T, f) : null;
  if (total && (!seiten || seiten.length)) { const sl = (n) => seiten.slice(0, n).map((x) => `${x.name} ${fmt.zahl(x.count)}`).join(" · ");
    marke("seiten", null, !seiten ? t("raum.seitenUnbekannt") : hoch || flach ? t("raum.seitenKurz", seiten.slice(0, 2).map((x) => `${x.name} ${fmt.zahl(x.count)}`).join(", ")) : t("raum.seitenLang", fmt.kurz(seiten.bis), sl(5)), "mitte ueber leise", { fest: (w, h, kr, pr) => { const o = pr([0, 0, 0]); return o && [hoch ? w / 2 : flach ? Math.max(o[0], F.l + 200) : o[0], F.b - (hoch ? 8 : flach ? 4 : 20)]; }, aus: [[0, -8], [0, -18]] }); }
  // Without a stream the text names the reason: nothing recorded yet, before recording began, days never fetched, counted and zero, or fewer visitors than one grain holds.
  const gezaehlt = !total && bekannt > 0, grund = total ? "" : D.besBis < 0 ? t("raum.liesNie") : b < D.besVon ? t("raum.liesVor", fmt.tag(D.REC0 + D.besVon * TAG)) : !bekannt ? t("raum.liesLuecke") : bsum === 0 ? t("raum.liesNull") : t("raum.liesZuWenig", kJ);
  if (total) lies(hoch || flach ? t("raum.herkunftLiesKurz", sterne) : t("raum.herkunftLies", { je: kJ, sterne, unbekannt, unterwegs }));
  else { marke("nix", [0, 40, 0], !gezaehlt ? t("raum.nixUnbekannt") : bsum === 0 ? t("raum.nixNull") : t("raum.nixZuWenig"), "mitte auflicht"); lies(grund); }
  const ty = hoch ? 36 : 30, hw = hoch ? 104 : 196, hh = hoch ? 100 : 78;
  return { name, lies: liesText, key: `herkunft|${f}|${b}|${gr}`, zeichnung, marken, farbart: 2, fluss: true, namen: null,
    pose: { az, pol, x: 0, y: ty, z: 0, ...passe(W, H, hoch ? 44 : 34, hw, hh, hoch ? { ...rand, t: ob + 54, b: un + 18 } : flach ? { ...rand, t: ob + 50, b: un + 12 } : { ...rand, l: 250, r: 40, t: ob + 66, b: un + 18 }, 1.0) }, buehne: { kern: 0.9, kernMass: 1, nebel: 0.9, nebelMass: 1, dunkel: 1, ton: 0.16, fern: 1, korn: 0.3, frei: true },
    kopf: total ? [fmt.zahl(total * kJ), t("raum.herkunftKopf", zeitraum, hoch, rund)] : gezaehlt ? [fmt.zahl(bsum), t("raum.herkunftKopfOhne", zeitraum)] : ["?", t("raum.herkunftKopfUnbekannt")],
    // Path of a grain: from the source over a common point of the arc to its place in the arm. At that point the stream is as thick as the source has visitors (cross-section = count).
    korn: (k) => { if ((f >= 0 && k.repo !== f) || k.tag < lo || k.tag > b || !A[k.quelle]) return null; const q = k.quelle, a = A[q], m = M[q], rho = 0.3 * Math.sqrt(c[q]) + 0.6, w = fr(k.saat * 71.7) * TAU, rr = Math.sqrt(fr(k.saat * 23.3)), jx = rr * Math.cos(w), jy = rr * Math.sin(w), jz = (fr(k.saat * 41.9) - 0.5) * 1.6;
      return [a[0] + jx * 0.7, a[1] + jy * 0.7, a[2] + jz * 0.7, k.pos[0], k.pos[1], k.pos[2], m[0] + (re[0] * jx + hi[0] * jz) * rho, m[1] + jy * rho, m[2] + (re[2] * jx + hi[2] * jz) * rho]; },
    stern: (s) => [s.pos[0], s.pos[1], s.pos[2], (f >= 0 && s.repo !== f) ? 0.25 : b >= 0 && s.t >= t0 && s.t < t1 ? 1.5 : 0.6, 1],
    zeig: (px, py, pr) => { if (!total) return null; let best = null, bd = 26 * 26; for (const q of da) for (const r of D.repos) { if (!cr[r.i][q]) continue; const e = D._kz[r.i]; for (let j = 1; j < 12; j++) { const P = bez(A[q], M[q], e, j / 12), p = pr(...P); if (!p) continue; const d = (p[0] - px) ** 2 + (p[1] - py) ** 2; if (d < bd) { bd = d; best = { p: P, quelle: q, html: j < 5 ? t("raum.zeigQuelle", D.QUELLEN[q], c[q] * kJ, total * kJ, rund) : t("raum.zeigRepo", D.QUELLEN[q], r.name, cr[r.i][q] * kJ, c[q] * kJ, rund) }; } } } return best; },
    // The figures of the pages are GitHub's own counts, not grains: they are shown as they are.
    tabelle: () => ({ titel: b >= 0 ? t("raum.herkunftTitel", wer, fmt.kurz(t0), fmt.kurz(t1 - TAG)) : t("raum.herkunftTitelOhne", wer), kopf: t("raum.herkunftSpalten"),
      zeilen: !total ? [[t("raum.zusammen"), gezaehlt ? fmt.zahl(bsum) : t("raum.unbekannt"), ""]] : da.map((q) => [D.QUELLEN[q], t("raum.besucherZahl", c[q] * kJ, rund), t("raum.prozent", (c[q] / total) * 100)]).concat([[t("raum.zusammen"), t("raum.besucherZahl", total * kJ, rund), t("raum.prozent", 100)]], seiten ? seiten.map((x) => [t("raum.seiteZeile", x.name), t("raum.aufrufe", x.count), t("raum.besucherN", x.uniques)]) : [[t("raum.seitenZeile"), t("raum.unbekannt"), t("raum.unbekannt")]]),
      fuss: !total ? grund : t("raum.herkunftFuss", { je: kJ, uebrige: D.QUELLEN[4], unbekannt, seitenBis: seiten ? fmt.kurz(seiten.bis) : null }) }) };
}
