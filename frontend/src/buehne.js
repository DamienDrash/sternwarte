// The stage: the free field between the controls, measured from their real rectangles.
// Nothing here uses fixed sizes. Header (with its explanatory text), bar of views, line of sources, clock and time wheel are measured,
// and from them comes the field in which the figure of a view may stand. haupt.js measures again on resize, on changes of the
// visible area (visualViewport), on changed insets (env(safe-area-inset-*)) and when one of the parts changes its size.
const $ = (id) => document.getElementById(id);
const recht = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { l: r.left, t: r.top, r: r.right, b: r.bottom } : null; };

export function messeBuehne(ring, mobil, flach) {
  const W = innerWidth, H = innerHeight, rr = $("ring").getBoundingClientRect(), g = ring.mass();
  const kopf = recht($("kopf")) || { l: 0, t: 0, r: 0, b: 60 }, nav = recht($("ansichten")), quelle = recht($("qknopf")), uhr = recht($("uhrzeile")), werk = recht($("werk")), sonde = $("rand").getBoundingClientRect();
  // The time wheel: centre, radius and the highest point of its body on the screen; the reading pointer rises above it
  const rad = { cx: W / 2, y: rr.top + g.oben, cy: rr.top + g.oben + g.Rr, Rr: g.Rr, band: g.band, zeiger: rr.top + g.oben - g.zeiger };
  // The field of the figure. Upright, the bar, the sources and the clock lie below the figure and the bar is the limit. In landscape the bar lies at the top; clock and pointer limit it below.
  const tief = Math.min(rad.zeiger, uhr ? uhr.t : H, mobil && nav ? nav.t : H, mobil && quelle ? quelle.t : H);
  const frei = mobil ? { l: 0, t: kopf.b, r: W, b: tief } : flach ? { l: kopf.r, t: nav ? nav.b : 0, r: W - (parseFloat(getComputedStyle($("rand")).paddingRight) || 0), b: tief } : { l: 0, t: nav ? nav.b : 0, r: W, b: tief };
  if (frei.b < frei.t + 60) frei.b = frei.t + 60;   // never a field without height, even on a tiny screen
  // What lies below the figure and must not be touched
  const unten = (mobil ? [{ l: 0, r: W, t: frei.b, b: H }] : [uhr, quelle, werk]).filter((o) => o && o.t > H * 0.5);   // only what really lies at the bottom (in the flat window the tools are at the top)
  const M = { W, H, mobil, flach, kopf, nav, quelle, uhr, werk, rad, frei, unten, rand: { o: sonde.height - 0, l: sonde.width - 0 } };
  M.key = [W, H, mobil, flach, frei.r, kopf.r, kopf.b, nav && nav.t, nav && nav.b, uhr && uhr.t, quelle && quelle.t, rad.y, rad.Rr].map((v) => (typeof v === "number" ? Math.round(v) : v)).join("|");
  return M;
}
// Does a pixel lie in the field of the figure? (for checks)
export const imFeld = (M, x, y, luft = 0) => x >= M.frei.l - luft && x <= M.frei.r + luft && y >= M.frei.t - luft && y <= M.frei.b + luft;
