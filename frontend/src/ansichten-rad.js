// Views on the time wheel: hours and visitors. "The wheel writes the sky."
// The same stars and grains fly to new places. The views grow as arcs around the centre of the time wheel
// and turn with it: the white reading line of the wheel is also the reading ray of the picture. To its right lies what has not happened yet.
// Each view delivers target places, a light picture (nebula, traces, lines, cores for bild.js), marks, head line, explanatory text, hover and a table.
// The stage comes from the measured rectangles (buehne.js): no arc, no star and no mark lies under the bar, the line of sources or the clock.
import { fmt, TAG, STD, T_MAX, FARBEN, QFARBEN, css } from "./daten.js";
import { t, esc } from "./i18n.js";
import { leer, morphJetzt } from "./bild.js";

const wirr = (v) => fr(Math.sin(v * 12.9898) * 43758.5453);   // scatter without a stripe pattern
const fr = (v) => v - Math.floor(v), klemm = (v, a, b) => Math.min(b, Math.max(a, v));
const MINUTE = 6e4, WEISS = [0.86, 0.9, 1], LICHT = [0.7, 0.83, 1], WARM = [1, 0.66, 0.34], GOLD = 0.6180339887, GRAD = Math.PI / 180;
const schoen = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))); return (v / p >= 5 ? 5 : v / p >= 2 ? 2 : 1) * p; };
const strich = (c) => `<i class="fb" style="--c:${css(c)}"></i>`;

// The stage: where the time wheel lies on the screen and how pixels become places in space.
// The picture plane stands exactly across the line of sight; one unit in space is the same number of pixels everywhere.
// All measures are measured: centre and radius of the wheel, above it the free field between head and bar (portrait) or bar and clock (landscape).
function buehne(M, flach) {
  const { W, H } = M, eng = W < 700, fl = !eng && flach, F = M.frei;
  const Rr = M.rad.Rr, band = M.rad.band, rand = M.rad.y, cx = M.rad.cx, cy = M.rad.cy;
  const fov = eng ? 46 : 38, dist = eng ? 440 : 290, pol = 1.55, u = (2 * dist * Math.tan((fov * Math.PI) / 360)) / H, sp = Math.sin(pol), cp = Math.cos(pol);
  const welt = (px, py, tief = 0) => { const k = ((dist - tief) / dist) * u, x = (px - W / 2) * k, y = (H / 2 - py) * k; return [x, y * sp + tief * cp, -y * cp + tief * sp]; };
  const P = (r, a, tief) => welt(cx + r * Math.sin(a), cy - r * Math.cos(a), tief);   // angle 0 points up from the wheel, right is later
  // At the top the figure ends under the head (portrait) or under the bar (landscape). At the bottom the base line stands so high that it,
  // with its labels, stays above the limit even where the arc hangs lowest: at the edge of the picture.
  const yOben = F.t + (eng ? 10 : fl ? 2 : 44), luft = eng ? 34 : fl ? 20 : 46;
  let r0 = 0; for (const o of M.unten) r0 = Math.max(r0, Math.hypot(cy - (o.t - luft), Math.min(W / 2, Math.max(Math.abs(o.l - cx), Math.abs(o.r - cx)))));
  const r1 = Math.max(r0 + 60, cy - yOben);
  return { W, H, M, eng, fl, cx, cy, Rr, band, rand, u, dist, welt, P, r0, r1, grenze: F.b, achse: [0, cp, sp], mitte: welt(cx, cy),
    pose: { az: Math.PI / 2, pol, dist, x: 0, y: 0, z: 0, sx: 0, sy: 0, fov } };
}

// The pen collects what bild.js draws. All places are already places in space.
function stift(G) {
  const d = leer(); let saat = 7; const zz = () => { saat = (saat * 1664525 + 1013904223) >>> 0; return saat / 4294967296; };
  const nebel = (p, gr, c, stark = 1, zeit = -1e9, weich = 1) => { d.nebel.p.push(...p); d.nebel.inf.push(gr * G.u, stark, zz(), 0); d.nebel.zt.push(zeit, weich); d.nebel.c.push(...c); };
  const linie = (a, b, c = WEISS, al = 1, za = -1e9, zb = za, al2 = al) => { d.li.p.push(...a, ...b); d.li.c.push(c[0] * al, c[1] * al, c[2] * al, c[0] * al2, c[1] * al2, c[2] * al2); d.li.zt.push(za, zb); };
  // Polyline through fn(s). luecke: dashed, every second section is missing.
  const kurve = (fn, s0, s1, n, c = WEISS, al = 1, zeit = null, luecke = false) => { let v = fn(s0); for (let i = 1; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n, p = fn(s); if (!luecke || i % 2) linie(v, p, c, al, zeit ? zeit(s0 + ((s1 - s0) * (i - 1)) / n) : -1e9, zeit ? zeit(s) : -1e9); v = p; } };
  const bogen = (r, a0, a1, c, al, zeit = null, luecke = 0) => kurve((a) => G.P(r, a), a0, a1, Math.max(1, Math.ceil(Math.abs(a1 - a0) / (luecke ? luecke / r : 0.012))), c, al, zeit, !!luecke);
  // Quad a, b, c, d with colour, uv and kind for each corner
  const viereck = (p, c, al, uv, art) => { for (const i of [0, 1, 2, 0, 2, 3]) { d.fl.p.push(...p[i]); d.fl.c.push(c[0] * al, c[1] * al, c[2] * al); d.fl.uv.push(...uv[i]); d.fl.art.push(...art[i]); } };
  // Ray from the wheel outwards, soft across its direction. wert: how strongly it fades outwards
  const strahl = (a, ra, rb, breit, c, al, wert = 0, zeit = -1e9) => { const A = [0, zeit, -1e9, wert]; viereck([G.P(ra, a - breit / ra), G.P(ra, a + breit / ra), G.P(rb, a + breit / rb), G.P(rb, a - breit / rb)], c, al, [[-1, 0], [1, 0], [1, 1], [-1, 1]], [[1, ...A.slice(1)], [1, ...A.slice(1)], [1, ...A.slice(1)], [1, ...A.slice(1)]]); };
  // Star trace: an arc around the centre of the wheel, from the star (a0) to the end (a1). The colour is the age of the star.
  const spur = (r, a0, a1, breit, al, zeit, geb, wert = 0.7) => { const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 0.014)); for (let i = 0; i < n; i++) { const s0 = i / n, s1 = (i + 1) / n, b0 = a0 + (a1 - a0) * s0, b1 = a0 + (a1 - a0) * s1, z0 = zeit(b0), z1 = zeit(b1);
    viereck([G.P(r - breit, b0), G.P(r + breit, b0), G.P(r + breit, b1), G.P(r - breit, b1)], [1, 1, 1], al, [[-1, s0], [1, s0], [1, s1], [-1, s1]], [[1, z0, geb, wert], [1, z0, geb, wert], [1, z1, geb, wert], [1, z1, geb, wert]]); } };
  const kern = (p, gr, c, hell, scharf = 0, art = 0) => { d.kern.p.push(...p); d.kern.inf.push(gr * G.u, hell, scharf, art); d.kern.c.push(...c); };
  return { d, zz, nebel, linie, kurve, bogen, viereck, strahl, spur, kern };
}
// Band of traces of a repository: under the counting curve lie the traces of all stars that already exist. Old light at the bottom, the youngest at the edge.
function spurenband(Z, G, l, fuss, dl, ar, tag, tEnde, stark, feinheit = 0.012, stich = [1, 1, 1]) {
  for (let j = 1; j <= l.length; j++) { const ta = l[j - 1].t, tb = j < l.length ? l[j].t : tEnde; if (tb <= ta) continue;
    const teile = Math.max(1, Math.ceil((ar(tb) - ar(ta)) / feinheit)), hoch = j * dl, st = hoch < 3 ? [0, 1] : hoch < 18 ? [0, 0.6, 1] : [0, 0.35, 0.65, 0.86, 1];
    const geb = (q) => tag(l[klemm(Math.round(q * j) - 1, 0, l.length - 1)].t);
    for (let i = 0; i < teile; i++) { const t0 = ta + ((tb - ta) * i) / teile, t1 = ta + ((tb - ta) * (i + 1)) / teile, a0 = ar(t0), a1 = ar(t1), z0 = tag(t0), z1 = tag(t1);
      for (let q = 0; q + 1 < st.length; q++) { const u0 = st[q], u1 = st[q + 1], g0 = geb(u0), g1 = geb(u1);
        Z.viereck([G.P(fuss + u0 * hoch, a0), G.P(fuss + u0 * hoch, a1), G.P(fuss + u1 * hoch, a1), G.P(fuss + u1 * hoch, a0)], stich, stark,
          [[a0 * fuss, u0 * hoch], [a1 * fuss, u0 * hoch], [a1 * fuss, u1 * hoch], [a0 * fuss, u1 * hoch]], [[0, z0, g0, u0], [0, z1, g0, u0], [0, z1, g1, u1], [0, z0, g1, u1]]); } } }
}

// Time views remember for which moment their places were computed. When the wheel turns, bild.js turns the scene around the centre of the wheel; the places stay.
// The reference is taken anew on entering a view and when the turn grows large. Neither can be seen in the picture.
// What remains of the sky while the wheel writes: nebula and core step back, the distant points remain as space.
const BEZUG = { name: "", T: 0, k: 0 };
// kVon(T) names the scale (angle per millisecond) for a reference moment. It holds as long as the reference holds: so the picture turns rigidly with the wheel.
const bezug = (name, T, kVon) => { if (BEZUG.name !== name || morphJetzt() < 0.4 || Math.abs((BEZUG.T - T) * BEZUG.k) > 0.45) { BEZUG.name = name; BEZUG.T = T; BEZUG.k = kVon(T); } return BEZUG; };

export function baueRad(name, { D, S, T, mobil, flach, M }) {
  const E = D.ereignis, f = S.repo >= 0 && D.repos[S.repo] ? S.repo : -1, G = buehne(M, flach), { W, H, eng, cx, cy, Rr, r0, r1 } = G, marken = [], gr = `${W}x${H}`;
  // nameVon: a repository as the head line and the table rows name it, a private one marked as such
  const nameVon = (i) => D.repos[i].name + (D.repos[i].privat ? ` · ${t("haupt.privat")}` : ""), wer = f >= 0 ? nameVon(f) : t("rad.alle"), tag = (ms) => D.tagRel(ms);
  let liesText = ""; const lies = (html) => { liesText = html; };   // the explanatory text stands in the head under the figure and is measured there with it
  // Marks: axis values hang just below their tick. o.aus names alternative places in pixels; without one a displaced mark stays away.
  const fl = G.fl, marke = (key, p, html, cls = "", o = {}) => { if (fl && (key === "ziel" || key === "stand" || key === "yb" || key === "spaeter" || key === "knl" || /^fehlt\d*$/.test(key) || key === "davor" || key === "danach" || /^(y|s|sp|w)\d/.test(key))) return;   // flat windows: label only what is needed
    marken.push({ key, p, html, cls, dy: cls.includes("achse") && !cls.includes("mittig") && !cls.includes("ueber") ? 6 : cls.includes("ueber") ? -4 : 0, ...o }); };
  if (!D.qz) { D.qz = D.repos.map(() => Array.from({ length: D.RECN }, () => [0, 0, 0, 0, 0])); for (const k of D.koerner) D.qz[k.repo][k.tag][k.quelle]++; }
  const tagSumme = (d) => { let n = null; for (const r of D.repos) if ((f < 0 || r.i === f) && D.bes[r.i][d] != null) n = (n || 0) + D.bes[r.i][d]; return n; };
  const sterneAm = (d) => { const t0 = D.REC0 + d * TAG; return D.zaehle(Math.min(T, t0 + TAG - 1), f) - D.zaehle(t0 - 1, f); };
  const zeiger = (px, py) => ({ r: Math.hypot(px - cx, py - cy), a: Math.atan2(px - cx, cy - py) });   // pixel as radius and angle around the centre of the wheel
  const bild = (key, bau, fest, mehr = {}) => () => ({ lp: [], lc: [], fp: [], fc: [], bild: { key, statisch: bau, fest: fest.d, mitte: G.mitte, achse: G.achse, ...mehr } });
  // Reading ray: the white line of the wheel runs on through the picture
  const ablese = (F, ra, rb) => { F.strahl(0, ra, rb, eng ? 3 : 4, LICHT, 0.2); F.linie(G.P(ra, 0), G.P(rb, 0), WEISS, 0.5, -1e9, -1e9, 0.2);
    // At the foot of the ray the present glows: the same core as in the galaxy, here as decoration on the reading line
    F.kern(G.P(ra, 0), eng ? 44 : 64, [1, 1, 1], 0.55); for (let j = 0; j < 4; j++) F.nebel(G.P(ra + (F.zz() - 0.3) * 26, (F.zz() - 0.5) * 60 / ra), (eng ? 22 : 34) + F.zz() * 26, WARM, 0.9 + F.zz() * 0.8); };
  // Thread from the sky to the wheel (pixels): it fades out above the controls and starts again at the wheel as a short line.
  // So no line lies over the bar, the line of sources or the clock, and one still sees on which tick of the wheel something hangs.
  const faden = (F, ax, ay, bx, by) => { const yG = G.grenze - 6, l = Math.hypot(bx - ax, by - ay); if (l < 14 || ay > yG) return; const tA = 9 / l, tE = by > yG ? (yG - ay) / (by - ay) : 1; if (tE <= tA) return;
    const pk = (q) => G.welt(ax + (bx - ax) * q, ay + (by - ay) * q); F.linie(pk(tA), pk(tE), LICHT, 0.24, -1e9, -1e9, 0.02); if (tE < 1) F.linie(pk(Math.max(tE, 1 - 12 / l)), pk(1), LICHT, 0.06, -1e9, -1e9, 0.4); };
  // The galaxy remains as a distant body in space: every star that does not stand on an arc stays there in its place, small and dimmed.
  // It lies far behind the picture plane and carries no value. It shows where the day comes from and gives the picture depth.
  const ferne = (fix3, gross = 1) => { const R = (eng ? Math.min(78, W * 0.2) : fl ? 64 : klemm(W * 0.125, 120, 190)) * gross, gx = eng ? W - R - 14 + (gross - 1) * 40 : W - R - Math.max(70, W * 0.08) + (gross - 1) * 60, gy = M.frei.t + (eng ? R * 0.46 + 22 : fl ? R * 0.5 + 6 : R * 0.42 + 64), dw = -0.5, kipp = 0.42, m = R / 104, tief = -520, ms = (m * G.u * (G.dist - tief)) / G.dist;
    const ort = (p) => { const X = p[0] * Math.cos(dw) - p[2] * Math.sin(dw), Z = p[0] * Math.sin(dw) + p[2] * Math.cos(dw); return fix3(gx + X * m, gy - Z * m * kipp - p[1] * m, tief - Z * ms * 0.9); };
    return { R, gx, gy, kipp, ms, ort, sperr: [gx - R * 0.58, gy - R * kipp * 0.9, gx + R * 0.66, gy + R * kipp * 0.9], stern: (s, hell) => [...ort(s.pos), hell, ms, 1], unter: () => [gx, gy + R * kipp + (eng ? 10 : 16)],
      // Decoration: the core of the distant galaxy and a few large, very faint veils around it. Space, no value.
      zier: (Z, c) => { Z.kern(ort([0, 0, 0]), R * 0.5, [1, 1, 1], 0.5); const N2 = eng ? 5 : 9; for (let j = 0; j < N2; j++) { const w = Z.zz() * 6.283, rr = (0.5 + Z.zz() * 1.5) * R; Z.nebel(fix3(gx + Math.cos(w) * rr * 1.5, gy + Math.sin(w) * rr * 0.7 + R * 0.2, tief * 0.6), R * (0.7 + Z.zz() * 0.9), [c[0] * 0.5 + 0.2, c[1] * 0.5 + 0.24, c[2] * 0.5 + 0.42], 0.22 + Z.zz() * 0.3); } } }; };


  // ---------- Hours: the day as an arc above the fine drive. Each star stands above its time of day, each new one a step further out. ----------
  if (name === "stunden") {
    const lage = E.lage(T), tag0 = Math.floor(T / TAG) * TAG, repo = f >= 0 ? f : tag0 === E.tag && lage ? E.repo : -1, liste = repo >= 0 ? D.repos[repo].sterne : D.sterne, nr = (s) => (repo >= 0 ? s.nr : s.gnr);
    // Only stars whose moment GitHub named (s.genau) get a place above an hour. A star of which only the day is known, or which was first seen
    // at some moment, stays in the distant galaxy; it is counted (ohneZeit, up to the moment T) and named in head, text and table.
    const basis = D.zaehle(tag0 - 1, repo), amTag = liste.slice(basis, D.zaehle(tag0 + TAG - 1, repo)), heute = amTag.filter((s) => s.genau), gestern = liste.slice(D.zaehle(tag0 - TAG - 1, repo), basis).filter((s) => s.genau);
    const n = heute.length, da = heute.filter((s) => s.t <= T).length, ohneZeit = amTag.filter((s) => !s.genau && s.t <= T).length, neu = da + ohneZeit, werHier = repo >= 0 ? nameVon(repo) : t("rad.alle");
    const hn = E.kand[0], ereignis = tag0 === E.tag && repo === E.repo && lage, licht = !!(ereignis && hn && lage.stufe !== "offen");
    // A publication of another day carries its date next to its time of day.
    const wannK = (kd) => (kd.veroeffentlicht >= tag0 && kd.veroeffentlicht < tag0 + TAG ? fmt.uhr(kd.veroeffentlicht) : `${fmt.kurz(kd.veroeffentlicht)} ${fmt.uhr(kd.veroeffentlicht)}`);
    const rf = Rr - G.band - 6, rb = r0 + (eng ? 26 : fl ? 10 : 24), st = Math.min(eng ? 30 : 44, (r1 - rb - (eng ? 50 : fl ? 30 : 88)) / (Math.max(n, gestern.length, 7) + 1)), rTop = rb + (Math.max(n, 3) + 1) * st;
    // Scale: from the earliest thing the day shows so far (first star, first mention) to the reading line, everything fits into the left half of the picture.
    // Nothing is cut off at the edge. What has not happened yet does not enter the scale.
    // On a quiet day the picture reaches back to the last new star before it (40 hours at most): so the day does not stay empty.
    const kVon = (Tb) => { const erst = heute.find((s) => s.t <= Tb), vorher = erst ? null : gestern[gestern.length - 1], frueh = Math.min(Tb - 5 * STD, erst ? erst.t : Infinity, vorher && Tb - vorher.t < 38 * STD ? vorher.t - 1.2 * STD : Infinity, licht ? Math.min(...E.kand.map((kd) => kd.t)) : Infinity), spanne = klemm(Tb - frueh + (eng ? 0.5 : 0.9) * STD, 6 * STD, 40 * STD);
      return Math.asin(Math.min(0.9, (W / 2 - (eng ? 22 : fl ? M.kopf.r + 16 : 96)) / (rTop + 44))) / spanne; };   // in the flat window the picture begins to the right of the head
    const B = bezug(`stunden|${gr}|${tag0}|${Math.round(r0)}`, T, kVon), k = B.k, Tb = B.T, phi = (Tb - T) * k, gang = (k * STD * rf) / 26;   // gang: how much faster than the fine drive the picture turns
    const ar = (ms) => (ms - Tb) * k, Pt = (r, ms, tief) => G.P(r, ar(ms), tief), Pf = (r, a, tief) => G.P(r, a - phi, tief), fix = (px, py, tief) => Pf(Math.hypot(px - cx, py - cy), Math.atan2(px - cx, cy - py), tief), zeitVon = (a) => tag(Tb + a / k);
    // The ray of a mention reaches above the staircase. Under the head it ends earlier, so that body and label stand free. The second candidate stays lower.
    const rK = (kd) => { let r = rTop + 26 - (kd.id === "k1" ? (eng ? 3.2 : 2) * st : 0); const frei = M.kopf.b + (eng ? (kd.id === "k1" ? 62 : 26) : 52); for (let i = 0; i < 4; i++) { const x = cx + r * Math.sin((kd.t - T) * k); if (eng || x < M.kopf.r + 24) r = Math.min(r, Math.hypot(cy - frei, cx - x)); } return Math.max(rb + 3 * st, r); };
    const FG = ferne(fix, da ? 1 : eng ? 1.3 : 1.45), aufBogen = [...gestern, ...heute].filter((s) => s.t <= T).length, imRaum = D.zaehle(T) - aufBogen;
    const col = repo >= 0 ? FARBEN[repo] : LICHT, nebelF = [col[0] * 0.8, col[1] * 0.95, col[2] * 1.2], KOERPER = [1, 0.9, 0.72];   // the light of a mention is warm like its body in the close-up
    const rang = new Map(); heute.forEach((s, j) => rang.set(s, j + 1)); gestern.forEach((s, j) => rang.set(s, j + 1));
    const key = `stunden|${tag0}|${repo}|${licht ? lage.stufe : "-"}|${gr}|${Tb}|${Math.round(r0)}|${Math.round(r1)}|${Math.round(M.kopf.b)}|${Math.round(M.kopf.r)}|${da ? 1 : 0}`;
    const bau = () => { const Z = stift(G); FG.zier(Z, col);
      for (const [t0, l, hell] of [[tag0 - TAG, gestern, 0.6], [tag0, heute, 1]]) {
        Z.bogen(rb, ar(t0), ar(t0 + TAG), WEISS, 0.4 * hell, zeitVon);
        for (let h = 0; h <= 24; h++) { const th = t0 + h * STD; Z.linie(Pt(rb, th), Pt(rb - (h % 6 === 0 ? 11 : h % 3 === 0 ? 7 : 4), th), WEISS, (h % 3 === 0 ? 0.6 : 0.34) * hell); }
        Z.linie(Pt(rb - 14, t0), Pt(rTop + 20, t0), WEISS, 0.3, -1e9, -1e9, 0.06);
        spurenband(Z, G, l, rb, st, ar, tag, t0 + TAG, 0.55 * hell, 0.02);
        l.forEach((s, j) => { Z.spur(rb + (j + 1) * st, ar(s.t), ar(t0 + TAG), eng ? 1.6 : 2.2, 0.85 * hell, zeitVon, tag(s.t), 0.55);
          for (let q = 0; q < 4; q++) Z.nebel(Pt(rb + (j - 0.4 + 1.6 * Z.zz()) * st, s.t + (Z.zz() * 3.4 - 0.3) * STD / gang, (Z.zz() - 0.5) * 12), (30 + Z.zz() * 60) * (eng ? 0.5 : 1), nebelF, (1 + Z.zz() * 1.3) * hell * (eng ? 0.7 : 1), tag(s.t), 0.02); }); }
      if (licht) { const stark = lage.stufe === "wahrscheinlich" ? 0.5 : 0.9, a0 = ar(hn.t), breit = 0.2;
        // The light of the mention falls on what came later and fades out: nearness in time, no assignment star by star
        for (let i = 0; i < 14; i++) { const s0 = i / 14, s1 = (i + 1) / 14, b0 = a0 + breit * s0, b1 = a0 + breit * s1, z0 = zeitVon(b0), z1 = zeitVon(b1);
          const rl = Math.min(rTop + 10, rK(hn) - 12); Z.viereck([G.P(rb, b0), G.P(rl, b0), G.P(rl, b1), G.P(rb, b1)], KOERPER, 0.34 * stark, [[-1, s0], [1, s0], [1, s1], [-1, s1]], [[2, z0, -1e9, 0], [2, z0, -1e9, 0], [2, z1, -1e9, 0], [2, z1, -1e9, 0]]); }
        for (const kd of E.kand) { const nl = kd.id === "k1", a = ar(kd.t);
          const re = rK(kd); if (nl) Z.kurve((r) => G.P(r, a), rb - 14, re, 26, KOERPER, 0.6, null, true); else { Z.strahl(a, rb - 14, re, 3.5, KOERPER, 0.4 * stark + 0.1); Z.linie(G.P(rb - 14, a), G.P(re, a), KOERPER, 0.8); }
          Z.kern(G.P(re, a), nl ? 11 : 15, [1, 1, 1], nl ? 0.7 : lage.stufe === "wahrscheinlich" ? 1.5 : 4, nl ? 0.3 : lage.stufe === "wahrscheinlich" ? 0.74 : 1, 1); } }
      return Z.d; };
    const F = stift(G); ablese(F, rb - 16, rTop + 20);
    for (let j = 1; j <= da; j++) F.linie(G.P(rb + j * st, 0), G.P(rb + j * st, 6 / rb), WEISS, 0.8);
    // Threads from the wheel to the sky: each star hangs on its point on the fine drive
    for (const s of [...gestern, ...heute]) { if (s.t > T) continue; const as = (s.t - T) * k, ad = as / gang, rs = rb + rang.get(s) * st, ax = cx + rs * Math.sin(as), ay = cy - rs * Math.cos(as), bx = cx + rf * Math.sin(ad), by = cy - rf * Math.cos(ad);
      if (ax < -40 || ax > W + 40) continue; let lo = 0, hi = 1; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (Math.hypot(ax + (bx - ax) * m - cx, ay + (by - ay) * m - cy) > Rr + 3) lo = m; else hi = m; }
      faden(F, ax, ay, ax + (bx - ax) * lo, ay + (by - ay) * lo); }
    for (const t0 of [tag0 - TAG, tag0]) for (let h = 0; h < 24; h += 3) { const th = t0 + h * STD, a = (th - T) * k, x = cx + rb * Math.sin(a), y = cy - rb * Math.cos(a); if ((!eng && x < 430 && y > H - 150) || (fl && y > G.rand - 78)) continue; marke(`h${t0 === tag0 ? "" : "g"}${h}`, Pt(rb - 13, th), h === 0 ? `<b>${fmt.wt(th)} ${fmt.kurz(th)}</b>` : String(h).padStart(2, "0") + (h === 12 ? " " + t("haupt.uhr") : ""), "achse mitte" + (t0 === tag0 ? "" : " leise")); }
    marke("yb", Pf(rb, (eng ? 9 : 12) / rb), t("rad.umMitternacht", fmt.zahl(basis), eng), "summe mittig", { dy: -11 });
    // The figure at the top step is the count at the reading line: it includes the stars of the day without a known time of day.
    if (da) marke("yd", Pf(rb + da * st, (eng ? 9 : 12) / rb), t("rad.sterneFett", fmt.zahl(basis + neu), basis + neu), "mittig hell");
    if (licht) { for (const kd of E.kand) { const nl = kd.id === "k1", a = (kd.t - T) * k, re = rK(kd), x = cx + re * Math.sin(a), y = cy - re * Math.cos(a), stufe = t("haupt.stufe")[E.stufeVon(kd, T) || "moeglich"]; if (x < 4) continue;
        // The second candidate writes narrowly above its body, the first to the right of its own: so both stand free and neither at the edge.
        if (nl) marke("knl", fix(Math.max(eng ? 12 : 16, x - (eng ? 26 : 30)), y - (eng ? 8 : 12)), eng ? `<b>${wannK(kd)}<br>${kd.kurz}</b><br>${stufe}` : `<b>${wannK(kd)} ${kd.kurz}</b><br>${stufe}`, "ueber", { aus: [[0, -10], [0, 10], [10, 0]] });
        else marke("khn", fix(x + (eng ? 11 : 16), y), `<b>${wannK(kd)} ${kd.kurz}</b><br>${stufe}`, "mittig", { aus: [[0, -8], [0, 8], [0, -18], [6, 16]] }); }
      marke("davor", Pt(rb + (eng ? 7 : 8.5) * st, hn.t - (eng ? 0.45 : 0.18) * STD), t("rad.davor", fmt.zahl(lage.davor), eng), "rechts mittig", { aus: [[0, 16], [0, -16], [0, 32]] });
      if (lage.danach) marke("danach", Pt(Math.min(rTop - (eng ? 4 : 10), rK(hn) - (eng ? 52 : 64)), hn.t + (eng ? 0.5 : 0.18) * STD), t("rad.danach", fmt.zahl(lage.danach), eng), "mittig", { aus: [[0, 14], [0, 28], [0, -14], [0, 44]] }); }
    else if (ereignis) { const a = (E.start - T) * k; marke("offen", fix(Math.max(eng ? 10 : 60, cx + (rTop + 30) * Math.sin(a) - (eng ? 150 : 0)), cy - (rTop + 30) * Math.cos(a)), t("rad.offen", eng), "ueber", { aus: [[0, 20], [0, 44], [30, 60], [60, 90]] }); }
    if (T < tag0 + TAG - 2 * STD && (n || !eng)) marke("stand", Pf(rb + (da >= 1 && da <= (eng ? 4 : 3) ? da + (eng ? 2.6 : 1.6) : eng ? 2.2 : 2.6) * st, (eng ? 14 : 70) / rb), t("rad.spaeter", eng), "leise mittig");
    // Quiet day: the sentence says that it was measured. With it the last new star before, so that the day does not hang in the void.
    // If stars came whose time of day is not known, the sentence says that instead: the arc is empty, the day is not.
    if (!da) { const inTag = T < tag0 + TAG - MINUTE, letzter = basis > 0 ? liste[basis - 1] : null;
      marke("leer", Pf(rb + (eng ? 3.4 : 2.6) * st, (eng ? -12 : -22) / rb), ohneZeit ? t("rad.nurOhneZeit", ohneZeit, eng) : `<b>${inTag ? t("rad.bisKein", fmt.uhr(T), eng) : t("rad.keinAmTag", eng)}</b><br>${t("rad.gemessen")}${letzter ? `<br><span class="lz">${t("rad.letzter", `${fmt.wt(letzter.t)} ${fmt.kurz(letzter.t)}`, eng ? "" : D.repos[letzter.repo].name)}</span>` : ""}`, "rechts mittig", { aus: [[0, -20], [0, 20], [0, -44]] }); }
    lies(t("rad.liesStd", eng || fl, `${fmt.wt(tag0)} ${fmt.tag(tag0)}`) + (ohneZeit ? " " + t("rad.liesOhneZeit", ohneZeit, neu) : ""));
    { const u = FG.unter(); marke("fern", fix(u[0], u[1]), t("rad.fern", fmt.zahl(imRaum), imRaum, eng, repo < 0 && !ohneZeit ? "aelter" : "uebrig"), "mitte leise", { aus: [[0, 14], [0, -FG.R * FG.kipp * 2 - 50]] }); }
    return { name, lies: liesText, key, pose: G.pose, sperr: [FG.sperr], buehne: { kern: 0, nebel: 1.15, nebelMass: FG.ms, dunkel: 0, ton: 0.3, fern: 0.9 }, neig: 0.12, zeichnung: bild(key, bau, F, { dreh: phi, saum: 0.6 / (k * TAG * rb), geist: 0 }), marken, farbart: 1, fluss: false, namen: null, korn: () => null,
      // Hover counts only stars with a known time of day: when the others came within the day is not known, and the line says so.
      zeig: (px, py) => { const z = zeiger(px, py), tz = T + z.a / k; if (z.r < rb - 30 || z.r > rTop + 30 || tz < tag0 || tz >= tag0 + TAG) return null; if (tz > T) return { p: Pt(rb + da * st, tz), html: t("rad.zeigSpaeter", fmt.uhr(tz)) };
        const kk = heute.filter((s) => s.t <= tz).length; return { p: Pt(rb + kk * st, tz), html: t("rad.zeigStd", fmt.uhr(tz), fmt.zahl(basis + kk), basis + kk, kk, ohneZeit) }; },
      // The head counts all new stars of the day up to T, with and without a known time of day.
      kopf: [fmt.zahl(neu), t("rad.kopfStd", neu, `${fmt.wt(tag0)} ${fmt.kurz(tag0)}`, werHier)],
      // Stars of the day and of the day before with a known time of day stand on their arcs (without a nebula of their own, the light picture draws that). All others stay in the distant galaxy.
      stern: (s) => { const j = rang.get(s); if (!j) return s.t >= tag0 + TAG ? null : FG.stern(s, repo < 0 || s.repo === repo ? 0.5 : 0.26); return [...Pt(rb + j * st, s.t, (s.saat - 0.5) * 3), s.t < tag0 ? 0.6 : licht && s.t >= E.start && s.t < hn.t ? 0.4 : 1, 1, 0]; },
      // The table lists all stars of the day up to T. Without a known time of day: "first seen" (the star was there by then) or only the day.
      // Before or after the publication is said only where the moment allows it.
      tabelle: () => ({ titel: t("rad.tabStdTitel", `${fmt.wt(tag0)} ${fmt.tag(tag0)}`, werHier), kopf: [...t("rad.tabStdKopf"), licht ? t("rad.tabZu", hn.kurz, wannK(hn)) : t("haupt.tabRepo")],
        zeilen: amTag.filter((s) => s.t <= T).map((s) => [s.genau ? fmt.uhr(s.t) : s.art === "seen" ? t("haupt.gesehen", fmt.uhr(s.t)) : t("haupt.nurTag"), fmt.zahl(nr(s)), licht ? (s.t < hn.t && (s.genau || s.art === "seen") ? t("rad.davorWort") : s.genau ? t("rad.danachWort") : t("rad.unbekannt")) : nameVon(s.repo)]),
        fuss: !amTag.length ? t("rad.keinAmTag", false) : ohneZeit ? t("rad.tabOhneZeit", ohneZeit) : "" }) };
  }

  // ---------- Visitors: a wreath of rays made of dust. One ray per day out of the wheel, each grain a visitor, at the tip the stars of the day. ----------
  if (name === "besucher") {
    const b = D.bekanntBis(T), N = D.RECN, nie = D.besBis < 0, alle = Array.from({ length: N }, (_, d) => tagSumme(d)), tot = alle.map((v, d) => (d <= b ? v : null)), d1 = Math.max(1, Math.min(N, Math.floor((T - D.REC0) / TAG) + 1)), nn = eng ? 14 : 15, werte = b >= 0 ? tot : alle, hatMass = werte.some((v) => v != null);
    let max = 1; for (const v of werte) if (v > max) max = v;   // scale: the highest known day
    // Any day can be unknown. fehltAm: a day since visitors are recorded, up to the last known one, that was never fetched. wegAm: a day after that, still on its way.
    // Days before D.besVon lie before recording, and without any traffic at all nothing is missing and nothing is on its way: both get no frame.
    const fehltAm = (d) => !nie && d >= D.besVon && d <= b && tot[d] == null, wegAm = (d) => !nie && d > b && d >= D.besVon && d < d1 && D.REC0 + d * TAG <= T;
    // Scale: the last days fit, up to the tip of the highest ray, into the left half of the picture; nothing is cut off at the edge.
    const rb = r0 + (eng ? 28 : fl ? 10 : 22), sc = (r1 - rb - (eng ? 56 : fl ? 30 : 92)) / max, kFest = Math.asin(Math.min(0.9, (W / 2 - (eng ? 10 : fl ? M.kopf.r + 14 : 30)) / (rb + max * sc + 20))) / ((nn + 0.7) * TAG);
    const B = bezug(`besucher|${gr}|${Math.round(r0)}|${max}`, T, () => kFest), k = B.k, Tb = B.T, phi = (Tb - T) * k;
    const ar = (ms) => (ms - Tb) * k, Pt = (r, ms, tief) => G.P(r, ar(ms), tief), Pf = (r, a, tief) => G.P(r, a - phi, tief), fix = (px, py, tief) => Pf(Math.hypot(px - cx, py - cy), Math.atan2(px - cx, cy - py), tief), zeitVon = (a) => tag(Tb + a / k), mittag = (d) => D.REC0 + (d + 0.5) * TAG;
    const halb = 0.31 * TAG, teil = TAG * k * rb, FG = ferne(fix), dAb = Math.max(0, d1 - nn);   // dAb: older days would stand only cut off at the edge, they stay away   // teil: width of a day at the foot in pixels
    // A long recording would wind around the wheel several times. Base line, ticks and week marks are drawn only within less than half a turn
    // to either side of the reference moment, so that no far day lands on top of a near one.
    const weit = (Math.PI - 0.5) / k, tAb = Math.max(D.REC0, Tb - weit), tBis = Math.min(D.REC0 + N * TAG, Tb + weit), dLo = Math.max(0, Math.ceil((tAb - D.REC0) / TAG)), dHi = Math.min(N, Math.floor((tBis - D.REC0) / TAG));
    const reps = (f >= 0 ? [D.repos[f]] : [...D.repos]).sort((a, c) => c.n - a.n), boden = D.repos.map(() => new Array(N).fill(0));
    for (let d = 0; d < N; d++) { let a = 0; for (const r of reps) { boden[r.i][d] = a; a += D.bes[r.i][d] || 0; } }
    const bekannt = tot.filter((v) => v != null).sort((a, c) => a - c), ueblich = bekannt.length ? bekannt[bekannt.length >> 1] : max * 0.7;
    const jeTag = new Map(); for (const s of D.sterne) { if ((f >= 0 && s.repo !== f) || s.t < D.REC0 || s.t >= D.REC0 + N * TAG) continue; const d = Math.floor((s.t - D.REC0) / TAG); let l = jeTag.get(d); if (!l) jeTag.set(d, (l = [])); s._bj = l.length; l.push(s); }
    const spitze = (d) => rb + (tot[d] || 0) * sc, schrittS = (d) => Math.min(eng ? 5 : 7, Math.max(0.5, (r1 + (fl ? -10 : 16) - spitze(d) - 12)) / Math.max(1, (jeTag.get(d) || []).length));
    const ma = Math.max(1, schoen(max / 2.4)), key = `besucher|${f}|${b}|${d1}|${gr}|${Tb}|${Math.round(r0)}|${Math.round(r1)}`;
    const aufStrahl = (s) => !((f >= 0 && s.repo !== f) || s.t < D.REC0 + dAb * TAG || s.t >= D.REC0 + N * TAG); let imRaum = 0; for (const s of D.sterne) { if (s.t > T) break; if (!aufStrahl(s)) imRaum++; }
    const bau = () => { const Z = stift(G); FG.zier(Z, LICHT);
      if (tBis > tAb) Z.bogen(rb, ar(tAb), ar(tBis), WEISS, 0.42); if (D.REC0 + N * TAG <= Tb + weit) Z.bogen(rb, ar(D.REC0 + N * TAG), ar(D.REC0 + N * TAG) + 0.7, WEISS, 0.16, null, 7);
      if (hatMass) for (let v = ma; v <= max; v += ma) Z.bogen(rb + v * sc, -1.4, 1.4, WEISS, 0.085);
      for (let d = dLo; d <= dHi; d++) { const td = D.REC0 + d * TAG, mo = new Date(td).getUTCDay() === 1; Z.linie(Pt(rb, td), Pt(rb - (mo ? 11 : 5), td), WEISS, mo ? 0.6 : 0.3); }
      // unknown days: an empty dashed ray, as high as a usual day. No grain, no zero.
      const rahmen = (d) => { const a = ar(mittag(d) - halb), e = ar(mittag(d) + halb), ro = rb + ueblich * sc; Z.kurve((r) => G.P(r, a), rb, ro, 22, WEISS, 0.55, null, true); Z.kurve((r) => G.P(r, e), rb, ro, 22, WEISS, 0.55, null, true); Z.bogen(ro, a, e, WEISS, 0.55, null, 5); };
      for (let d = dAb; d < N; d++) { if (tot[d] == null) { if (fehltAm(d) || wegAm(d)) rahmen(d); continue; }
        Z.bogen(spitze(d), ar(mittag(d) - halb), ar(mittag(d) + halb), WEISS, 0.7);
        for (const r of reps) { const v = D.bes[r.i][d] || 0; if (v * sc < 12) continue; for (let q = 0; q < (v * sc > 70 ? 2 : 1); q++) Z.nebel(Pt(rb + (boden[r.i][d] + v * (0.15 + 0.7 * Z.zz())) * sc, mittag(d) + (Z.zz() - 0.5) * 0.6 * TAG, (Z.zz() - 0.5) * 14), klemm(v * sc * 0.6, 20, 60) + Z.zz() * 22, FARBEN[r.i], 0.9 + Z.zz() * 1.1); } }
      return Z.d; };
    const F = stift(G); ablese(F, rb - 16, r1 + 4);
    if (hatMass) for (let v = ma; v <= max; v += ma) { F.linie(G.P(rb + v * sc, 0), G.P(rb + v * sc, 7 / rb), WEISS, 0.8); marke("y" + v, Pf(rb + v * sc, 11 / rb), fmt.zahl(v), "summe mittig"); }
    // Threads from the wheel to the sky: each ray hangs on its day on the coarse drive
    for (let d = dAb; d < d1; d++) { if (tot[d] == null) continue; const as = (mittag(d) - T) * k, ad = ((mittag(d) - T) / TAG) * 7 / Rr; if (Math.abs(rb * Math.sin(as)) > W / 2 + 20) continue; faden(F, cx + (rb - 8) * Math.sin(as), cy - (rb - 8) * Math.cos(as), cx + (Rr + 3) * Math.sin(ad), cy - (Rr + 3) * Math.cos(ad)); }
    for (let d = dLo; d <= dHi; d++) { const td = D.REC0 + d * TAG; const a = ar(td) + phi, x = cx + rb * Math.sin(a), y = cy - rb * Math.cos(a); if (new Date(td).getUTCDay() === 1 && d < N && x > -80 && !(x < 420 && y > H - 150 && !eng)) marke("w" + d, Pt(rb - 13, td), (eng ? "" : fmt.wt(td) + " ") + fmt.kurz(td), "achse leise"); }
    if (teil >= 28) for (let d = dAb; d <= b; d++) if (tot[d] != null) marke("s" + d, Pt(spitze(d) + 14 + (jeTag.get(d) || []).length * schrittS(d), mittag(d)), fmt.zahl(tot[d]), "mitte ueber summe");
    // Unknown days in the picture: up to three each get their label, more are named as a number in the text. fehltSeit counts them over the whole recording, for the table.
    const fehlend = []; for (let d = Math.max(dAb, D.besVon); d <= b; d++) if (fehltAm(d)) fehlend.push(d);
    let fehltSeit = 0; for (let d = D.besVon; d <= b; d++) if (fehltAm(d)) fehltSeit++;
    if (b >= 0) {
      if (fehlend.length <= 3) fehlend.forEach((d, j) => marke("fehlt" + (j || ""), Pt(rb + max * sc + (eng ? 30 : 44), mittag(d)), t("rad.fehlt", fmt.kurz(D.REC0 + d * TAG), eng), "mitte ueber", { aus: [[0, -14], [0, 14]] }));
      const w0 = Math.max(b + 1, D.besVon), w1 = d1 - 1;   // the days still on their way
      if (w0 <= w1 && wegAm(w1)) marke("weg", Pf(rb + max * sc + (eng ? 24 : 30), (eng ? 44 : 58) / rb), t("rad.weg", fmt.kurz(D.REC0 + w0 * TAG), w1 > w0 ? fmt.kurz(D.REC0 + w1 * TAG) : "", eng), "ueber", { aus: [[0, 16], [0, 40], [0, 70], [0, 110], [0, 150]] });
    } else marke("nix", Pf(rb + (r1 - rb) * 0.45, eng ? 0 : -50 / rb), t(nie ? "rad.nixNie" : "rad.nix", eng), eng ? "mitte mittig auflicht" : "rechts mittig");
    lies(nie ? t("rad.liesNie") : t("rad.liesBes", eng || fl, D.kornJe) + (fehlend.length > 3 ? " " + t("rad.liesFehlt", fehlend.length) : ""));
    // The head sums the last 14 days up to the last known one, or fewer if visitors are recorded for a shorter time; unknown days among them are named, never counted as 0.
    let s14 = null, f14 = 0; const v14 = Math.max(0, D.besVon, b - 13); if (b >= 0) for (let d = v14; d <= b; d++) { if (tot[d] != null) s14 = (s14 || 0) + tot[d]; else f14++; }
    { const u = FG.unter(); marke("fern", fix(u[0], u[1]), t("rad.fern", fmt.zahl(imRaum), imRaum, eng, f < 0 ? "frueher" : "uebrig"), "mitte leise", { aus: [[0, 14], [0, -FG.R * FG.kipp * 2 - 50]] }); }
    return { name, lies: liesText, key, pose: G.pose, sperr: [FG.sperr], buehne: { kern: 0, nebel: 1.15, nebelMass: FG.ms, dunkel: 0, ton: 0.3, fern: 0.9 }, neig: 0.12, zeichnung: bild(key, bau, F, { dreh: phi }), marken, farbart: 1, fluss: false, nurName: true,
      kopf: nie ? [t("rad.unbekannt"), t("rad.kopfNie")] : s14 == null ? ["?", t("rad.kopfJetztUnbekannt")] : [fmt.zahl(s14), t("rad.kopfBes", b - v14 + 1, fmt.kurz(D.REC0 + b * TAG), wer, f14)],
      // Stars of the recorded days stand at the tip of their ray. All others stay in the distant galaxy.
      stern: (s) => { if (!aufStrahl(s)) return s.t >= D.REC0 + N * TAG ? null : FG.stern(s, f < 0 || s.repo === f ? 0.5 : 0.26); const d = Math.floor((s.t - D.REC0) / TAG); return [...Pt(spitze(d) + 12 + s._bj * schrittS(d), mittag(d), (s.saat - 0.5) * 3), 1, 1, 0]; },
      korn: (kk) => { if ((f >= 0 && kk.repo !== f) || kk.tag > b || kk.tag < dAb) return null; return Pt(rb + (boden[kk.repo][kk.tag] + fr(kk.saat * 57.3) * D.bes[kk.repo][kk.tag]) * sc, mittag(kk.tag) + (wirr(kk.saat * 37.1) + wirr(kk.saat * 61.7) - 1) * halb * 1.25, (fr(kk.saat * 91.7) - 0.5) * 12); },
      namen: (r) => { if (b < 0 || f >= 0 || eng) return null; let d = b; while (d > 0 && tot[d] == null) d--; const v = D.bes[r.i][d] || 0; return v * sc > 24 ? Pf(rb + (boden[r.i][d] + v / 2) * sc, 58 / rb) : null; },
      zeig: (px, py) => { if (b < 0) return null; const z = zeiger(px, py), tz = T + z.a / k, d = Math.floor((tz - D.REC0) / TAG); if (d < 0 || d >= d1 || z.r < rb - 24 || z.r > r1 + 30) return null;
        const t0 = D.REC0 + d * TAG, kopf = `${fmt.wt(t0)} ${fmt.kurz(t0)} · `, ns = t("rad.neueSterne", sterneAm(d));
        return { p: Pt(spitze(d) + 2, mittag(d)), tag: d, html: kopf + (t0 > T ? t("rad.zeigZukunft") : `${tot[d] != null ? t("rad.zeigBes", fmt.zahl(tot[d]), tot[d]) : d < D.besVon ? t("rad.zeigVor") : d > b ? t("rad.zeigWeg") : t("rad.zeigFehlt")} · ${ns}`) }; },
      // The table: the last 21 recorded days. Without any traffic it has no rows, and its foot says why that is not zero.
      tabelle: () => ({ titel: t("rad.tabBesTitel", wer), kopf: t("rad.tabBesKopf"), zeilen: nie ? [] : Array.from({ length: Math.min(21, N) }, (_, j) => N - 1 - j).map((d) => { const t0 = D.REC0 + d * TAG, spaet = t0 > T;
          return [`${fmt.wt(t0)} ${fmt.tag(t0)}`, tot[d] != null ? fmt.zahl(tot[d]) : spaet ? t("rad.nochNicht") : d < D.besVon ? t("rad.tabVor") : d > b ? t("rad.tabWeg") : t("rad.tabFehlt"), spaet ? t("rad.nochNicht") : fmt.zahl(sterneAm(d))]; }),
        fuss: nie ? t("rad.tabBesNie") : t("rad.tabBesFuss", fmt.tag(D.REC0 + D.besVon * TAG), fehltSeit) }) };
  }
  return null;
}
