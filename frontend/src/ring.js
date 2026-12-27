// The time wheel: the only control that is an object. On top the coarse drive (days), below it the fine drive (hours).
import { TAG, STD, MIN, T_MAX, T_JETZT, fmt } from "./daten.js";
import { lang } from "./i18n.js";

export function baueRing(canvas, D, ruhig, melde) {
  const ctx = canvas.getContext("2d"), E = D.ereignis;
  let W = 1, H = 1, dpr = 1, Rr = 2600, oben = 44, band = 34, mobil = false, zeig = 34;
  const T_MIN = D.E0 - 3 * TAG, PXT = 7, PXS = 26;
  const Z = { T: T_JETZT, v: 0, ziel: null, zv: 0, greif: null, spiel: null };
  // Notches: now, the first star of the newest jump, its publications once they were found, and the peak days of earlier jumps
  const NR = D.repos.length, sprungTage = D.spruenge.map((sp) => sp.gipfel + 12 * STD);
  const rastGrob = () => [T_JETZT, ...(E.da ? [E.start] : [])];
  const rastFein = () => [...rastGrob(), ...(Z.T >= E.T_FUND ? E.kand.map((k) => k.t) : [])];
  const jeTag = new Map(); for (const s of D.sterne) { const d = Math.floor(s.t / TAG); let a = jeTag.get(d); if (!a) jeTag.set(d, (a = new Uint16Array(NR + 1))); a[s.repo]++; a[NR]++; }

  // ub: bottom inset of the device. Upright, the body of the wheel sits above it so that both drives stay within free reach of the thumb.
  function groesse(w, h, d, m, ub = 0) { W = w; H = h; dpr = d; mobil = m; canvas.width = w * d; canvas.height = h * d; const flach = !m && h < 120; Rr = m ? 560 : flach ? 2200 : 1500; band = m ? 40 : flach ? 26 : 34; oben = h - (m ? 104 + ub : flach ? 64 : 86); zeig = m || flach ? 20 : 34; }
  const cx = () => W / 2, cy = () => oben + Rr;
  const pol = (rad, a) => [cx() + rad * Math.sin(a), cy() - rad * Math.cos(a)];

  function klemme() { if (Z.T > T_MAX) { Z.ziel = T_MAX; Z.v = 0; } else if (Z.T < T_MIN) { Z.ziel = T_MIN; Z.v = 0; } }
  function raste(fein) {
    const l = fein ? rastFein() : [...rastGrob(), ...sprungTage], grenze = fein ? 28 * MIN : 1.6 * TAG; let best = null, bd = grenze;
    for (const t of l) { const d = Math.abs(t - Z.T); if (d < bd) { bd = d; best = t; } }
    if (best != null && best !== Z.T) { Z.ziel = best; Z.zv = Z.v; Z.klick = true; } else if (!fein) { Z.ziel = Math.round(Z.T / STD) * STD; }
  }
  function schritt(dt) {
    const vor = Z.T;
    if (Z.spiel) { const s = Z.spiel; s.p = Math.min(1, s.p + dt / s.dauer); const e = s.p; Z.T = s.bahn ? s.bahn(e) : s.von + (s.bis - s.von) * (e * e * (3 - 2 * e) * 0.35 + e * 0.65); if (s.p >= 1) { Z.T = s.bahn ? s.bahn(1) : s.bis; Z.spiel = null; melde("spielEnde"); } }
    else if (Z.greif) { /* the hand leads */ }
    else if (Z.ziel != null) {
      if (ruhig()) { Z.T = Z.ziel; Z.ziel = null; Z.v = 0; }
      else { const w = 15, zeta = 0.62, d = Z.ziel - Z.T; Z.zv += (w * w * d - 2 * zeta * w * Z.zv) * dt; Z.T += Z.zv * dt; if (Math.abs(d) < 20000 && Math.abs(Z.zv) < 60000) { Z.T = Z.ziel; Z.ziel = null; Z.zv = 0; Z.v = 0; if (Z.klick) { Z.klick = false; try { navigator.vibrate && navigator.vibrate(6); } catch {} } } }
    } else if (Z.v !== 0) { Z.T += Z.v * dt; Z.v *= Math.exp(-(Z.fein ? 3.4 : 1.9) * dt); if (Z.T > T_MAX || Z.T < T_MIN) klemme(); else if (Math.abs(Z.v) < (Z.fein ? 0.5 * STD : 4 * TAG)) { Z.v = 0; raste(Z.fein); } }
    return Z.T !== vor || Z.ziel != null || Z.v !== 0;
  }

  function zeichne(zustand) {
    const c = ctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const a0 = Math.asin(Math.min(0.999, (W / 2 + 20) / Rr)), T = Z.T, repo = zustand.repo, sp = repo >= 0 ? repo : NR;
    const wT = (t) => ((t - T) / TAG) * PXT / Rr, wS = (t) => ((t - T) / STD) * PXS / (Rr - band - 6);
    // Relief above the edge: stars per day (light, so measured)
    const tagL = Math.floor((T - (a0 * Rr / PXT) * TAG) / TAG), tagR = Math.ceil((T + (a0 * Rr / PXT) * TAG) / TAG);
    c.lineCap = "butt";
    for (let d = tagL; d <= tagR; d++) { const n = jeTag.get(d); if (!n || !n[sp] || d * TAG > T_MAX) continue; const a = wT(d * TAG + TAG / 2), h = 2 + Math.sqrt(n[sp]) * (mobil ? 4.2 : 5), kommt = d * TAG > T;
      const [x0, y0] = pol(Rr + 3, a), [x1, y1] = pol(Rr + 3 + h, a); c.strokeStyle = kommt ? "rgba(200,215,255,.22)" : n[sp] >= 9 ? "rgba(235,242,255,1)" : "rgba(215,226,255,.78)"; c.lineWidth = n[sp] >= 9 ? 2.4 : 1.4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
    // Body of the wheel: dark, matt brushed metal
    c.beginPath(); c.arc(cx(), cy(), Rr, -Math.PI / 2 - a0, -Math.PI / 2 + a0); c.lineTo(W + 20, H + 4); c.lineTo(-20, H + 4); c.closePath();
    const gr = c.createLinearGradient(0, oben, 0, H); gr.addColorStop(0, "#25272b"); gr.addColorStop(0.1, "#17181b"); gr.addColorStop(0.55, "#0f1012"); gr.addColorStop(1, "#08090a"); c.fillStyle = gr; c.fill();
    c.save(); c.clip();
    for (let j = 0; j < 46; j++) { const rr = Rr - 2 - j * 2.3 - ((j * 37) % 5) * 0.3; c.strokeStyle = `rgba(255,255,255,${0.012 + ((j * 53) % 7) * 0.004})`; c.lineWidth = 0.6; c.beginPath(); c.arc(cx(), cy(), rr, -Math.PI / 2 - a0, -Math.PI / 2 + a0); c.stroke(); }
    const glanz = c.createLinearGradient(0, 0, W, 0); glanz.addColorStop(0, "rgba(255,255,255,0)"); glanz.addColorStop(0.42, "rgba(255,255,255,.05)"); glanz.addColorStop(0.5, "rgba(255,255,255,.085)"); glanz.addColorStop(0.58, "rgba(255,255,255,.05)"); glanz.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = glanz; c.fillRect(0, oben - 4, W, band * 2 + 20);
    c.restore();
    const kante = (rad, hell, breite) => { c.strokeStyle = hell; c.lineWidth = breite; c.beginPath(); c.arc(cx(), cy(), rad, -Math.PI / 2 - a0, -Math.PI / 2 + a0); c.stroke(); };
    kante(Rr - 0.5, "rgba(255,255,255,.42)", 1); kante(Rr - band - 2.5, "rgba(0,0,0,.9)", 2); kante(Rr - band - 4, "rgba(255,255,255,.16)", 1); kante(Rr - band * 2 - 8.5, "rgba(0,0,0,.9)", 2); kante(Rr - band * 2 - 10, "rgba(255,255,255,.1)", 1);
    // Engraving: light stroke with a dark edge beside it
    const strich = (rad, a, len, alpha, w = 1) => { const [x0, y0] = pol(rad, a), [x1, y1] = pol(rad - len, a); c.strokeStyle = "rgba(0,0,0,.8)"; c.lineWidth = w; c.beginPath(); c.moveTo(x0 + 0.9, y0 + 0.4); c.lineTo(x1 + 0.9, y1 + 0.4); c.stroke(); c.strokeStyle = `rgba(226,230,238,${alpha})`; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
    const schrift = (rad, a, text, alpha, fett) => { const [x, y] = pol(rad, a); c.save(); c.translate(x, y); c.rotate(a); c.font = `${fett ? 600 : 400} ${mobil ? 11.5 : 11}px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "rgba(0,0,0,.85)"; c.fillText(text, 0.8, 0.9); c.fillStyle = `rgba(226,230,238,${alpha})`; c.fillText(text, 0, 0); c.restore(); };
    const kerbe = (rad, a, gr2, voll) => { const [x, y] = pol(rad, a); c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-gr2, -0.5); c.lineTo(0, gr2 * 1.5); c.lineTo(gr2, -0.5); c.closePath(); c.fillStyle = "#000"; c.fill(); c.strokeStyle = voll ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.35)"; c.lineWidth = 1; c.beginPath(); c.moveTo(-gr2, 0); c.lineTo(0, gr2 * 1.5); c.lineTo(gr2, 0); c.stroke(); c.restore(); };
    // Coarse drive: one stroke per day. After the end of the data the wheel is not engraved.
    for (let d = tagL; d <= tagR; d++) { const t = d * TAG; if (t > T_MAX || t < T_MIN) continue; const a = wT(t), dt = new Date(t), erster = dt.getUTCDate() === 1, mo = dt.getUTCDay() === 1;
      strich(Rr - 5, a, erster ? 15 : mo ? 9 : 5, erster ? 0.85 : mo ? 0.5 : 0.28);
      if (erster) schrift(Rr - band + 7, a + 30 / Rr, fmt.monat(t), 0.72); else if (dt.getUTCDate() === 15) schrift(Rr - band + 7, a, lang === "de" ? "15." : "15", 0.34); }
    for (const t of [...sprungTage, ...(E.da ? [E.tag + 12 * STD] : [])]) { const a = wT(t); if (Math.abs(a) < a0) kerbe(Rr, a, 5, true); }
    // Fine drive: one stroke per hour, one dot per star, notches for publications once they are found
    const rf = Rr - band - 6, sL = Math.floor((T - (a0 * rf / PXS) * STD) / STD), sR = Math.ceil((T + (a0 * rf / PXS) * STD) / STD);
    for (let s = sL; s <= sR; s++) { const t = s * STD; if (t > T_MAX + STD || t < T_MIN) continue; const a = wS(t), h = new Date(t).getUTCHours();
      strich(rf - 4, a, h === 0 ? 14 : h % 6 === 0 ? 9 : 4.5, h === 0 ? 0.85 : h % 6 === 0 ? 0.55 : 0.3);
      if (h === 0) schrift(rf - band + 6, a + 38 / rf, `${fmt.wt(t)} ${fmt.kurz(t)}`, 0.78, true); else if (h % 6 === 0 && !(T >= E.T_FUND && E.kand.some((k) => Math.abs(k.t - t) < 2.2 * STD))) schrift(rf - band + 6, a, String(h).padStart(2, "0"), 0.5); }
    const tL = T - (a0 * rf / PXS) * STD, tR = T + (a0 * rf / PXS) * STD;
    for (const s of repo >= 0 ? D.repos[repo].sterne : D.sterne) { if (s.t < tL) continue; if (s.t > tR) break; const [x, y] = pol(rf - 1.5, wS(s.t)); c.fillStyle = s.t <= T ? "rgba(236,242,255,.95)" : "rgba(210,222,255,.3)"; c.beginPath(); c.arc(x, y, 1.7, 0, 6.3); c.fill(); }
    if (T >= E.T_FUND) for (const k of E.kand) { const a = wS(k.t); if (Math.abs(a) < a0) { kerbe(rf + 1, a, 5, true); if (!mobil || Math.abs(a * rf) > 30) schrift(rf - band + 6, a, fmt.uhr(k.t), 0.95, true); } }
    for (const t of [T_JETZT]) { const a = wS(t); if (Math.abs(a) < a0) { const [x, y] = pol(rf - 13, a); c.save(); c.translate(x, y); c.rotate(a + Math.PI / 4); c.strokeStyle = "rgba(226,230,238,.7)"; c.lineWidth = 1; c.strokeRect(-2.6, -2.6, 5.2, 5.2); c.restore(); } }
    // Reading line
    c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx(), oben - zeig); c.lineTo(cx(), oben + band * 2 + 10); c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.moveTo(cx() - 4.5, oben - zeig); c.lineTo(cx() + 4.5, oben - zeig); c.lineTo(cx(), oben - zeig + 6); c.closePath(); c.fill();
  }

  // Hand: grab, drag, let go with momentum. haupt.js passes the events in.
  const bandBei = (x, y) => { const r = Math.hypot(x - cx(), y - (window.innerHeight - H + cy())); return r > Rr + 40 ? null : r > Rr - band - 3 ? "grob" : "fein"; };
  let letzt = null;
  function greif(x, y) { const bd = bandBei(x, y); if (!bd) return false; Z.greif = bd; Z.fein = bd === "fein"; Z.ziel = null; Z.v = 0; Z.spiel = null; letzt = { x, t: performance.now(), v: 0 }; return true; }
  function bewege(x) { if (!Z.greif) return; const dx = x - letzt.x, jetzt = performance.now(), ms = Z.fein ? STD / PXS : TAG / PXT; let nT = Z.T - dx * ms;
    if (nT > T_MAX) nT = T_MAX + (nT - T_MAX) * 0.25; if (nT < T_MIN) nT = T_MIN + (nT - T_MIN) * 0.25; Z.T = nT; const dtm = Math.max(1, jetzt - letzt.t); letzt.v = letzt.v * 0.6 + ((-dx * ms) / dtm) * 1000 * 0.4; letzt.x = x; letzt.t = jetzt; }
  function los() { if (!Z.greif) return; Z.greif = null; const alt = performance.now() - letzt.t > 90; Z.v = alt ? 0 : letzt.v; if (Z.T > T_MAX || Z.T < T_MIN) klemme(); else if (Z.v === 0) raste(Z.fein); }
  function rad(delta) { Z.spiel = null; Z.ziel = null; Z.fein = true; Z.T = Math.min(T_MAX, Math.max(T_MIN, Z.T + delta * STD / PXS)); Z.v = 0.0001; }

  return {
    Z, groesse, schritt, zeichne, T_MIN, sprungTage, greif, bewege, los, rad, bandBei, rastFein,
    // The target stays fixed during the travel (Z.ziel or Z.spiel.bis). Fast repeated taps count on from the target, no step is lost.
    geh(t, hart) { Z.v = 0; t = Math.min(T_MAX, Math.max(T_MIN, t)); if (hart || ruhig()) { Z.spiel = null; Z.T = t; Z.ziel = null; } else if (Math.abs(t - Z.T) > 3 * TAG) { Z.ziel = null; Z.spiel = { von: Z.T, bis: t, p: Z.spiel && !Z.spiel.bahn ? 0.12 : 0, dauer: Math.min(2.2, 0.7 + Math.abs(t - Z.T) / TAG / 300) }; } else { const lief = Z.ziel != null && !Z.spiel; Z.spiel = null; Z.ziel = t; if (!lief) Z.zv = 0; Z.klick = true; } },
    zielT: () => Z.ziel ?? (Z.spiel && !Z.spiel.bahn ? Z.spiel.bis : null) ?? Z.T,
    mass: () => ({ oben, Rr, band, zeiger: zeig }),
    spiele(von, bis, dauer) { Z.ziel = null; Z.v = 0; Z.T = von; Z.spiel = { von, bis, p: 0, dauer }; },
    spieleBahn(bahn, dauer) { Z.ziel = null; Z.v = 0; Z.T = bahn(0); Z.spiel = { bahn, p: 0, dauer }; },
    halt() { Z.spiel = null; },
  };
}
