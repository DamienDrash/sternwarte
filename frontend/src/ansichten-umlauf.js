// View "Umlauf" (orbit): what is fetched from the project. The galaxy moves to the centre, around it lie three engraved lanes like the scales of an astrolabe:
// inside the downloads of the releases, in the middle the clones, outside the requests to PyPI. Each lane is three quarters of a circle of 30 days, one stroke a day,
// now is at the white reading line on top, the past runs back counter-clockwise. The open quarter at the top right is the future: only writing stands there.
// Close around the core circle the open issues (empty rings) and pull requests (empty diamonds), one for each; beyond a cap the rest is named in the line.
// Honesty: each lane has its own scale and its own line, nothing is added up. Bright is the narrower part (downloads, cloners, requests with a known
// operating system), pale the rest (repeated clones, requests without an operating system). Unknown is a dashed empty frame and the word, never a zero.
// Without a package or without a release the lane stays smooth (not engraved), and the line says so.
import { fmt, TAG, FARBEN } from "./daten.js";
import { stift, passe, uhr, farbe } from "./ansichten-raum.js";
import { baueZahlen } from "./zahl-daten.js";
import { t, esc } from "./i18n.js";

const WEISS = [0.86, 0.9, 1], TAU = 6.2831853, SPANNE = 1.5 * Math.PI, TAGE = 30, DW = SPANNE / TAGE, LANG = 20, KERN = 0.34;
const BAHNEN = [{ id: "dl", R: 60 }, { id: "kl", R: 88 }, { id: "py", R: 116 }], R_ISS = 42, R_PR = 47.5, R_AUSSEN = 116 + LANG;
const mal = (c, a) => [c[0] * a, c[1] * a, c[2] * a];
// At most this many bodies are drawn near the core: together they still fit the arc without touching. The line names the rest.
const MAX_RINGE = 40, MAX_RAUTEN = 20, KLEINST = 0.7;
// Shares a cap fairly: every repository gets the same number until its own is used up.
function teile(zahl, hoechstens) { const a = zahl.map(() => 0); let rest = hoechstens, offen = zahl.map((n, i) => i).filter((i) => zahl[i] > 0);
  while (rest > 0 && offen.length) { const je = Math.max(1, Math.floor(rest / offen.length)); for (const i of offen) { const g = Math.min(je, zahl[i] - a[i], rest); a[i] += g; rest -= g; } offen = offen.filter((i) => a[i] < zahl[i]); }
  return a; }
export const zahlen = (D) => D.zahlen || (D.zahlen = baueZahlen(D));

export function baueUmlauf({ D, S, T, mobil, flach, W = 1440, H = 900, M: BM }) {
  const Q = zahlen(D), f = S.repo, Zs = stift(), { linie, strich, flaeche, bogen } = Zs, marken = [], wochen = [], figur = [], hoch = W < 700, eng = hoch || flach;
  const repo = f >= 0 ? D.repos[f] : null, wer = repo ? repo.name + (repo.privat ? ` · ${t("haupt.privat")}` : "") : t("umlauf.alle"), s = Q.summe(T, f), dT = Q.tagVon(T), R0 = D.REC0;
  const klEnde = Q.klBis(Infinity), klNie = klEnde < 0, gross = (id) => Math.max(1, Q.groesster(id, f) || 1);   // klNie: no day of clones was ever fetched
  const F = BM ? BM.frei : { l: 0, t: hoch ? 172 : 58, r: W, b: hoch ? H - 268 : H - 158 }, ob = F.t, un = H - F.b;
  // Arrangement. Upright, the writing stands in the open quarter, each line at the height of its lane. If the height does not suffice there, the writing gets shorter first
  // (stufe 1: issues on one line, stufe 2: releases too). If that does not suffice either (small phones) or the window is flat, the disc stands left and the writing beside it (seite).
  const pol = hoch ? 0.3 : flach ? 0.5 : 0.52, quetsch = Math.cos(pol), aus = R_AUSSEN + (eng ? 14 : 16), zh = (hoch ? 13 : 14) * 1.35, niedrig = flach && F.b - F.t < 190;
  let stufe = 0, seite = flach;
  const rechtsH = Math.max(4, 400 - W);   // narrow phones: the disc moves left, so that about 195 px remain for the writing right of the reading line
  if (hoch) { const k = Math.min((W - 4 - rechtsH) / (2 * aus), (F.b - F.t - 16) / (2 * aus * quetsch)) * quetsch, platz = 108 * k + zh, h2 = 2 * zh + 1, h1 = zh + 1; stufe = platz >= 4 * h2 + 6 ? 0 : platz >= 3 * h2 + h1 + 6 ? 1 : platz >= 2 * h2 + 2 * h1 + 6 ? 2 : 3; seite = stufe === 3; }
  const wVon = (t) => -((T - t) / TAG) * DW;   // angle of a moment: 0 is now (top), back goes counter-clockwise
  const ton = (i) => (f >= 0 ? FARBEN[f] : FARBEN[i]) || WEISS;
  // ---- the three lanes ----
  const slots = [];   // for hovering: { bahn, d, w, r, x }
  for (const B of BAHNEN) {
    const da = Q.hat(B.id, f);
    const leer = s.vor || (B.id === "kl" && klNie);
    if (!da || leer) { bogen(B.R, -SPANNE, 0, WEISS, leer ? 0.16 : 0.1, { schritt: 0.03, strich: !!leer }); continue; }   // without a package, without a release: smooth, nothing engraved. Before the record, or clones never fetched: dashed.
    const mass = LANG / gross(B.id), ueblich = LANG * 0.42; bogen(B.R, -SPANNE, 0, WEISS, 0.3, { schritt: 0.03 });
    for (let d = dT; d > dT - TAGE - 1; d--) { const t0 = R0 + d * TAG, wa = wVon(t0), wb = Math.min(0, wVon(t0 + TAG)), mitte = (wa + wb) / 2, hw = Math.min(0.2 * DW, (wb - wa) / 2); if (mitte - hw < -SPANNE) break; const x = Q.tag(B.id, d, T, f); if (!x) continue;   // the oldest stroke lies wholly on the lane, none reaches into the open quarter
      const a = mitte - hw, b = mitte + hw; slots.push({ bahn: B, d, w: mitte, x });
      if (x.grund === "vor") continue;   // before the record of this lane: nothing is drawn, hovering names it
      if (x.grund) {   // unknown (not fetched, still on its way, source failing): empty dashed frame, as high as a usual day
        const r0 = B.R + 0.8, r1 = B.R + ueblich; strich(uhr(r0, a), uhr(r1, a), WEISS, 0.42, 6); strich(uhr(r0, b), uhr(r1, b), WEISS, 0.42, 6); linie(uhr(r1, a), uhr(r1, b), WEISS, 0.42); figur.push(uhr(r1, mitte)); continue; }
      let r = B.R + 0.8; const lagen = [...x.teile.map((q) => [q.repo, q.fest, 0.95]), ...x.teile.map((q) => [q.repo, q.blass, 0.24])];
      const alles = x.fest + x.blass, m1 = alles > 0 && alles * mass < KLEINST ? KLEINST / alles : mass;   // next to a very big day a small one stays visible: known and not zero
      for (const [repo, n, hell] of lagen) { if (!(n > 0)) continue; const r1 = r + n * m1, c = mal(ton(repo), hell); flaeche(uhr(r, a), uhr(r1, a), uhr(r1, b), uhr(r, b), c, c, c, c); r = r1; }
      if (x.fest + x.blass === 0) linie(uhr(B.R + 0.8, a), uhr(B.R + 0.8, b), WEISS, 0.5);   // known and zero: a stroke on the lane, no frame
      for (let q = B.R + 3; q < r; q += 4) figur.push(uhr(q, mitte)); figur.push(uhr(r, mitte)); }
    if (B.id === "dl") for (const x of Q.releases(T, f, T - TAGE * TAG)) { const w = wVon(x.t); if (w < -SPANNE) continue; linie(uhr(B.R - 0.6, w), uhr(B.R - 4.4, w), WEISS, 0.95); linie(uhr(B.R - 4.4, w - 0.012), uhr(B.R - 4.4, w + 0.012), WEISS, 0.95); slots.push({ bahn: B, w, rel: x, r: B.R - 3 }); }
  }
  // Notches of the weeks inside and the date outside: every Monday
  for (let d = dT; d > dT - TAGE - 1; d--) { const t0 = R0 + d * TAG; if (new Date(t0).getUTCDay() !== 1) continue; const w = wVon(t0); if (w < -SPANNE + 0.02 || w > -0.16) continue; linie(uhr(54, w), uhr(57.5, w), WEISS, 0.5);
    if (!seite) wochen.push({ key: "w" + d, p: uhr(R_AUSSEN + (eng ? 9 : 7), w), html: fmt.kurz(t0), cls: "jahr mitte mittig", aufFigur: true }); }
  // Reading line: now
  linie(uhr(51, 0), uhr(R_AUSSEN + 3, 0), [1, 1, 1], 0.95);
  // ---- open issues and pull requests: each an empty body close to the core ----
  // A repository whose figure is unknown gets no bodies for it. Beyond the cap the first ones are drawn, shared fairly between the repositories, and the line names the rest.
  const jeI = s.offenJe.map((o) => o.issues ?? 0), jeP = s.offenJe.map((o) => o.prs ?? 0), gezI = teile(jeI, MAX_RINGE), gezP = teile(jeP, MAX_RAUTEN), plus = (l) => l.reduce((x, y) => x + y, 0);
  const OFF = { issues: { bek: s.offenJe.filter((o) => o.issues != null).length, n: plus(jeI), gez: plus(gezI), summe: s.offenJe.length ? s.open_issues : null }, prs: { bek: s.offenJe.filter((o) => o.prs != null).length, n: plus(jeP), gez: plus(gezP), summe: s.offenJe.length ? s.open_prs : null } };
  const offenUnb = !OFF.issues.bek && !OFF.prs.bek, gekappt = OFF.issues.gez < OFF.issues.n || OFF.prs.gez < OFF.prs.n;
  if (!offenUnb) { const paare = []; s.offenJe.forEach((o, k) => { for (let j = 0; j < gezI[k]; j++) paare.push([o.repo, 0]); for (let j = 0; j < gezP[k]; j++) paare.push([o.repo, 1]); });
    const ab = Math.min(0.125, (SPANNE - 0.5) / Math.max(1, paare.length)); let w = -0.24;
    for (const [repo, pr] of paare) { const R = pr ? R_PR : R_ISS, m = uhr(R, w), c = ton(repo), g = 1.35;
      if (pr) { const e = [uhr(R + g * 1.25, w), uhr(R, w + (g * 1.05) / R), uhr(R - g * 1.25, w), uhr(R, w - (g * 1.05) / R)]; for (let j = 0; j < 4; j++) linie(e[j], e[(j + 1) % 4], c, 1); }
      else bogen(g, 0, TAU, c, 0.95, { m, schritt: 0.7 });
      figur.push(m); w -= ab; } }
  else { bogen(R_ISS, -SPANNE, -0.2, WEISS, 0.3, { schritt: 0.035, strich: true }); }

  // ---- Lines: writing in the open quarter, right of the reading line, each at the height of its lane ----
  // Each line has three versions: desktop (three lines with the whole reservation), short (two short lines, upright and in the higher flat window), one line (Safari landscape).
  const z = fmt.zahl, pz = (a, b) => (b ? Math.round((100 * a) / b) : 0), zeilen = [], UNB = `<u class="st-offen">${t("umlauf.unbekannt")}</u>`, kopfZ = (id, rest) => `<b>${t("umlauf.bahn")[id]}</b> · ${rest}`;
  { const p = s.pypi, hat = Q.hat("py", f); let lang, kurz;
    if (s.vor) lang = kurz = [kopfZ("py", UNB), t("umlauf.nichtAufgezeichnet")];
    else if (!hat || !p) lang = kurz = [kopfZ("py", t("umlauf.keinPaket")), f >= 0 ? t("umlauf.keinPaketMehr") : ""];
    else if (p.last30 == null || p.until == null) lang = kurz = [kopfZ("py", UNB), t(p.gestoert ? "umlauf.pypiGestoert" : "umlauf.ersteTage")];
    else { const k = pz(p.last30_with_system, p.last30), bis = fmt.kurz(p.until);
      lang = [kopfZ("py", t("umlauf.pyLang1", p.last30, p.tage)), t("umlauf.pyLang2", p.last30_with_system, k), t("umlauf.pyLang3", bis, p.gestoert)];
      kurz = [kopfZ("py", t("umlauf.pyKurz1", p.last30, bis)), t("umlauf.pyKurz2", k)]; }
    zeilen.push({ key: "py", R: 116 + 14, lang, kurz }); }
  { let lang, kurz; const k = s.cloners;
    // Unknown has three reasons here: before the record, never fetched at all, or the first days have not arrived yet.
    if (k.last7 == null || s.clones.last7 == null) lang = kurz = [kopfZ("kl", UNB), t(s.vor ? "umlauf.nichtAufgezeichnet" : klNie || s.klBis >= 0 ? "umlauf.keinAbruf" : "umlauf.ersteTage")];
    else { const bis = fmt.kurz(R0 + s.klBis * TAG);
      lang = [kopfZ("kl", t("umlauf.klLang1", k.last7)), t("umlauf.klLang2", s.clones.last7), t("umlauf.klLang3", bis)];
      kurz = [kopfZ("kl", t("umlauf.klKurz1", k.last7)), t("umlauf.klKurz2", bis)]; }
    zeilen.push({ key: "kl", R: 88 + 14, lang, kurz }); }
  { let lang, kurz;
    if (s.vor) lang = kurz = [kopfZ("dl", UNB), t("umlauf.nichtAufgezeichnet")];
    else if (!s.hatRelease) { lang = [kopfZ("dl", t("umlauf.relKeines")), t("umlauf.relKeinesLang")]; kurz = [lang[0], t("umlauf.relKeinesKurz")]; }
    else if (s.downloads == null) lang = kurz = [kopfZ("dl", UNB), t("umlauf.keinAbruf")];   // GitHub was never asked successfully about the releases of one of the repositories
    else { kurz = [kopfZ("dl", t("umlauf.dl", s.downloads)), s.downloads_7d == null ? t("umlauf.keinVergleich") : t("umlauf.dl7", s.downloads_7d)]; lang = [...kurz, t("umlauf.dlNur")]; }
    zeilen.push({ key: "dl", R: 60 + 14, lang, kurz }); }
  { // One figure: the sum if every repository is known, "at least" with the word for unknown if only some are, the word alone if none is. Past the cap: "and n more".
    const off = (art, knapp) => { const o = OFF[art]; if (!o.bek) return `<b>${t(`umlauf.${art}Titel`)}</b> · ${UNB}`; return t(`umlauf.${art}${o.summe == null ? "Mind" : ""}`, o.summe == null ? o.n : o.summe, knapp, UNB) + (o.gez < o.n ? t(`umlauf.${art}Mehr`, o.gez, o.n - o.gez) : ""); };
    const l = offenUnb ? [`<b>${t("umlauf.issuesTitel")}</b> · ${UNB}`, t(s.vor ? "umlauf.nichtAufgezeichnet" : "umlauf.keinAbruf")] : [off("issues", false), off("prs", false)];
    zeilen.push({ key: "is", R: (R_ISS + R_PR) / 2, lang: l, kurz: l, ein: offenUnb ? [l[0]] : [`${l[0]} · ${off("prs", hoch)}`] }); }
  // How many lines each gets: desktop all, short two, and where the height is missing, one (first issues, then releases; in the very flat window all)
  const einzeln = (q) => q.ein || (q.key === "dl" && hoch ? [q.kurz[0]] : [q.kurz.filter(Boolean).join(", ")]);
  for (const q of zeilen) q.l = (eng ? q.kurz : q.lang).filter(Boolean);
  if (niedrig) for (const q of zeilen) q.l = einzeln(q);
  else if (hoch) { let n = stufe; if (seite) { n = 0; const platz = F.b - F.t - 20; while (n < 2 && (4 - n) * (2 * zh + 1) + n * (zh + 1) + 6 > platz) n++; } if (n >= 1) zeilen[3].l = einzeln(zeilen[3]); if (n >= 2) zeilen[2].l = einzeln(zeilen[2]); }
  for (const q of zeilen) q.h = Math.ceil(q.l.length * zh) + 1;
  // Place of the lines: each at the height of its lane at the reading line. If the height does not suffice (flat window), they move apart and hang on a fine line.
  const lage = (pr) => { const a = zeilen.map((q) => pr(uhr(q.R, 0))); if (a.some((p) => !p)) return null; const re = pr(uhr(R_AUSSEN + 2, Math.PI / 2)), xs = seite && re ? re[0] + (hoch ? 8 : 16) : a[0][0] + (hoch ? 9 : 14), y = []; let unten = -1e9;
    zeilen.forEach((q, j) => { const t = Math.max(a[j][1] - q.h / 2, unten + 2); y.push(t); unten = t + q.h; });
    const schub = Math.max(0, y[y.length - 1] + zeilen[zeilen.length - 1].h / 2 - a[a.length - 1][1]) / 2, hoechst = Math.max(0, unten - schub - (F.b - 6)), tiefst = Math.max(0, F.t + 8 - (y[0] - schub - hoechst));
    return zeilen.map((q, j) => ({ p: a[j], dx: xs - a[j][0], dy: y[j] - schub - hoechst + tiefst + q.h / 2 - a[j][1] })); };
  zeilen.forEach((q, j) => marken.push({ key: "z" + q.key, html: q.l.join("<br>"), cls: "mittig auflicht", klemm: true, pflicht: true, fuehr: true, aus: [],
    fest(w, h, kr, pr) { const L = lage((p) => pr(p)); if (!L) return null; this.dx = L[j].dx; this.dy = L[j].dy; return L[j].p; } }));
  // The word at the dashed frame: where PyPI has unknown days because the source is failing, it stands outside next to them.
  { const u = slots.filter((q) => q.bahn.id === "py" && q.x && q.x.grund === "gestoert"); if (u.length && !seite && Q.gestoert(T) && Q.PY_ENDE >= 0) marken.push({ key: "stoer", p: uhr(R_AUSSEN + 4, (u[u.length - 1].w + u[0].w) / 2), html: `${t("umlauf.stoerAb", fmt.kurz(R0 + (Q.PY_ENDE + 1) * TAG))}${hoch ? "" : "<br>" + t("umlauf.pypiGestoert")}`, cls: hoch ? "mitte ueber" : "rechts ueber", dx: hoch ? 0 : -6, dy: -4, klemm: hoch, fuehr: true, aus: hoch ? [[-10, -4], [-20, -4], [-30, -6], [-40, -8], [-20, -16], [-50, -10], [-60, -18], [-80, -26], [-100, -30], [-80, -44], [-110, -44], [-60, -60]] : [[-6, -14], [-20, -4], [-34, -10], [-48, -18], [-10, -30], [-60, -6]] }); }

  marken.push(...wochen);   // order is priority: first the lines, then the word at the frame, last the date marks
  const kopf = !repo && (f >= 0 || !D.repos.length) ? ["?", t("umlauf.kopfLeer")] : s.vor ? ["?", t("umlauf.kopfVor", wer, fmt.tag(R0))] : !s.hatRelease ? [s.cloners.last7 == null ? "?" : z(s.cloners.last7), t("umlauf.kopfKloner", wer, eng)] : s.downloads == null ? ["?", t("umlauf.kopfDlUnb", wer, eng)] : [z(s.downloads), t("umlauf.kopfDl", wer, eng)];
  const lies = s.vor ? t("umlauf.liesVor", fmt.tag(R0)) : t(eng ? "umlauf.liesEng" : "umlauf.liesLang");

  // Camera position: the disc stands almost upright, so that the lanes stay circles. Room for the lines remains on the right.
  // Very flat (Safari landscape): the disc lies level between clock and line of sources and may therefore reach up to the pointer of the wheel. That makes it half as big again.
  const frei2 = niedrig && BM && BM.uhr && BM.rad, tiefer = frei2 ? Math.max(F.b, BM.rad.zeiger - 6) : F.b, unN = H - tiefer, lN = frei2 ? Math.max(F.l + 14, BM.uhr.r + 8) : F.l + 14;
  const durch = Math.max(120, Math.min(F.b - F.t - 16, W - 8 - 196));   // diameter of the disc when it stands upright left of the writing
  const rand = hoch ? (seite ? { l: 4, r: W - 4 - durch, t: ob + 8, b: un + 8 } : { l: 4, r: rechtsH, t: ob + 8, b: un + 8 }) : flach ? { l: lN, r: niedrig ? W - lN - (tiefer - F.t - 6) : Math.max(300, (W - F.l) * 0.5), t: ob + 3, b: unN + 3 } : { l: 390, r: Math.max(300, W * 0.24), t: ob + 34, b: un + 30 };
  const unb = t("umlauf.unbekannt"), oder = (v) => (v == null ? unb : z(v));
  const tabZeile = (r) => { const q = Q.summe(T, r ? r.i : -1), p = q.pypi, dl = !q.vor && q.hatRelease && q.downloads != null, rel = q.last_release; return [r ? r.name + (r.privat ? ` · ${t("haupt.privat")}` : "") : t("haupt.tabAlle"),
    q.vor ? unb : !q.hatRelease ? t("umlauf.keinRelease") : oder(q.downloads), !dl ? "" : q.downloads_7d == null ? t("umlauf.keinVergleich") : t("umlauf.dl7Tab", q.downloads_7d),
    q.vor ? unb : !p ? t("umlauf.keinPaket") : p.last30 == null ? unb : z(p.last30) + (p.gestoert && p.until != null ? t("umlauf.pyGestoertBis", fmt.kurz(p.until)) : ""), !p || p.last30 == null || p.last30_with_system == null ? "" : t("umlauf.anteil", p.last30_with_system, pz(p.last30_with_system, p.last30)),
    oder(q.cloners.last7), oder(q.clones.last7), q.offenJe.length ? oder(q.open_issues) : unb, q.offenJe.length ? oder(q.open_prs) : unb, rel ? `${rel.tag}, ${fmt.tag(rel.t)}` : q.vor ? unb : t("umlauf.keines")]; };
  return { name: "umlauf", neig: hoch ? 0.25 : 0.5, lies, key: `umlauf|${f}|${W}x${H}|${s.vor ? 1 : 0}|${Math.round(F.t)}|${Math.round(F.b)}|${stufe}`, zeichnung: () => ({ lp: Zs.lp, lc: Zs.lc, fp: Zs.fp, fc: Zs.fc }), marken, figur: () => figur, farbart: 1, fluss: false, namen: null, korn: () => null, kopf,
    pose: { az: Math.PI / 2, pol, x: 0, y: 0, z: 0, ...passe(W, H, hoch ? 34 : 28, aus, aus * quetsch, rand, 1.0) }, buehne: { kern: seite ? 0.22 : 0.55, kernMass: KERN, nebel: 0.9, nebelMass: KERN, dunkel: 0, ton: 0.16, fern: 0.8, frei: true },
    stern: (st) => [st.pos[0] * KERN, st.pos[1] * KERN, st.pos[2] * KERN, f >= 0 && st.repo !== f ? 0.2 : niedrig || (seite && hoch) ? 0.45 : 0.85, KERN, niedrig || (seite && hoch) ? 0.4 : 1],
    zeig: (px, py, pr) => { let best = null, bd = 22 * 22; for (const q of slots) { const R = q.r ?? q.bahn.R + (q.x && !q.x.grund ? Math.max(3, Math.min(LANG, ((q.x.fest + q.x.blass) * LANG) / gross(q.bahn.id)) / 2) : 4), P = uhr(R, q.w), p = pr(...P); if (!p) continue; const d = (p[0] - px) ** 2 + (p[1] - py) ** 2; if (d < bd) { bd = d; best = { q, P }; } }
      if (!best) return null; const { q, P } = best, tg = `<b>${q.rel ? fmt.wt(q.rel.t) + " " + fmt.kurz(q.rel.t) : fmt.wt(R0 + q.d * TAG) + " " + fmt.kurz(R0 + q.d * TAG)}</b> · `, x = q.x;
      const von = q.rel ? D.repos[q.rel.repo] : null, html = q.rel ? `${tg}${t("umlauf.zeigRelease", q.rel.tag, von ? von.name : "")}` : x.grund ? `${tg}${t("umlauf.bahn")[q.bahn.id]}: <b>${t("umlauf.grund")[x.grund] || unb}</b>` : q.bahn.id === "dl" ? `${tg}${t("umlauf.zeigDl", x.fest, x.laeuft)}` : q.bahn.id === "kl" ? `${tg}${t("umlauf.zeigKl", x.fest, x.fest + x.blass)}` : `${tg}${t("umlauf.zeigPy", x.fest + x.blass, x.fest)}`;
      return { p: P, html, repo: f }; },
    tabelle: () => ({ titel: t("umlauf.tabTitel", fmt.tag(T), fmt.uhr(T)), kopf: t("umlauf.tabKopf"),
      zeilen: [...D.repos.filter((r) => r.start <= T).map(tabZeile), tabZeile(null)],
      fuss: t("umlauf.fuss", s.klBis >= 0 ? fmt.kurz(R0 + s.klBis * TAG) : null) + (gekappt ? t("umlauf.fussGekappt", MAX_RINGE, MAX_RAUTEN) : "") }) };
}
