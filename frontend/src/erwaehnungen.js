// ERW: the view "Erwähnungen" (mentions; on a phone short "Echo").
// Picture: the galaxy up to the start of recording contracts to the hub. Around it lie the recorded days as rings,
// each repository as a lane of dust (one grain = one visitor, one bright point = one star). Each mention is a body that comes from outside,
// from the direction of its source, to the day on its lane. Light = measured rise. Tail = reach. Shape = verdict.
// List, single mention and influence per repository stand next to it as text and are tied to the picture.
// Text of strangers (titles, sources, repository names) enters this module's own elements through textContent, in its raw form; where the host expects HTML, in its escaped form.
import { TAG, T_MAX, FARBEN, css } from "./daten.js";
import { t, fmt, esc, sicher } from "./i18n.js";
import { baueErwDaten } from "./erw-daten.js";
import { baueKometen, zeichen, zeichenSvg, punktSvg } from "./erw-himmel.js";
import { ERW_STIL } from "./erw-stil.js";

const TAU = 6.2831853, klemm = (v, a, b) => Math.min(b, Math.max(a, v)), fr = (v) => v - Math.floor(v), tag = (t) => Math.floor(t / TAG);
const el = (name, cls, text) => { const e = document.createElement(name); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const knopf = (cls, text) => { const b = el("button", cls, text); b.type = "button"; return b; };
// Build text from parts: {t} text, {b} emphasised, {i} coloured dash, {br} line break. Never innerHTML.
const setze = (ziel, teile) => { ziel.textContent = ""; for (const p of teile) { if (p.b != null) ziel.append(el("b", "", p.b)); else if (p.i != null) { const i = el("i"); i.style.setProperty("--c", p.i); ziel.append(i); } else if (p.br) ziel.append(el("br")); else ziel.append(p.t); } return ziel; };
const klar = (teile) => teile.map((p) => p.b ?? p.t ?? (p.br ? " " : "")).join("");
// A sentence from the text file as parts: some are lists of parts already, the others plain text.
const tt = (key, ...a) => { const v = t(key, ...a); return Array.isArray(v) ? v : [{ t: v }]; };
// The verdict comes from the server. Here it only has an order, a word and a sign.
const FOLGE = ["clear", "shared", "early", "none", "no_baseline", "undated"], STUFE = { clear: "gestuetzt", shared: "wahrscheinlich", early: "offen" };
const U = (v) => { const u = t("erw.urteil"); return u[v] || u.undated; };
const ARTEN = ["github", "hackernews", "website", "x", "reddit", "youtube", "linkedin"];
// Labels in the sky do not wrap: a very long name is cut there. List and single mention show it whole.
const kappe = (s, n = 36) => { const z = [...String(s)]; return z.length > n ? z.slice(0, n - 1).join("") + "…" : String(s); };
// Choose the camera position so that an object of half width hw and half height hh fits the free area (as in ansichten.js)
function passe(W, H, fov, hw, hh, rand, mehr = 1.05) { const aw = Math.max(80, W - rand.l - rand.r), ah = Math.max(60, H - rand.t - rand.b), f = H / (2 * Math.tan((fov * Math.PI) / 360)); return { dist: f * Math.max(hw / (aw / 2), hh / (ah / 2)) * mehr, sx: (rand.l + aw / 2 - W / 2) / W, sy: (rand.t + ah / 2 - H / 2) / H, fov }; }

// Source of an entry: the same address (lists) or the same site with its channel counts as one source. The name is the raw form, for textContent.
function quelleVon(m) {
  let host = "", pfad = []; if (m.url) try { const u = new URL(m.url); host = u.hostname.replace(/^www\./, ""); pfad = u.pathname.split("/").filter(Boolean); } catch {}
  const art = t("quelle." + (ARTEN.includes(m.source) ? m.source : "website"));
  if (m.source === "github") return { key: m.url || m.id, name: m.rohName || String(m.rohTitel || "").split("/").pop() || host || art, art };
  const konto = m.author || (pfad[1] === "status" && pfad[0] !== "i" ? pfad[0] : "");   // of a post on X
  const teil = m.source === "reddit" ? pfad.slice(0, 2).join("/") : m.source === "x" ? (konto ? "@" + konto : "") : m.source === "youtube" ? pfad[0] || "" : "";
  return { key: m.url ? host + "/" + teil : m.id, name: m.rohName || (m.source === "website" ? host || art : art + (teil ? " · " + teil : "")), art };
}

export function baueErw(ctx) {
  const { D, S, himmel, ruhig } = ctx, E0 = D.ereignis, X = baueErwDaten(D), $ = (id) => document.getElementById(id);
  const Z = { modus: "liste", urteil: null, sort: "datum", wahl: null, hover: null, gross: false, filter: false };
  document.head.append(Object.assign(el("style"), { textContent: ERW_STIL }));
  const privat = (ri) => (D.repos[ri].privat ? " · " + t("haupt.privat") : ""), repoT = (ri) => D.repos[ri].kurzRoh + privat(ri);
  const reichWort = (m) => t("erw.reich." + (m.source === "github" ? "github" : m.source === "x" ? "x" : "punkte"), m.reach);
  const tagRoh = new Map((D.roh.releases || []).map((x) => [esc(x.tag), String(x.tag)]));   // raw tag of a release, found by its escaped form
  // Nothing is known for this moment: the search began later and no older entry is on record.
  const vorSuche = () => !!st && st.sucheAb != null && st.T < st.sucheAb && !E.length;

  // ---------- Geometry: hub, rings of the days, lanes of the repositories, places of the bodies, places of the sources ----------
  const RI = 26, RA = 100, RU = 113, RQ = 150, DREH = 0.8, kS = RI / D.radius(D.REC0);
  const Rz = (t) => (t >= D.REC0 ? RI + Math.min(1.03, (t - D.REC0) / Math.max(1, T_MAX - D.REC0)) * (RA - RI) : D.radius(t) * kS);
  const wl = (r, R) => (R >= RI ? D.winkel(r, RI / kS) + DREH * Math.log(R / RI) : D.winkel(r, R / kS));
  const bahn = (r, R, q = 0, y = 0) => { const w = wl(r, R) + q / Math.max(R, 8); return [R * Math.cos(w), y, R * Math.sin(w)]; };
  const rand = (T) => Rz(klemm(T, D.REC0, T_MAX)), ohneR = (T) => rand(T) + 13;
  const hb = D.repos.map((r) => { const l = D.bes[r.i].filter((v) => v != null); return 0.7 + 1.7 * 0.42 * Math.sqrt(l.reduce((a, b) => a + b, 0) / Math.max(1, l.length)); });
  const koepfe = new Map(), quellen = new Map();
  { const gesetzt = [];
    for (const r of D.repos) { const l = X.roh.filter((m) => m.ri === r.i), dat = l.filter((m) => m.published_at != null).sort((a, b) => a.published_at - b.published_at), und = l.filter((m) => m.published_at == null);
      dat.forEach((m, j) => { const R = Rz(m.published_at), innen = R < RI, ab = innen ? 3.4 : hb[r.i] + 4.6, schritt = innen ? 3.2 : 5.6, min = innen ? 4.4 : 7.4; let best = null, seite = 1;
        for (let k = 0; k < 5 && !best; k++) for (const s of (j + k) % 2 ? [-1, 1] : [1, -1]) { const p = bahn(r, R, s * (ab + k * schritt), 0.6); if (gesetzt.every((g) => Math.hypot(g[0] - p[0], g[2] - p[2]) >= min)) { best = p; seite = s; break; } }
        best = best || bahn(r, R, ab, 0.6); gesetzt.push(best); koepfe.set(m.id, { ziel: best, fuss: bahn(r, R), R, seite, r }); });
      und.forEach((m, j) => { const w = wl(r, RA) + 0.12 + (j - (und.length - 1) / 2) * 0.09, p = [RU * Math.cos(w), 0.6, RU * Math.sin(w)]; gesetzt.push(p); koepfe.set(m.id, { ziel: p, fuss: null, R: RU, seite: 1, r, undatiert: true, w }); }); }
    for (const m of X.roh) { const q = quelleVon(m); let e = quellen.get(q.key); if (!e) quellen.set(q.key, (e = { ...q, ids: [], sx: 0, sz: 0 })); e.ids.push(m.id); const p = koepfe.get(m.id).ziel, n = Math.hypot(p[0], p[2]) || 1; e.sx += p[0] / n; e.sz += p[2] / n; }
    const l = [...quellen.values()]; for (const e of l) { const p0 = koepfe.get(e.ids[0]).ziel; e.w = Math.hypot(e.sx, e.sz) > 0.35 * e.ids.length ? Math.atan2(e.sz, e.sx) : Math.atan2(p0[2], p0[0]) + 0.6; }
    // Move the sources apart, so that each has its own direction in the sky
    for (let lauf = 0; lauf < 40; lauf++) { l.sort((a, b) => a.w - b.w); for (let j = 0; j < l.length; j++) { const a = l[j], b = l[(j + 1) % l.length], dd = j === l.length - 1 ? b.w + TAU - a.w : b.w - a.w; if (dd < 0.3) { a.w -= (0.3 - dd) / 2; b.w += (0.3 - dd) / 2; } } }
    l.forEach((e, j) => { e.pos = [RQ * Math.cos(e.w), 30 + (j % 3) * 9, RQ * Math.sin(e.w)]; });
  }

  // ---------- State at the moment: entries, words, light, influence per repository ----------
  let st = null, E = [], nachId = new Map(), einflussJe = [], stSig = "";
  const datumKurz = (m, T) => (m.published_at == null ? t("erw.ohneDatum") : m.dated === "exact" && T - m.published_at < 2 * TAG ? `${fmt.wt(m.published_at)} ${fmt.uhr(m.published_at)}` : m.published_at < D.REC0 || T - m.published_at > 300 * TAG ? fmt.tag(m.published_at) : `${fmt.wt(m.published_at)} ${fmt.kurz(m.published_at)}`);
  // The words of one entry. Verdict and figures are the server's; nothing is judged here.
  function worte(m, T) {
    const v = m.verdict, s = m.stars, b = m.visitors;
    if (v === "undated" || m.published_at == null) return { teile: tt("erw.wUndatiert"), kurz: t("erw.ohneDatum") };
    if (v === "early") { const a = fmt.dauer(Math.max(0, T - m.published_at) / TAG); return { teile: tt("erw.wFrueh", a), kurz: t("erw.kFrueh", a) }; }
    if (v === "no_baseline") return { teile: tt("erw.wOhneVergleich"), kurz: t("erw.kOhneVergleich") };
    const plus = []; if (s && s.clear) plus.push(t("erw.plusSterne", s.extra)); if (b && b.clear) plus.push(t("erw.plusBesucher", b.extra));
    if ((v !== "clear" && v !== "shared") || !plus.length) return { teile: tt("erw.wKein", b && b.extra >= 10 ? b.extra : null), kurz: t("erw.kKein") };
    const tage = Math.max(s && s.clear ? s.days : 0, b && b.clear ? b.days : 0);
    return { teile: tt("erw.wAnstieg", plus, tage, v === "shared" ? "shared" : !(s && s.clear) && s ? "sterne" : !(b && b.clear) && b ? "besucher" : "", m.also), kurz: plus.join(", ") };
  }
  function berechne(T) {
    if (st && st.T === T) return; st = X.stand(T);
    E = st.liste.map((m) => { const q = quelleVon(m), k = koepfe.get(m.id), w = worte(m, T), hell = m.verdict === "clear" || m.verdict === "shared";
      const licht = hell ? klemm(Math.sqrt((m.stars && m.stars.clear ? Math.max(0, m.stars.extra) : 0) / 6 + (m.visitors && m.visitors.clear ? Math.max(0, m.visitors.extra) : 0) / 95), 0.5, 1.9) : 0;
      return { id: m.id, m, q, k, repoT: repoT(m.ri), quelle: quellen.get(q.key), worte: w.teile, kurz: w.kurz, licht, weich: m.verdict === "shared", datum: datumKurz(m, T), anteil: m.published_at != null ? klemm((T - m.published_at) / (2 * TAG), 0, 1) : 0 }; });
    nachId = new Map(E.map((e) => [e.id, e])); if (Z.wahl && !nachId.has(Z.wahl)) Z.wahl = null;
    // Influence per repository: each star and each day of visitors is counted once at most, even if several mentions claim it
    einflussJe = D.repos.map((r) => { const erw = E.filter((e) => e.m.ri === r.i), stark = erw.filter((e) => e.licht > 0), cs = stark.filter((e) => e.m.stars && e.m.stars.clear), cv = stark.filter((e) => e.m.visitors && e.m.visitors.clear);
      const neu = r.sterne.filter((s) => s.t >= D.REC0 && s.t <= T), punkte = neu.map((s) => { const d = tag(s.t), an = cs.filter((e) => d >= tag(e.m.published_at) && d <= tag(e.m.published_at) + 6); return !an.length ? 0 : an.length === 1 && an[0].m.verdict === "clear" ? 1 : 2; });
      // The days come from the series the server judged with (index 7 = day of the publication); only without it from the page's own days. An unknown day counts nothing.
      const tage = new Map(); for (const e of cv.sort((a, b) => a.m.published_at - b.m.published_at)) { const d0 = tag(e.m.published_at) - tag(D.REC0), reihe = e.m.reihen && e.m.reihen.besucher; for (let d = d0; d <= d0 + 6; d++) { const v = reihe ? reihe[7 + d - d0] : d >= 0 && d < D.RECN && d <= st.bekanntBis ? D.bes[r.i][d] : null; if (v == null) continue; const x = tages(tage, d, e.m.visitors.before_per_day); x.v = v; x.n++; x.gem = x.gem || e.m.verdict === "shared"; } }
      let bes = 0, doppelt = false, gem = false; for (const x of tage.values()) { bes += x.v - x.basis; if (x.n > 1) doppelt = true; if (x.gem) gem = true; }
      return { r, erw, neu: neu.length, punkte, einzeln: punkte.filter((p) => p === 1).length, geteilt: punkte.filter((p) => p === 2).length, rest: punkte.filter((p) => p === 0).length, bes: Math.round(bes), besN: cv.length, besRoh: cv.reduce((a, e) => a + e.m.visitors.extra, 0), doppelt, gem, cs }; });
    stSig = E.map((e) => e.id + e.m.verdict + e.kurz + e.datum + (e.m.visitors_sent_14d ?? "")).join("|") + "#" + st.bekanntBis + "#" + einflussJe.map((x) => x.neu).join(",");
  }
  const tages = (karte, d, basis) => { let x = karte.get(d); if (!x) karte.set(d, (x = { basis, n: 0, gem: false })); return x; };
  const passt = (e) => (S.repo < 0 || e.m.ri === S.repo) && (!Z.urteil || e.m.verdict === Z.urteil);
  function geordnet() { const l = E.filter(passt);
    if (Z.sort === "wirkung") l.sort((a, b) => FOLGE.indexOf(a.m.verdict) - FOLGE.indexOf(b.m.verdict) || b.licht - a.licht || (b.m.published_at || 0) - (a.m.published_at || 0));
    else l.sort((a, b) => (a.m.published_at == null) - (b.m.published_at == null) || (b.m.published_at || 0) - (a.m.published_at || 0) || a.m.ri - b.m.ri);
    return l; }
  function fazit() {
    if (!st) return [];
    if (vorSuche()) return tt("erw.fazitVor", fmt.tag(st.sucheAb));
    if (!E.length) return tt(X.roh.length ? "erw.fazitNichtsDann" : "erw.fazitNichts");
    const l = E.filter((e) => S.repo < 0 || e.m.ri === S.repo); if (!l.length) return tt("erw.fazitRepoLeer");
    if (!l.some((e) => e.m.verdict === "clear" || e.m.verdict === "shared" || e.m.verdict === "none")) return tt("erw.fazitKeinVergleich");
    const kl = l.filter((e) => e.m.verdict === "clear").sort((a, b) => b.licht - a.licht), get = l.filter((e) => e.m.verdict === "shared").length, nix = l.filter((e) => e.m.verdict === "none");
    const nenn = (e) => [{ b: e.q.name }, ...(S.repo < 0 && !hoch ? [{ t: t("erw.bei", e.repoT) }] : [])], zwei = !hoch && kl.length > 1;
    const aus = kl.length ? tt("erw.fazitKlar", nenn(kl[0]), zwei ? nenn(kl[1]) : null, kl.length - (zwei ? 2 : 1), hoch) : tt("erw.fazitKeinKlar", get > 0, hoch);
    if (hoch) return aus;
    if (get) aus.push({ t: " " }, ...tt("erw.fazitGeteilt", get, kl.length > 0));
    if (nix.length) { const reich = (e) => (e && e.m.reach >= 1000 ? reichWort(e.m) : null), gr = nix.filter((e) => e.m.reach).sort((a, b) => b.m.reach - a.m.reach)[0];
      aus.push({ t: " " }, ...(nix.length === 1 ? tt("erw.fazitOhne1", nix[0].q.name, reich(nix[0])) : tt("erw.fazitOhneN", nix.length, reich(gr) ? gr.q.name : null, reich(gr)))); }
    return aus;
  }

  // ---------- Surface: left column (sentences, signs), right column (list, single one, per repository), layer in the sky ----------
  const tafel = el("section"), links = el("aside"), svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), schrift = el("div");
  tafel.id = "erw"; tafel.setAttribute("aria-label", t("haupt.ansicht").erw); links.id = "erw-links"; links.setAttribute("aria-label", t("erw.links")); svg.id = "erw-himmel"; svg.setAttribute("aria-hidden", "true"); schrift.id = "erw-schrift"; schrift.setAttribute("aria-hidden", "true");
  const decke = el("div"); decke.id = "erw-decke"; decke.setAttribute("aria-hidden", "true"); const dR = el("div", "r"), dO = el("div", "o"), dU = el("div", "u"); decke.append(dR, dO, dU);
  $("jahr").after(svg, schrift, decke); /* above the sky, below head, bar, clock and wheel */ $("ansichten").after(tafel); $("anker").after(links);
  // Path from the jump to its mentions: a line of text below the button of the jump, only if there is a jump and Sternwarte already knows its mentions at this moment.
  // A mention belongs to a candidate when it names the repository of the jump under the candidate's address.
  const kandVon = (m) => (E0.da && m.url && m.ri === E0.repo ? E0.kand.find((k) => sicher(k.url) === m.url) || null : null);
  const kandErw = E0.da ? E0.kand.map((k) => [k.id, X.roh.find((m) => kandVon(m) === k)]).filter((x) => x[1]) : [];
  const kandId = (kid, T) => { const da = kandErw.filter((x) => x[1].gefunden <= T), x = da.find((y) => y[0] === kid) || da[0]; return x ? x[1].id : null; };
  const weiter = E0.da ? knopf("", "") : null; let weiterN = 0;
  if (weiter) { weiter.id = "erw-weiter"; weiter.hidden = true; $("anker").append(weiter);
    weiter.addEventListener("click", () => { Z.wahl = kandId(S.kandidat, ctx.ring.Z.T); Z.modus = "liste"; Z.urteil = null; S.ansicht = "erw"; S.stern = null; domSig = ""; ctx.zeige(); }); }
  const zumEreignis = (m) => { const k = kandVon(m); S.ansicht = "himmel"; S.nah = true; S.stern = null; S.repo = -1; if (k) S.kandidat = k.id; Z.wahl = null; ctx.zeige(); };
  const amEreignis = (m) => E0.da && m.ri === E0.repo && m.published_at != null && !!st && !!E0.lage(st.T) && tag(E0.tag) - tag(m.published_at) >= 0 && tag(E0.tag) - tag(m.published_at) <= 6;
  const kopfZeile = el("div", "erw-kopf"), filterBlock = el("div", "erw-filter"), lauf = el("div", "erw-lauf"); filterBlock.hidden = true; lauf.tabIndex = -1; tafel.append(kopfZeile, lauf);
  const gKoerper = new Map(); const weg = document.createElementNS(svg.namespaceURI, "path"); weg.setAttribute("class", "weg"); svg.append(weg);
  for (const m of X.roh) { const g = document.createElementNS(svg.namespaceURI, "g"); g.setAttribute("class", "k"); g.style.display = "none"; svg.append(g); gKoerper.set(m.id, { g, sig: "" }); }
  const K = himmel ? baueKometen(himmel, Math.max(1, X.roh.length)) : null;

  function kurve(e, w, h, gross) {
    const m = e.m, c = m.curve; if (!c) return `<svg class="kurve" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect class="leer" x=".5" y="3.5" width="${w - 1}" height="${h - 7}"/></svg>`;
    const v = c.values, max = Math.max(1, ...v.map((x) => x || 0)), x = (j) => 2 + (j * (w - 4)) / 14, y = (val) => h - 2 - (val / max) * (h - (gross ? 20 : 5)), mittel = (c.of === "visitors" ? m.visitors : m.stars);
    let s = `<line class="grund" x1="0" y1="${h - 1.5}" x2="${w}" y2="${h - 1.5}"/>`;
    const lv = v.slice(0, 7).filter((q) => q != null).length; if (lv < 4) s += `<rect class="leer" x=".5" y="${gross ? 12.5 : 2.5}" width="${(x(6.5) - 1).toFixed(1)}" height="${h - (gross ? 16 : 6)}"/>`;
    if (mittel) s += `<line class="mittel" x1="0" y1="${y(mittel.before_per_day).toFixed(1)}" x2="${w}" y2="${y(mittel.before_per_day).toFixed(1)}"/>`;
    s += `<line class="tag" x1="${x(7)}" y1="${gross ? 10 : 0}" x2="${x(7)}" y2="${h - 1}"/>`;
    if (c.of === "stars") { const bw = Math.max(2, (w - 4) / 15 - 2); v.forEach((q, j) => { if (q) s += `<rect class="${j < 7 ? "bv" : "bn"}" x="${(x(j) - bw / 2).toFixed(1)}" y="${y(q).toFixed(1)}" width="${bw.toFixed(1)}" height="${(h - 2 - y(q)).toFixed(1)}"/>`; }); }
    else for (const [a, b, cls] of [[0, 7, "v"], [7, 14, "n"]]) { let d = "", zug = false; for (let j = a; j <= b; j++) { if (v[j] == null) { zug = false; continue; } d += `${zug ? "L" : "M"}${x(j).toFixed(1)},${y(v[j]).toFixed(1)}`; zug = true; } if (d) s += `<path class="${cls}" d="${d}"/>`; }
    if (gross) { const t0 = tag(m.published_at) * TAG; s += `<text x="0" y="9">${fmt.kurz(t0 - 7 * TAG)}</text><text class="h" x="${x(7)}" y="9" text-anchor="middle">${fmt.kurz(t0)}</text><text x="${w}" y="9" text-anchor="end">${fmt.kurz(t0 + 7 * TAG)}</text>`;
      // Stars as points above their day, other events as notches on the base line
      if (c.of === "visitors" && m.reihen && m.reihen.sterne) m.reihen.sterne.forEach((q, j) => { for (let n = 0; n < Math.min(q || 0, 9); n++) s += `<circle class="bn" cx="${x(j).toFixed(1)}" cy="${(h - 6 - n * 5).toFixed(1)}" r="1.7"/>`; });
      for (const a of andere(e)) { const j = tag(a.t) - tag(m.published_at) + 7, xx = x(j); s += `<path class="kerbe" d="M${(xx - 4).toFixed(1)},${h + 2}L${xx.toFixed(1)},${h + 8}L${(xx + 4).toFixed(1)},${h + 2}"/>`; } }
    return `<svg class="kurve" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
  }
  // Other events of the same repository from 3 days before to 6 days after: other mentions and releases, as far as known at this moment
  function andere(e) { const m = e.m; if (m.published_at == null) return []; const d0 = tag(m.published_at), nah = (t) => tag(t) - d0 >= -3 && tag(t) - d0 <= 6;
    return [...E.filter((x) => x.m.ri === m.ri && x.id !== e.id && x.m.published_at != null && nah(x.m.published_at)).map((x) => ({ t: x.m.published_at, e: x, name: x.q.name })), ...st.releases.filter((x) => x.repo === m.repo && nah(x.t)).map((x) => ({ t: x.t, name: t("erw.release", tagRoh.get(x.name) || "") }))].sort((a, b) => a.t - b.t); }

  function zeichneZeichen(ziel) { const ul = el("ul", "erw-zeichen"); for (const v of FOLGE) { const u = U(v), n = E.filter((e) => (S.repo < 0 || e.m.ri === S.repo) && e.m.verdict === v).length, b = knopf(n ? "" : "leer"); b.dataset.urteil = v; b.setAttribute("aria-pressed", String(Z.urteil === v)); b.title = u.lang + ": " + u.warum; b.setAttribute("aria-label", t("erw.zeichenAria", u.wort, n, u.lang)); b.insertAdjacentHTML("beforeend", zeichenSvg(v)); b.append(el("b", "", u.wort), el("span", "", String(n))); const li = el("li"); li.append(b); ul.append(li); } ziel.append(ul); }
  function zeile(e) { const b = knopf("erw-z" + (passt(e) ? "" : " fern")), m = e.m; b.dataset.id = e.id;
    b.insertAdjacentHTML("beforeend", zeichenSvg(m.verdict, e.anteil).replace("<svg", '<svg class="z"'));
    const n = el("span", "n"), r = el("span", "r"), i = el("i"); i.style.setProperty("--c", css(FARBEN[m.ri])); r.append(i, e.repoT); const nb = el("b", "", e.q.name); nb.dir = "auto"; n.append(nb, r);
    b.append(n, el("span", "d", e.datum), setze(el("span", "w"), e.worte)); b.insertAdjacentHTML("beforeend", kurve(e, 92, 26));
    b.setAttribute("aria-label", `${e.q.name}, ${e.repoT}, ${e.datum}. ${U(m.verdict).lang}. ${klar(e.worte)}`); return b; }
  function gruppe(e) { const m = e.m; if (Z.sort === "wirkung") return U(m.verdict).lang; if (m.published_at == null) return t("erw.gruppeOhne"); if (m.published_at < D.REC0) return t("erw.gruppeVor"); return fmt.monat(m.published_at); }

  let domSig = "", eng = false, hoch = false, satzUnten = false, ohneHimmel = false;   // satzUnten: in a flat window (phone, landscape) the summary sentence follows the list, so that a whole entry stands at the top.   // ohneHimmel: Safari landscape (up to 350 px high). The sky is left out there on purpose, the area belongs to the list.
  function male() {
    const sig = [Z.modus, Z.urteil, Z.sort, Z.wahl, S.repo, Z.filter, Z.gross, eng, hoch, ohneHimmel, satzUnten, stSig].join("§"); if (sig === domSig) return;
    const gleich = domSig.split("§").slice(0, 4).join() === sig.split("§").slice(0, 4).join(), roll = lauf.scrollTop, fokus = document.activeElement && tafel.contains(document.activeElement) ? document.activeElement.dataset.id || document.activeElement.dataset.f : null; domSig = sig;
    const liste = geordnet(), sel = Z.wahl && nachId.get(Z.wahl);
    // left column
    links.textContent = ""; if (!eng) { zeichneZeichen(links); links.append(el("p", "erw-lies", t("erw.lies"))); }
    // head line of the column
    kopfZeile.textContent = ""; lauf.textContent = "";
    if (sel) { const z = knopf("rueck", t("erw.zurListe")); z.dataset.f = "liste"; const i = liste.indexOf(sel), v = knopf("pfeil auf", ""), n = knopf("pfeil ab", ""); v.append(el("span", "", t("erw.vorige"))); n.append(el("span", "", t("erw.naechste"))); v.setAttribute("aria-label", t("erw.vorigeLang")); n.setAttribute("aria-label", t("erw.naechsteLang")); v.dataset.f = "vor"; n.dataset.f = "nach"; v.disabled = i <= 0; n.disabled = i < 0 || i >= liste.length - 1; v.style.opacity = v.disabled ? 0.4 : 1; n.style.opacity = n.disabled ? 0.4 : 1;
      kopfZeile.append(z, el("span", "weit"), v, n); }
    else { for (const [k, name, n] of [["liste", t("erw.liste"), liste.length], ["repos", t("erw.jeRepo"), null]]) { const b = knopf("", name); b.dataset.f = "modus-" + k; b.setAttribute("aria-pressed", String(Z.modus === k)); if (n != null) b.append(el("i", "", String(n))); kopfZeile.append(b); }
      kopfZeile.append(el("span", "weit"));
      const akt = [S.repo >= 0 ? repoT(S.repo) : null, Z.urteil ? U(Z.urteil).wort : null, Z.sort === "wirkung" ? t("erw.nachWirkung") : null].filter(Boolean), f = knopf("klapp", hoch ? t("erw.filter", akt.length) : akt.length ? akt.join(" · ") : t("erw.filtern")); f.dataset.f = "filter"; f.setAttribute("aria-expanded", String(Z.filter)); kopfZeile.append(f); }
    if (hoch) { const g = knopf("klapp", Z.gross ? t("erw.himmelGroesser") : t("erw.listeGroesser")); g.dataset.f = "gross"; g.setAttribute("aria-expanded", String(Z.gross)); kopfZeile.append(g); }
    // filter and sorting
    filterBlock.textContent = ""; filterBlock.hidden = !Z.filter || !!sel;
    if (!filterBlock.hidden) { const reihe = (titel, wahl) => { const w = el("div", "wahl"); for (const [f, text, an, farbe, zeich] of wahl) { const b = knopf("", ""); if (zeich) b.insertAdjacentHTML("beforeend", zeichenSvg(zeich).replace("<svg", '<svg style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;overflow:visible"')); if (farbe) { const i = el("i"); i.style.setProperty("--c", farbe); b.append(i); } b.append(text); b.dataset.f = f; b.setAttribute("aria-pressed", String(an)); w.append(b); } filterBlock.append(el("h3", "", titel), w); };
      reihe(t("erw.fRepo"), [["repo--1", t("erw.fAlle"), S.repo < 0], ...D.repos.filter((r) => r.start <= st.T).map((r) => ["repo-" + r.i, repoT(r.i), S.repo === r.i, css(FARBEN[r.i])])]);
      if (eng) reihe(t("erw.fWirkung"), [["urteil-", t("erw.fJede"), !Z.urteil], ...FOLGE.map((v) => ["urteil-" + v, U(v).wort, Z.urteil === v, null, v])]);
      reihe(t("erw.fSort"), [["sort-datum", t("erw.fDatum"), Z.sort === "datum"], ["sort-wirkung", t("erw.fNachWirkung"), Z.sort === "wirkung"]]); }
    // content
    if (!filterBlock.hidden) lauf.append(filterBlock);
    if (sel) maleEinzeln(sel); else if (Z.modus === "repos") maleRepos(); else {
      if (!satzUnten && (!hoch || Z.gross || fazitPasst)) lauf.append(setze(el("p", "fazit erw-summe"), fazit()));   // on a phone the sentence stands in the basic state only if two whole entries and enough sky fit next to it (ordne decides)
      if (!liste.length) lauf.append(el("p", "erw-leer", vorSuche() ? t("erw.leerVor", fmt.tag(st.sucheAb)) : E.length ? t("erw.leerFilter") : st.sucheAb == null ? `${satzUnten || (hoch && !Z.gross && !fazitPasst) ? t("erw.fazitNichts") + " " : ""}${t("erw.leerSeitUnbekannt")}` : t("erw.leerNichts")));
      const ol = el("ol", "erw-liste"); let g = null; for (const e of liste) { const name = gruppe(e); if (name !== g) { g = name; if (!hoch && !ohneHimmel) ol.append(el("li", "erw-gruppe", name)); } const li = el("li"); li.append(zeile(e)); ol.append(li); } lauf.append(ol);
      if (satzUnten && liste.length) lauf.append(setze(el("p", "fazit erw-summe"), fazit())); }   // in landscape a whole entry comes first, the summary sentence follows at the end of the list
    lauf.scrollTop = gleich ? roll : 0;
    if (fokus) { const f = tafel.querySelector(`[data-id="${fokus}"],[data-f="${fokus}"]`); if (f) f.focus({ preventScroll: true }); }
  }
  function maleEinzeln(e) {
    const m = e.m, d = el("article", "erw-d"), u = U(m.verdict); d.setAttribute("aria-label", t("erw.artikel", e.q.name, e.repoT));
    const ur = el("p", "urteil"); ur.insertAdjacentHTML("beforeend", zeichenSvg(m.verdict, e.anteil)); const uw = el("u", STUFE[m.verdict] ? "st-" + STUFE[m.verdict] : "", u.lang); uw.style.textDecoration = "none"; ur.append(uw); d.append(ur);
    const h = el("h2", "", e.q.name); h.tabIndex = -1; h.dir = "auto"; h.style.overflowWrap = "anywhere"; d.append(h);
    // The time of day is shown only where the source named the moment. The time Sternwarte found the entry is not printed.
    const wann = m.published_at == null ? t("erw.woUnbekannt") : m.dated === "exact" ? t("erw.woAm", fmt.wt(m.published_at), fmt.tag(m.published_at), fmt.uhr(m.published_at), t("zeit.utc")) : m.dated === "seen" ? t("erw.woGesehen", fmt.wt(m.published_at), fmt.tag(m.published_at)) : t("erw.woTag", fmt.wt(m.published_at), fmt.tag(m.published_at));
    d.append(setze(el("p", "wo"), t("erw.wo", { i: css(FARBEN[m.ri]) }, e.repoT, wann)));
    // The title is text of a stranger: raw form as a text node, in its own direction of writing, a link only with a checked address.
    const ti = el("p", "titel", [e.q.art, m.reach != null ? reichWort(m) : null, m.comments ? t("erw.kommentare", m.comments) : null].filter(Boolean).join(" · ")); ti.style.overflowWrap = "anywhere";
    if (m.rohTitel) { const bdi = el("bdi", "", m.rohTitel); let ziel = bdi; if (m.url) { ziel = el("a"); ziel.href = m.url; ziel.target = "_blank"; ziel.rel = "noopener noreferrer"; ziel.style.color = "inherit"; ziel.append(bdi); } ti.append(" · " + t("erw.zitatAuf"), ziel, t("erw.zitatZu")); }
    d.append(ti);
    d.append(setze(el("p", "satz"), e.worte));
    // before and after, per day
    if (m.published_at != null) { d.append(el("h3", "", t("erw.hWoche"))); const dl = el("dl", "erw-mass");
      const ohneB = m.verdict === "early" ? t("erw.wUnterwegs") : D.besBis < 0 ? t("erw.wNichts") : m.published_at < D.REC0 + (D.besVon + 4) * TAG ? t("erw.wVor", fmt.tag(D.REC0 + D.besVon * TAG)) : t("erw.wWenige");
      for (const [name, x, warum] of [[t("erw.besucherJeTag"), m.visitors, ohneB], [t("erw.sterneJeTag"), m.stars, m.verdict === "early" ? t("erw.wZweiTage") : t("erw.wWenige")]]) { const dd = el("dd"); dl.append(el("dt", "", name));
        if (!x) { dd.className = "unb"; dd.append(el("u", "", t("erw.unbekannt")), " " + warum); }
        else { dd.append(el("span", "zf", fmt.komma(x.before_per_day)), el("span", "pf"), el("span", "zf", fmt.komma(x.after_per_day))); const em = el("em"); setze(em, t("erw.mass", `${x.extra > 0 ? "+" : x.extra < 0 ? "−" : "±"}${fmt.zahl(Math.abs(x.extra))}`, x.days, x.clear)); dd.append(em); }
        dl.append(dd); }
      d.append(dl); const kw = Math.max(240, Math.min(430, lauf.clientWidth - 14)); const kv = el("div"); kv.style.margin = "18px 0 12px"; kv.insertAdjacentHTML("beforeend", kurve(e, kw, 78, true)); d.append(kv);
      if (m.curve) d.append(el("p", "nah", t("erw.kurveText", m.curve.of === "visitors", andere(e).length > 0, m.curve.values.slice(0, 7).filter((q) => q != null).length < 4))); }
    const and = andere(e); if (m.published_at != null) { d.append(el("h3", "", t("erw.hNah"))); const ul = el("ul");
      // The server counts the other events for its verdict; the list here names those known in the page. Where it is empty, the count is said.
      if (!and.length) ul.append(el("li", "", m.also > 0 ? t("erw.nahZaehlt", m.also) : t("erw.nahKein")));
      for (const a of and) { const li = el("li"); li.append(`${fmt.wt(a.t)} ${fmt.kurz(a.t)} · `); if (a.e) { const b = knopf("", a.name); b.dataset.id = a.e.id; li.append(b, ` · ${U(a.e.m.verdict).wort}`); } else li.append(el("b", "", a.name)); ul.append(li); } d.append(ul); }
    // what cannot be measured
    d.append(el("h3", "", t("erw.hNicht"))); const nm = el("ul"), sagt = (text) => nm.append(el("li", "", text));
    if (m.visitors_sent_14d != null) sagt(t("erw.nSchickte", e.q.name, m.visitors_sent_14d, e.repoT)); else sagt(t("erw.nVonDort"));
    if (m.reach == null) sagt(t("erw.nReichweite")); if (m.dated === "seen") sagt(t("erw.nEntstand"));
    // Still on its way: the last day the server's series knows, as long as the week after is not over.
    { const rb = m.reihen && m.reihen.besucher; let letzter = -1; if (rb) rb.forEach((q, j) => { if (q != null) letzter = j; });
      if (m.published_at != null && letzter >= 0 && letzter < 13 && st.T - m.published_at < 9 * TAG) sagt(t("erw.nUnterwegs", fmt.kurz((tag(m.published_at) + letzter - 7) * TAG))); }
    sagt(t("erw.nWer")); d.append(nm);
    if (amEreignis(m)) { const lage = E0.lage(st.T), b = knopf("weg", t("erw.zumEreignis", lage.neu, fmt.kurz(E0.tag))); b.dataset.f = "ereignis"; d.append(b); }
    if (m.url) { const vw = el("p", "verweis"), sp = el("span"), a = el("a", "", m.url); a.href = m.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.style.color = "inherit"; a.style.textDecoration = "none"; sp.append(a); vw.append(t("erw.quelleZeile"), sp); d.append(vw); }
    d.append(el("p", "nah", `${u.warum} ${t("erw.naehe")}`));
    lauf.append(d);
  }
  function maleRepos() {
    const alle = einflussJe.filter((x) => x.r.start <= st.T).sort((a, b) => b.einzeln + b.geteilt - a.einzeln - a.geteilt || b.bes - a.bes || b.neu - a.neu), sum = (k) => alle.reduce((a, x) => a + x[k], 0), kopf = el("div", "erw-summe"), seit = fmt.tag(D.REC0);
    if (vorSuche()) { lauf.append(el("p", "erw-leer", t("erw.reposVor", fmt.tag(st.sucheAb)))); return; }
    if (!alle.length) { lauf.append(el("p", "erw-leer", t("haupt.keinRepo"))); return; }
    setze(kopf, t("erw.reposSumme", sum("neu"), seit, alle.length, sum("einzeln"), sum("geteilt"), sum("rest")));
    const leg = el("div", "leg"); for (const [a, text] of [[1, t("erw.leg1")], [2, t("erw.leg2")], [0, t("erw.leg0")]]) { const s = el("span"); s.insertAdjacentHTML("beforeend", punktSvg(a)); s.append(text); leg.append(s); } kopf.append(leg); lauf.append(kopf);
    for (const x of alle) { const b = knopf("erw-u" + (S.repo >= 0 && S.repo !== x.r.i ? " fern" : "")); b.dataset.f = "repo-" + x.r.i; b.dataset.liste = "1";
      const h = el("h3"), i = el("i"); i.style.setProperty("--c", css(FARBEN[x.r.i])); h.append(i, repoT(x.r.i), el("em", "", t("erw.nErw", x.erw.length))); b.append(h);
      const p = el("div", "punkte"); p.insertAdjacentHTML("beforeend", [...x.punkte].sort((a, c) => (c === 1) - (a === 1) || c - a).map(punktSvg).join("")); b.append(p);
      let s = tt("erw.jeNeu", x.neu);
      if (!x.neu) s = tt("erw.jeKeinStern", seit);
      else if (!x.einzeln && !x.geteilt) s.push({ t: x.erw.length ? t("erw.jeKeinerNach") : t("erw.jeKeineErw") });
      else { const l = [], eins = x.cs.find((e) => e.m.verdict === "clear") || x.cs[0]; if (x.einzeln && eins) l.push(t("erw.jeEinzeln", x.einzeln, eins.q.name)); if (x.geteilt) { const q = [...new Set(x.cs.map((e) => e.q.name))]; l.push(t("erw.jeGeteilt", x.geteilt, q.slice(0, 3), Math.max(0, q.length - 3), Math.max(0, ...x.cs.map((e) => e.m.also || 0)))); } if (x.rest) l.push(t("erw.jeRest", x.rest)); s.push({ t: l.join(" ") }); }
      b.append(setze(el("p"), s));
      const v = x.besN ? [...tt("erw.besPlus", Math.max(0, x.bes), x.besN), ...(x.doppelt ? [{ t: t("erw.besEinzeln", x.besRoh) }] : []), ...(x.gem ? [{ t: t("erw.besGemischt") }] : [])] : tt(x.erw.length ? "erw.besKein" : "erw.besOhne");
      b.append(setze(el("p"), v)); lauf.append(b); }
  }

  // ---------- Operating the columns ----------
  const neu = () => { domSig = ""; ctx.zeige(); };
  function waehle(id, fokus) { Z.wahl = id; Z.hover = null; neu(); if (fokus) { const h = id ? lauf.querySelector("h2") : lauf.querySelector(".erw-z"); if (h) h.focus({ preventScroll: true }); } }
  function schritt(v) { const l = geordnet(); if (!l.length) return; const i = Z.wahl ? l.findIndex((e) => e.id === Z.wahl) : v > 0 ? -1 : l.length; waehle(l[klemm(i + v, 0, l.length - 1)].id, tafel.contains(document.activeElement)); }
  function klick(ev) { const b = ev.target.closest("button"); if (!b) return; ctx.weck();
    if (b.dataset.id) return waehle(b.dataset.id, true);
    if (b.dataset.urteil) { Z.urteil = Z.urteil === b.dataset.urteil ? null : b.dataset.urteil; Z.modus = "liste"; Z.wahl = null; return neu(); }
    const f = b.dataset.f; if (!f) return;
    if (f === "ereignis") { const e = Z.wahl && nachId.get(Z.wahl); if (e) zumEreignis(e.m); return; }
    if (f === "liste") { const alt = Z.wahl; waehle(null); const z = alt && tafel.querySelector(`[data-id="${alt}"]`); if (z) { z.focus({ preventScroll: true }); z.scrollIntoView({ block: "nearest" }); } }
    else if (f === "vor" || f === "nach") schritt(f === "vor" ? -1 : 1);
    else if (f.startsWith("modus-")) { Z.modus = f.slice(6); neu(); }
    else if (f === "filter") { Z.filter = !Z.filter; domSig = ""; male(); }
    else if (f === "gross") { Z.gross = !Z.gross; neu(); }
    else if (f.startsWith("repo-")) { const i = +f.slice(5); if (b.dataset.liste) Z.modus = "liste"; Z.wahl = null; ctx.setzeRepo(S.repo === i && !b.dataset.liste ? -1 : i); }
    else if (f.startsWith("urteil-")) { Z.urteil = f.slice(7) || null; neu(); }
    else if (f.startsWith("sort-")) { Z.sort = f.slice(5); neu(); } }
  tafel.addEventListener("click", klick); links.addEventListener("click", klick);
  // Highlighting on hover only with the mouse (and on keyboard focus). A finger that pushes the list highlights nothing.
  // If two fingers lie on the list, letting go opens no entry.
  let mehrFinger = 0; const finger = new Set(), fAb = (ev) => { finger.delete(ev.pointerId); };
  tafel.addEventListener("pointerdown", (ev) => { if (ev.pointerType !== "touch") return; finger.add(ev.pointerId); if (finger.size > 1) mehrFinger = performance.now(); }, true); for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (ev) => { if (finger.size > 1) mehrFinger = performance.now(); fAb(ev); }, true);
  tafel.addEventListener("click", (ev) => { if (performance.now() - mehrFinger < 600) { ev.stopPropagation(); ev.preventDefault(); } }, true);
  const ueber = (ev) => { if (ev.type === "pointerover" && ev.pointerType !== "mouse") return; const b = ev.target.closest && ev.target.closest(".erw-z"); const id = b ? b.dataset.id : null; if (id !== Z.hover) { Z.hover = id; ctx.weck(); } };
  lauf.addEventListener("pointerover", ueber); lauf.addEventListener("focusin", ueber); lauf.addEventListener("pointerleave", () => { if (Z.hover) { Z.hover = null; ctx.weck(); } }); lauf.addEventListener("focusout", () => { if (Z.hover) { Z.hover = null; ctx.weck(); } });
  // Keyboard in the column: arrows go from row to row, in the single mention to the previous and next one
  tafel.addEventListener("keydown", (ev) => { if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp" && ev.key !== "Home" && ev.key !== "End") return; const l = [...lauf.querySelectorAll(".erw-z,.erw-u")]; if (Z.wahl) { if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { schritt(ev.key === "ArrowUp" ? -1 : 1); ev.preventDefault(); ev.stopPropagation(); } return; } if (!l.length) return;
    const i = l.indexOf(document.activeElement), j = ev.key === "Home" ? 0 : ev.key === "End" ? l.length - 1 : klemm(i + (ev.key === "ArrowUp" ? -1 : 1), 0, l.length - 1); l[j].focus(); ev.preventDefault(); ev.stopPropagation(); });

  // ---------- Stage: measured from the real rectangles of head, bar, clock, line of sources and wheel ----------
  let B = { l: 0, t: 0, r: 1, b: 1, W: 1, H: 1 }, ordSig = "", belegtFest = [], flach = false;
  const px = (v) => Math.round(v) + "px", setzeRecht = (e, l, t, r, b) => Object.assign(e.style, { left: px(l), top: px(t), width: px(Math.max(0, r - l)), height: px(Math.max(0, b - t)) });
  let fazitPasst = false;
  const bedarfSig = () => { const zl = lauf.querySelectorAll(".erw-z"), z2 = zl[1] || zl[0]; return z2 ? z2.offsetTop + z2.offsetHeight : 0; };
  function ordne() {
    const M = ctx.buehne(); if (!M) return false; const W = M.W, H = M.H; hoch = M.mobil; flach = M.flach;
    // Where the summary sentence stands and whether the sky stays depends only on the shape of the window. That is decided first and painted at once, because the heights of the list depend on it.
    const ohneNeu = !hoch && flach && H <= 350, untenNeu = !hoch && flach; if (ohneNeu !== ohneHimmel || untenNeu !== satzUnten) { ohneHimmel = ohneNeu; satzUnten = untenNeu; domSig = ""; male(); }
    const kopf = M.kopf, nav = M.nav, uhr = M.uhr, fuss = M.quelle, werk = M.werk, engNeu = hoch || flach || W < 1000; let P, Lk = null, Bn;
    if (hoch) { // Sky at the top, list below. The list gets what two whole entries need, the sky the rest.
      const oben = kopf.b, unten = M.frei.b, span = unten - oben; let zl = lauf.querySelectorAll(".erw-z"), z2 = zl[1] || zl[0], bedarf = kopfZeile.offsetHeight + (z2 ? z2.offsetTop - lauf.offsetTop + z2.offsetHeight : 150) + 24;
      // The decision must not depend on whether the sentence already stands there: fh is fixed, and exactly the room the sentence takes is subtracted. Otherwise turning the device would leave another state than a fresh load.
      // The summary sentence stands above the list if two whole entries and at least 150 px of sky remain after it. Otherwise only in the large list.
      { const fz = lauf.querySelector(".fazit"), fh = 46, ol = lauf.querySelector(".erw-liste"), ohne = bedarf - (fz && ol ? Math.max(0, ol.offsetTop - fz.offsetTop) : 0), passt = !Z.gross && !Z.wahl && Z.modus === "liste" && zl.length > 1 && span - (ohne + fh) >= 140;
        if (passt !== fazitPasst) { fazitPasst = passt; domSig = ""; male(); zl = lauf.querySelectorAll(".erw-z"); z2 = zl[1] || zl[0]; bedarf = kopfZeile.offsetHeight + (z2 ? z2.offsetTop - lauf.offsetTop + z2.offsetHeight : 150) + 24; } }
      const ph = klemm(Math.round(Z.gross ? span - 78 : Math.max(bedarf, span * 0.5)), Math.min(150, span - 40), span - (Z.gross ? 40 : 92)); P = { l: 0, r: W, t: unten - ph, b: unten }; Bn = { l: 4, r: W - 4, t: oben + 2, b: P.t - 6 }; }
    else { const rechts = nav ? nav.r : W - 30, pw = Math.round(klemm(W * 0.31, engNeu ? 290 : 360, 450)), x0 = rechts - pw, ueber = (b) => b && b.l < rechts && b.r > x0;
      // The column ends where the next control above or below it begins: bar, tools, line of sources, clock, wheel
      let pt = 12, pb = M.rad.y - 14; for (const b of [nav, werk, fuss, uhr]) { if (!ueber(b)) continue; if (b.t > H / 2) pb = Math.min(pb, b.t - 8); else pt = Math.max(pt, b.b); }
      pt += 4; P = { l: x0, r: rechts, t: pt, b: Math.max(pb, pt + 120) };
      // The key to the signs stands where the legend of the sky stands otherwise: bottom left above the line of sources
      if (!engNeu) { const lb = (fuss ? fuss.t : M.rad.y) - 2, platz = (uhr ? uhr.l - 26 : P.l - 30) - kopf.l, schmal = platz < 396; links.classList.toggle("schmal", schmal); const lh = links.offsetHeight || 98; Lk = { l: kopf.l, r: kopf.l + klemm(platz, 250, 400), t: lb - lh, b: lb }; }
      Bn = { l: 14, r: P.l - 22, t: (flach ? Math.max(kopf.b, pt) : kopf.b) + 6, b: Math.min(M.frei.b, Lk ? Lk.t : H) - 10 }; }
    // Very flat (Safari landscape with bars): the sky would stand to the right of the head instead of below it, otherwise it would have no height and lie on the clock.
    // There the area belongs to the list: it begins right of the head. The sky is left out on purpose (covered completely) instead of appearing as a small patch.
    if (ohneNeu) { P.l = Math.min(P.l, kopf.r + 26); Bn.l = P.l + 20; Bn.r = P.r - 20; Bn.t = P.t + 10; Bn.b = P.b - 10; }
    if (Bn.b < Bn.t + 50) Bn.b = Bn.t + 50; if (Bn.r < Bn.l + 80) Bn.r = Bn.l + 80; Bn.W = W; Bn.H = H;
    const sig = [M.key, engNeu, ohneNeu, !hoch && flach, Z.gross, hoch && bedarfSig(), P.l, P.t, P.r, P.b, Lk && Lk.t, Lk && Lk.b, Bn.l, Bn.t, Bn.r, Bn.b].map((v) => (typeof v === "number" ? Math.round(v) : v)).join("|");
    belegtFest = [kopf, nav, uhr, fuss, werk].filter(Boolean).map((b) => [b.l - 6, b.t - 2, b.r + 6, b.b + 2]); belegtFest.push([P.l - 8, P.t, P.r + 8, P.b]); if (Lk) belegtFest.push([Lk.l - 6, Lk.t - 4, Lk.r + 8, Lk.b + 6]); belegtFest.push([0, M.rad.zeiger - 4, W, H]);
    if (sig === ordSig) return false; ordSig = sig; B = Bn; eng = engNeu; document.body.classList.toggle("erw-quer", satzUnten); document.body.classList.toggle("erw-eng", eng); document.body.classList.toggle("erw-hoch", hoch); document.body.classList.toggle("erw-ohne", ohneHimmel);
    setzeRecht(tafel, P.l, P.t, P.r, P.b);
    if (Lk) Object.assign(links.style, { left: px(Lk.l), bottom: px(H - Lk.b), width: px(Lk.r - Lk.l) });
    // Black is area: outside the field darkness lies over the sky, so that from close up neither ring nor dust runs through list, bar, clock and sources.
    // data-dicht names the part that covers completely (for the measurement).
    const dicht = (e, l, t, r, b) => { e.dataset.dicht = [l, t, r, b].map(Math.round).join(","); };
    if (hoch) { setzeRecht(dR, 0, 0, 0, 0); setzeRecht(dO, 0, 0, 0, 0); setzeRecht(dU, 0, P.t - 22, W, H); dicht(dU, 0, P.t, W, H); dicht(dR, 0, 0, 0, 0); dicht(dO, 0, 0, 0, 0); }
    else if (ohneHimmel) { setzeRecht(dR, -120, 0, W, H); dicht(dR, 0, 0, W, H); setzeRecht(dO, 0, 0, 0, 0); setzeRecht(dU, 0, 0, 0, 0); dicht(dO, 0, 0, 0, 0); dicht(dU, 0, 0, 0, 0); }
    else { setzeRecht(dR, P.l - 110, 0, W, H); dicht(dR, P.l - 10, 0, W, H); const nl = nav ? Math.min(nav.l, P.l) : P.l; setzeRecht(dO, nl - 200, 0, W, nav ? nav.b + 30 : 0); dicht(dO, nl - 70, 0, W, nav ? nav.b + 4 : 0); setzeRecht(dU, 0, Bn.b - 8, W, H); dicht(dU, 0, Bn.b + 30, W, H); }
    return true;
  }
  // The overview looks along the lane of the jump; without a jump along the lane of the youngest repository.
  const rUeber = E0.da ? D.repos[E0.repo] : [...D.repos].sort((a, b) => b.start - a.start || b.i - a.i)[0], azUeber = rUeber ? wl(rUeber, RA) - 0.75 : 0; let ppu = 3;
  function pose() {
    const rand = { l: B.l, r: B.W - B.r, t: B.t, b: B.H - B.b + (hoch ? 4 : 16) }, sel = Z.wahl && nachId.get(Z.wahl), fov = hoch ? 40 : 30; let p = [0, 0, 0], hw, hh, pol, az;
    const aw = B.r - B.l, ah = B.b - B.t;
    if (sel) { p = sel.k.fuss || sel.k.ziel; const innen = sel.k.R < RI; hw = innen ? 22 : hoch ? 30 : 44;
      // On a phone and in a flat window the field is narrow: the view aims between lane and body and is wide enough for both to stand in the picture.
      if ((hoch || flach) && sel.k.fuss) { const a = sel.k.fuss, b = sel.k.ziel, d = Math.hypot(a[0] - b[0], a[2] - b[2]); p = [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2]; hw = Math.max(hw, d / 2 + 16); } pol = hoch ? 1.08 : 0.95; hh = Math.min(hw * 0.5, (hw * ah) / aw); az = Math.atan2(p[2], p[0]) - (sel.k.undatiert ? 0.15 : 0.8); }
    else if (S.repo >= 0) { const q = bahn(D.repos[S.repo], 72), zu = hoch ? 4 : 8; hw = (st ? ohneR(st.T) : RU) + (hoch ? -9 : 1); pol = Math.acos(klemm(((ah * hw) / aw - zu) / hw, Math.cos(hoch ? 1.34 : 1.16), Math.cos(0.72))); hh = hw * Math.cos(pol) + zu; az = Math.atan2(q[2], q[0]) + 0.2; }
    else { hw = (st ? ohneR(st.T) : RU) + (hoch ? -5 : 7); const zu = hoch ? 4 : 8; pol = Math.acos(klemm(((ah * hw) / aw - zu) / hw, Math.cos(hoch ? 1.34 : 1.16), Math.cos(0.72))); hh = hw * Math.cos(pol) + zu; az = azUeber; }
    ppu = Math.min((B.r - B.l) / (2 * hw), (B.b - B.t) / (2 * hh));
    return { az, pol, x: p[0], y: sel ? 1 : 0, z: p[2], ...passe(B.W, B.H, fov, hw, hh, rand, sel || S.repo >= 0 ? 1 : 1.05) };
  }

  // ---------- Plan for the host: target places of stars and grains, rings, bands of light, head line, table ----------
  function plan({ T }) {
    berechne(T); male(); if (ordne()) { domSig = ""; male(); }
    const lp = [], lc = [], fp = [], fc = [], b = st.bekanntBis, f = S.repo;
    const kreis = (R, hell, strich, n = 180) => { for (let j = 0; j < n; j++) { if (strich && j % 2) continue; const a = (j / n) * TAU, c = ((j + 1) / n) * TAU; lp.push(R * Math.cos(a), 0, R * Math.sin(a), R * Math.cos(c), 0, R * Math.sin(c)); lc.push(0.86 * hell, 0.9 * hell, hell, 0.86 * hell, 0.9 * hell, hell); } };
    const ringe = [];
    if (T >= D.REC0) { kreis(RI, 0.34); ringe.push({ R: RI, name: fmt.kurz(D.REC0) });
      for (let t0 = D.REC0 + TAG; t0 <= Math.min(T, T_MAX); t0 += TAG) { const d = new Date(t0), erster = d.getUTCDate() === 1; if (erster) { kreis(Rz(t0), 0.17); ringe.push({ R: Rz(t0), name: d.getUTCMonth() === 0 ? fmt.monat(t0) : fmt.kurz(t0) }); } else if (d.getUTCDay() === 1) kreis(Rz(t0), 0.07); }
      kreis(Rz(Math.min(T, T_MAX)), 0.3); ringe.push({ R: Rz(Math.min(T, T_MAX)), name: fmt.kurz(T), hell: true });
      // Days that were never fetched for any repository: a dashed ring. One day: through its middle. A longer gap: its two edges.
      if (D.repos.length) { const bis = Math.min(b, D.RECN - 1); let a = -1, n = 0; for (let d = Math.max(0, D.besVon); d <= bis + 1 && n < 80; d++) { const leer = d <= bis && D.bes.every((l) => l[d] == null); if (leer && a < 0) a = d; if (!leer && a >= 0) { if (d - a === 1) kreis(Rz(D.REC0 + (a + 0.5) * TAG), 0.16, true, 240); else { kreis(Rz(D.REC0 + a * TAG), 0.16, true, 240); kreis(Rz(D.REC0 + d * TAG), 0.16, true, 240); } n++; a = -1; } } } }
    const undatiert = E.filter((e) => e.k.undatiert); if (undatiert.length) kreis(ohneR(T), 0.13, true, 200);
    // Band of light on the lane: the days after a mention with a clear rise. Its brightness is the measured rise.
    const hellTage = D.repos.map(() => new Set());
    for (const e of E) { if (!(e.licht > 0)) continue; const m = e.m, r = e.k.r, d0 = tag(m.published_at), tage = Math.max(m.stars && m.stars.clear ? m.stars.days : 0, m.visitors && m.visitors.clear ? m.visitors.days : 0), R0 = Rz(d0 * TAG), R1 = Rz((d0 + tage) * TAG), q = hb[r.i] * 1.25, n = 8, matt = f >= 0 && f !== r.i ? 0.25 : 1;
      for (let d = d0; d < d0 + tage; d++) hellTage[r.i].add(d);
      for (let j = 0; j < n; j++) { const Ra = R0 + ((R1 - R0) * j) / n, Rb = R0 + ((R1 - R0) * (j + 1)) / n, ha = e.licht * 0.05 * matt * Math.min(1, j * 2) * (1 - (j / n) * 0.85), hc = e.licht * 0.05 * matt * (1 - ((j + 1) / n) * 0.85), c = (h) => [h, h * 0.9, h * 0.72], nul = [0, 0, 0];
        for (const s2 of [-1, 1]) { const a0 = bahn(r, Ra), b0 = bahn(r, Rb), a1 = bahn(r, Ra, s2 * q * 1.15), b1 = bahn(r, Rb, s2 * q * 1.15); fp.push(...a0, ...a1, ...b1, ...a0, ...b1, ...b0); fc.push(...c(ha), ...nul, ...nul, ...c(ha), ...nul, ...c(hc)); } } }
    const sichtbar = E.filter(passt).length, klarN = E.filter((e) => passt(e) && e.m.verdict === "clear").length, repos = new Set(E.map((e) => e.m.ri)).size;
    const fName = f >= 0 ? D.repos[f].name + privat(f) : null, wort = Z.urteil ? U(Z.urteil).wort : null, vor = vorSuche();   // head line and table are HTML for the host: escaped names
    const unter = vor ? t("erw.kopfVor") : hoch ? t("erw.kopfHoch", sichtbar, fName, wort, klarN, E.filter((e) => passt(e) && e.m.verdict === "shared").length) : t("erw.kopfBreit", sichtbar, st.sucheAb != null ? fmt.tag(st.sucheAb) : null, fName, repos, wort, klarN);
    const unb = t("erw.unbekannt"), mehr = (x) => (x ? (x.extra > 0 ? "+" : x.extra < 0 ? "−" : "") + fmt.zahl(Math.abs(x.extra)) : unb);
    return { name: "erw", key: `erw|${b}|${Math.floor(T / TAG)}|${[...hellTage].map((s) => [...s].join(".")).join("/")}`, zeichnung: () => ({ lp, lc, fp, fc }), marken: [], farbart: 1, fluss: false, namen: null, ringe,
      get pose() { return pose(); }, buehne: { kern: 0.9, kernMass: kS, nebel: 1.4, nebelMass: kS * 1.7, dunkel: 0, ton: 0.3, fern: 0.85, korn: 0.35, kornHell: 0.42, frei: true },
      kopf: [vor ? "?" : fmt.zahl(sichtbar), unter],
      stern: (s) => { if (s.t < D.REC0) return [s.pos[0] * kS, s.pos[1] * kS, s.pos[2] * kS, 0.8, kS * 1.7]; const r = D.repos[s.repo], p = bahn(r, Rz(s.t), klemm(s.quer * 0.28, -2.6, 2.6) + (fr(s.saat * 13.7) - 0.5) * 2.6, (s.saat - 0.5) * 1.4); return [p[0], p[1], p[2], hellTage[s.repo].has(tag(s.t)) ? 1.9 : 1.15, 1.1]; },
      korn: (k) => { if (k.tag > b) return null; const r = D.repos[k.repo], sig = Math.max(0.7, 0.42 * Math.sqrt(D.bes[k.repo][k.tag] || 0)); return bahn(r, Rz(D.REC0 + (k.tag + fr(k.saat * 57.3)) * TAG), (fr(k.saat * 37.1) + fr(k.saat * 11.3) - 1) * sig * 1.7, (fr(k.saat * 91.7) - 0.5) * 1.6); },
      zeig: () => null, zeiger, tipp,
      tabelle: () => ({ titel: t("erw.tabTitel", fmt.tag(T), fName), kopf: t("erw.tabKopf"),
        zeilen: geordnet().map((e) => [esc(e.q.name), e.m.repo + privat(e.m.ri), e.m.published_at == null ? unb : fmt.tag(e.m.published_at), U(e.m.verdict).wort, mehr(e.m.visitors), mehr(e.m.stars), e.m.published_at == null ? unb : fmt.zahl(e.m.also || 0), e.m.reach == null ? unb : esc(reichWort(e.m))]),
        fuss: t("erw.tabFuss") }) };
  }

  // ---------- Every frame: move the bodies, draw the lines, put signs and text at their places ----------
  const ein = new Map(), pool = new Map(); let ersterLauf = true, letzteAnsicht = "", treffer = [], ringeJetzt = [];
  const mix = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s];
  function bild(dt, now) {
    const an = S.ansicht === "erw", angewandt = ctx.angewandt(), da = an && angewandt && angewandt.name === "erw", m = himmel ? himmel.morph() : 1, alpha = da ? klemm((m - 0.72) / 0.28, 0, 1) ** 2 : 0;
    document.body.classList.toggle("erw", an); document.body.classList.toggle("erw-da", an && da && m > 0.86);
    if (weiter) { const T = ctx.ring.Z.T, lage = S.ansicht === "himmel" && S.nah && !S.stern ? E0.lage(T) : null, n = lage && lage.stufe !== "offen" && T >= E0.T_FUND ? kandErw.filter((x) => x[1].gefunden <= T).length : 0; if (weiter.hidden === n > 0) weiter.hidden = !n; if (n && n !== weiterN) { weiterN = n; weiter.textContent = t("erw.weiter", n); } }
    if (!an) { if (letzteAnsicht === "erw") { if (K) K.sichtbar(false); for (const x of gKoerper.values()) x.g.style.display = "none"; ein.clear(); ersterLauf = true; } letzteAnsicht = S.ansicht; return; }
    letzteAnsicht = "erw"; if (ordne()) { domSig = ""; male(); if (ctx.stelle) ctx.stelle(); else if (himmel) himmel.flieg(pose(), ruhig(), 3.6); }   // the host plans anew and leads the camera: plan and camera stay one
    if (!himmel || !st) return;
    ringeJetzt = angewandt && angewandt.ringe ? angewandt.ringe : []; K.sichtbar(alpha > 0.001);
    const sel = Z.wahl && nachId.get(Z.wahl), hov = Z.hover && nachId.get(Z.hover), fokus = sel || hov, fRepo = sel ? sel.m.ri : S.repo; himmel.setzeWahl(da ? fRepo : -1);
    K.beginn(); const koerper = [], Ro = ohneR(st.T); treffer = [];
    for (const e of E) if (e.k.undatiert) e.k.ziel = [Ro * Math.cos(e.k.w), 0.6, Ro * Math.sin(e.k.w)];
    if (ersterLauf && !ruhig() && m < 0.9) { const l = [...E].sort((a, b) => (a.m.published_at || a.m.gefunden) - (b.m.published_at || b.m.gefunden)); l.forEach((e, j) => ein.set(e.id, -0.55 - (j / Math.max(1, l.length)) * 1.5)); }
    for (const e of E) { let a = ein.get(e.id); if (a == null) a = ersterLauf || ruhig() ? 1 : 0; if (alpha > 0.5 || a >= 0) a = Math.min(1, a + dt / 1.15); ein.set(e.id, a);
      const a1 = Math.max(0, a), s = 1 - (1 - a1) ** 3, q = e.quelle.pos, k = e.k, n0 = Math.hypot(q[0] - k.ziel[0], q[1] - k.ziel[1], q[2] - k.ziel[2]) || 1, dir = [(q[0] - k.ziel[0]) / n0, (q[1] - k.ziel[1]) / n0, (q[2] - k.ziel[2]) / n0];
      const frueh = e.m.verdict === "early", ziel = frueh ? [k.ziel[0] + dir[0] * (1 - e.anteil) * 15, k.ziel[1] + dir[1] * (1 - e.anteil) * 15, k.ziel[2] + dir[2] * (1 - e.anteil) * 15] : k.ziel, ort = mix(q, ziel, s);
      const nahSel = sel && sel !== e && sel.m.repo === e.m.repo && sel.m.published_at != null && e.m.published_at != null && tag(e.m.published_at) - tag(sel.m.published_at) >= -3 && tag(e.m.published_at) - tag(sel.m.published_at) <= 6;
      const matt = sel ? sel !== e && sel.quelle !== e.quelle && !nahSel : !passt(e), hi = e === sel ? 1 : e === hov ? 0.7 : 0, fam = fokus && fokus.quelle === e.quelle, h = matt ? 0.22 : 1;
      const len = e.m.reach ? 5 + 4.6 * Math.log10(e.m.reach) : 7, p0 = mix(ort, [ort[0] + dir[0], ort[1] + dir[1], ort[2] + dir[2]], 1.5), p1 = [ort[0] + dir[0] * len, ort[1] + dir[1] * len, ort[2] + dir[2] * len];
      if (a <= 0) { koerper.push({ e, ort, weg: true, licht: 0, schein: ort, hi: 0, matt, saat: 0 }); continue; }
      if (!k.undatiert) { if (e.m.reach) K.linie(p0, p1, 1.05 * h, 0.1 * h); else K.strich(p0, p1, 0.8 * h, 8, 0.2 * h); }
      if (k.fuss && s > 0.98) { if (frueh) { K.strich(ort, k.ziel, 0.5 * h, 10); K.strich(k.ziel, k.fuss, 0.3 * h, 6); } else K.linie(ort, k.fuss, 0.34 * h, 0.16 * h); const r = k.r; K.linie(bahn(r, k.R, -hb[r.i] * 1.1), bahn(r, k.R, hb[r.i] * 1.1), (hi ? 0.9 : 0.5) * h); }
      if (fam && s > 0.98) K.strich(k.undatiert ? ort : p1, q, hi ? 0.34 : 0.2, Math.max(8, Math.round(n0 / 3)));
      const sl = (6 + 12 * e.licht) * (1 + 5 * (1 - s)), kp = { e, ort, weg: a <= 0, schein: [ort[0] + dir[0] * sl, ort[1] + dir[1] * sl, ort[2] + dir[2] * sl], licht: a <= 0 ? 0 : e.licht * (matt ? 0.5 : 1) * klemm(ppu / 2.3, 0.4, 1), weich: e.weich, saat: fr(parseInt(e.id, 36) / 977), hi, matt, fam };
      koerper.push(kp); }
    // Selected: brackets along the lane. Dashed the week before, solid the days after.
    const klammern = [];
    const marken3 = [];
    if (sel && sel.k.fuss && sel.k.R >= RI) { const k = sel.k, r = k.r, d0 = tag(sel.m.published_at), z0 = -k.seite, q = z0 * (hb[r.i] * 1.15 + 1.8), mass = sel.m.stars && sel.m.stars.clear ? sel.m.stars : sel.m.visitors || sel.m.stars, tage = mass ? mass.days : 0;
      const von = Math.max(tag(D.REC0), d0 - 7), bis = Math.min(st.ende + 1, d0 + 7), linie = (da, db, hell) => { const n = Math.max(2, (db - da) * 2); for (let j = 0; j < n; j++) K.linie(bahn(r, Rz((da + ((db - da) * j) / n) * TAG), q), bahn(r, Rz((da + ((db - da) * (j + 1)) / n) * TAG), q), hell); };
      if (von < d0) linie(von, d0, 0.5); if (bis > d0) linie(d0, Math.min(bis, d0 + Math.max(tage, 1)), 1.2);
      for (let d = von; d <= bis; d++) { const R = Rz(d * TAG), lang = d === d0 ? 3.4 : (d - d0) % 7 === 0 ? 2 : 1.1; K.linie(bahn(r, R, q + (d === d0 ? -z0 * 1.4 : 0)), bahn(r, R, q + z0 * lang), d < d0 ? 0.5 : d <= d0 + tage ? 1.2 : 0.3); }
      if (mass && von < d0) klammern.push(["davor", bahn(r, Rz(((von + d0) / 2) * TAG), q + z0 * 3.6), mass]); if (mass) klammern.push(["danach", bahn(r, Rz((d0 + Math.max(1, tage) / 2) * TAG), q + z0 * 3.6), mass]);
      for (const a of andere(sel)) if (!a.e) marken3.push([a.name + " · " + fmt.kurz(a.t), bahn(r, Rz(a.t), 0, 0.3)]); }
    K.setze(koerper, alpha, now);
    ersterLauf = false;
    if (!(da && m > 0.86)) return;
    // Put the signs (SVG) at the heads
    const pr = (p) => himmel.projiziere(p[0], p[1], p[2]), gr = klemm(0.42 + 0.26 * ppu, 0.56, hoch ? 0.92 : 1.05), belegt = belegtFest.map((x) => x.slice()), da2 = new Set(); let wegD = "";
    for (const kp of koerper) { const e = kp.e, x = gKoerper.get(e.id), p = kp.weg ? null : pr(kp.ort); da2.add(e.id); if (!p || p[0] < -30 || p[0] > B.W + 30) { x.g.style.display = "none"; continue; }
      const sig = [e.m.verdict, e.m.verdict === "early" ? Math.round(e.anteil * 12) : 0, e.m.also, kp.hi, kp.matt].join();
      if (x.sig !== sig) { x.sig = sig; let s = zeichen(e.m.verdict, e.anteil, true); if (e.m.verdict === "shared") for (let j = 0; j < Math.min(e.m.also, 8); j++) { const w = -0.9 + j * 0.7; s += `<circle cx="${(8.6 * Math.cos(w)).toFixed(1)}" cy="${(8.6 * Math.sin(w)).toFixed(1)}" r="1.5" fill="none" stroke="#fff" stroke-width="1"/>`; }
        if (kp.hi === 1) s += `<circle class="ring" r="15"/><path class="ring" d="M-25,0h-8M25,0h8M0,-25v-8M0,25v8"/>`; else if (kp.hi) s += `<circle class="ring" r="12.5"/>`; x.g.innerHTML = s; x.g.setAttribute("class", "k" + (kp.matt ? " matt" : "")); }
      x.g.style.display = ""; x.g.setAttribute("transform", `translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${kp.hi === 1 ? gr * 1.25 : gr})`); kp.p = p; treffer.push([p[0], p[1], e, kp.matt]); belegt.push([p[0] - 10, p[1] - 10, p[0] + 10, p[1] + 10]); }
    for (const [id, x] of gKoerper) if (!da2.has(id) && x.g.style.display !== "none") x.g.style.display = "none";
    // Text: at the object, never in a box. Order = precedence. What finds no free place stays away.
    const bahnBelegt = []; for (const r of D.repos) { if (r.start > st.T) continue; let v = null; for (let R = RI; R <= rand(st.T) + 0.01; R += 2.5) { const p = pr(bahn(r, R)); if (p && v) { const h = Math.max(7, (Math.hypot(p[0] - v[0], p[1] - v[1]) / 2.5) * hb[r.i] * 0.85); if (p[0] > -h && p[0] < B.W + h && p[1] > -h && p[1] < B.H + h) bahnBelegt.push([p[0] - h, p[1] - h * 0.8, p[0] + h, p[1] + h * 0.8]); } v = p; } }
    { const hm = pr([0, 0, 0]), hr = pr([RI, 0, 0]), hq = pr([0, 0, RI]); if (hm && hr && hq) { const h = Math.max(Math.hypot(hr[0] - hm[0], hr[1] - hm[1]), Math.hypot(hq[0] - hm[0], hq[1] - hm[1])) * 0.8; bahnBelegt.push([hm[0] - h, hm[1] - h * 0.6, hm[0] + h, hm[1] + h * 0.6]); } }
    const mitte = pr([0, 0, 0]) || [B.W / 2, B.H / 2], lab = [], seitlich = [[14, -9, 0], [-14, -9, 1], [0, 15, 0.5], [0, -34, 0.5], [14, 12, 0], [-14, 12, 1]];
    for (const kp of koerper) { if (!kp.p || !kp.hi) continue; const e = kp.e, se = pr(kp.schein), nachLinks = se && se[0] > kp.p[0], ab = kp.hi === 1 ? 24 : 16; lab.push({ key: "k" + e.id, p2: kp.p, cls: "hell", teile: [{ b: kappe(e.q.name) }, { br: 1 }, { i: css(FARBEN[e.m.ri]) }, { t: `${kappe(e.repoT)} · ${e.datum} · ${e.kurz}` }], wahl: nachLinks ? [[-ab, -18, 1], [-ab, 6, 1], [0, ab, 0.5], [ab, 8, 0], [0, -ab - 36, 0.5]] : [[ab, -18, 0], [ab, 6, 0], [0, ab, 0.5], [-ab, 8, 1], [0, -ab - 36, 0.5]], hart: true }); }
    if (fokus) { const q = pr(fokus.quelle.pos); if (q && q[0] > B.l - 20 && q[0] < B.r + 20 && q[1] > 50 && q[1] < B.b) { const n = new Set(fokus.quelle.ids.filter((id) => nachId.has(id)).map((id) => nachId.get(id).m.ri)).size; wegD = `M${(q[0] - 5).toFixed(1)},${q[1].toFixed(1)}h10M${q[0].toFixed(1)},${(q[1] - 5).toFixed(1)}v10`; lab.push({ key: "quelle", p2: q, cls: "", teile: [{ t: t("erw.skyQuelle", fokus.q.art, n) }], wahl: [[9, -8, 0], [-9, -8, 1], [0, 9, 0.5], [0, -24, 0.5]] }); } }
    for (const [name, p3, x] of klammern) { const p = pr(p3); if (p) lab.push({ key: name, p2: p, cls: name === "danach" ? "hell" : "", teile: t("erw.klammer", name === "davor", fmt.komma(name === "davor" ? x.before_per_day : x.after_per_day), x === sel.m.visitors), wahl: [[10, -8, 0], [-10, -8, 1], [0, 10, 0.5], [0, -26, 0.5], [40, 12, 0.5], [-40, 12, 0.5]] }); }
    marken3.forEach(([text, p3], j) => { const p = pr(p3); if (!p) return; wegD += `M${(p[0] - 5).toFixed(1)},${(p[1] - 8).toFixed(1)}L${p[0].toFixed(1)},${p[1].toFixed(1)}L${(p[0] + 5).toFixed(1)},${(p[1] - 8).toFixed(1)}`; lab.push({ key: "rel" + j, p2: p, cls: "", teile: [{ t: text }], wahl: [[0, -28, 0.5], [10, -22, 0], [-10, -22, 1], [0, 8, 0.5]] }); });
    const T = st.T; for (const r of D.repos) { if (r.start > T || T < D.REC0 || (hoch && fRepo !== r.i)) continue; const p = pr(bahn(r, rand(T) + 6)); if (!p) continue; const li = p[0] < mitte[0]; lab.push({ kurzTeile: [{ i: css(FARBEN[r.i]) }, { b: kappe(r.kurzRoh) }], key: "r" + r.i, p2: p, cls: "repo" + (fRepo === r.i ? " wahl" : fRepo >= 0 ? " fern" : ""), teile: [{ i: css(FARBEN[r.i]) }, { b: kappe(r.kurzRoh) }, ...(Z.modus === "repos" && !sel && !hoch && einflussJe[r.i] ? [{ t: t("erw.bahnZahl", einflussJe[r.i].einzeln + einflussJe[r.i].geteilt, einflussJe[r.i].neu, einflussJe[r.i].besN ? Math.max(0, einflussJe[r.i].bes) : null) }] : [])], wahl: (() => { const n = Math.hypot(p[0] - mitte[0], p[1] - mitte[1]) || 1, ux = (p[0] - mitte[0]) / n, uy = (p[1] - mitte[1]) / n, a = li ? 1 : 0, l = []; for (const k of [0, 12, 24, 38, 54]) for (const q of [0, -14, 14, -28, 28]) l.push([ux * k - uy * q + (li ? -4 : 4), uy * k + ux * q - 9, a]); for (const k of [10, 26]) l.push([ux * k, uy * k + (uy > 0 ? 2 : -20), 0.5]); return l; })(), repo: r.i }); }
    if (!sel && Z.modus !== "repos") { const hell = koerper.filter((kp) => kp.p && kp.licht > 0 && !kp.hi && !kp.matt).sort((a, b) => b.licht - a.licht); for (const kp of hell.slice(0, hoch ? 1 : 7)) { const fu = kp.e.k.fuss && pr(kp.e.k.fuss), re = !fu || kp.p[0] >= fu[0], se = pr(kp.schein) || kp.p, dx = se[0] - kp.p[0], dy = se[1] - kp.p[1], ende = [[dx + (dx >= 0 ? 7 : -7), dy - 10, dx >= 0 ? 0 : 1], [dx, dy - 24, 0.5], [dx * 1.5, dy * 1.5 - 22, 0.5]];
      lab.push({ key: "l" + kp.e.id, p2: kp.p, cls: "", leise: true, teile: [{ b: kappe(kp.e.q.name) }, { t: " " + kp.e.kurz }], wahl: re ? [[13, -9, 0], [13, 5, 0], [13, -22, 0], ...ende, [0, 14, 0.5], [-13, -9, 1]] : [[-13, -9, 1], [-13, 5, 1], [-13, -22, 1], ...ende, [0, 14, 0.5], [13, -9, 0]] }); } }
    for (const [j, g] of ringeJetzt.entries()) for (const dw of [-2.15, -1.2, 2.3, 1.2, -2.8, -1.7, 1.75, 2.8, -0.6, 0.6, 0]) { const w = himmel.kam.az + dw, p = pr([g.R * Math.cos(w), 0, g.R * Math.sin(w)]); if (!p) continue; lab.push({ key: "j" + j, p2: p, cls: "jahr", teile: g.hell ? [{ b: g.name }] : [{ t: g.name }], wahl: [[0, -8, 0.5]], gruppe: "j" + j, leise: true }); }
    if (E.some((e) => e.k.undatiert)) for (const e of E.filter((x) => x.k.undatiert).slice(0, 3)) { const p = pr([e.k.ziel[0] * 1.03, 0, e.k.ziel[2] * 1.03]); if (p) lab.push({ key: "ohne", p2: p, cls: "jahr", teile: [{ t: t("erw.ohneDatum") }], wahl: [[12, -8, 0], [-12, -8, 1], [0, 12, 0.5]], gruppe: "ohne" }); }
    const kurzSig = ordSig + Z.modus + S.repo, gesetzt = new Set(), genutzt = new Set(), schneidet = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    for (const L of lab) { if (L.gruppe && gesetzt.has(L.gruppe)) continue; let x = pool.get(L.key); if (!x) { x = { el: el("div", "erw-m"), sig: "", w: 0, h: 0 }; schrift.append(x.el); pool.set(L.key, x); } if (L.kurzTeile && x.kurz === kurzSig) L.teile = L.kurzTeile;
      const sig = L.cls + "|" + L.teile.map((t) => t.b ?? t.t ?? t.i ?? "/").join("|"); if (x.sig !== sig) { x.sig = sig; x.el.className = "erw-m " + L.cls; setze(x.el, L.teile); x.w = x.el.offsetWidth; x.h = x.el.offsetHeight; }
      let ok = null; const eigen = L.key[0] === "k" || L.key[0] === "l", kiste = (v) => { const lx = L.p2[0] + v[0] - x.w * v[2], ly = L.p2[1] + v[1]; return [lx - 3, ly - 1, lx + x.w + 3, ly + x.h + 1]; }, drin = (bx) => bx[0] >= Math.max(1, B.l - 12) && bx[2] <= B.r && bx[1] >= 46 && bx[3] <= B.b, aufBahn = (bx) => bahnBelegt.some((q) => schneidet(bx, q));
      for (const v of x.platz && !L.gruppe ? [x.platz, ...L.wahl] : L.wahl) { const bx = kiste(v);
        if (!drin(bx) || aufBahn(bx) || belegt.some((q) => schneidet(bx, q) && !(eigen && Math.abs((q[0] + q[2]) / 2 - L.p2[0]) < 1 && Math.abs((q[1] + q[3]) / 2 - L.p2[1]) < 1))) continue;
        ok = v; break; }
      if (!ok && L.kurzTeile && L.teile !== L.kurzTeile) { x.kurz = kurzSig; L.teile = L.kurzTeile; lab.splice(lab.indexOf(L) + 1, 0, L); continue; }
      if (!ok && L.hart) { const frei = (v, bahn) => { const bx = kiste(v); return drin(bx) && !belegtFest.some((q) => schneidet(bx, q)) && !(bahn && aufBahn(bx)); }; ok = L.wahl.find((v) => frei(v, true)) || L.wahl.find((v) => frei(v, false)) || null; }
      if (ok) { const bx = kiste(ok); belegt.push(bx); x.ort = [bx[0] + 3, bx[1] + 1]; }
      if (!ok) { if (!L.gruppe || !genutzt.has(L.key)) x.el.style.visibility = "hidden"; continue; }
      if (L.gruppe) gesetzt.add(L.gruppe); genutzt.add(L.key); if (!L.gruppe) x.platz = ok; x.repo = L.repo; x.el.style.visibility = "visible"; x.el.style.transform = `translate(${Math.round(x.ort[0])}px,${Math.round(x.ort[1])}px)`; }
    for (const [k, x] of pool) if (!genutzt.has(k)) { x.el.style.visibility = "hidden"; x.ort = null; }
    if (weg.getAttribute("d") !== wegD) weg.setAttribute("d", wegD);
  }
  // Pointer and tap in the sky: bodies come before stars. Returning true = handled.
  function finde(x, y, rad) { let best = null, bd = rad * rad; for (const [px, py, e, matt] of treffer) { const d = ((px - x) ** 2 + (py - y) ** 2) * (matt ? 3 : 1); if (d < bd) { bd = d; best = e; } } return best; }
  function repoBei(x, y) { for (const [k, v] of pool) if (k[0] === "r" && v.ort && x >= v.ort[0] - 6 && x <= v.ort[0] + v.w + 6 && y >= v.ort[1] - 8 && y <= v.ort[1] + v.h + 8) return v.repo; return null; }
  function zeiger(x, y) { if (ohneHimmel) return false; const e = finde(x, y, 17), id = e ? e.id : null; if (id !== Z.hover) { Z.hover = id; for (const z of lauf.querySelectorAll(".erw-z.hi")) z.classList.remove("hi"); if (id) { const z = lauf.querySelector(`.erw-z[data-id="${id}"]`); if (z) { z.classList.add("hi"); z.scrollIntoView({ block: "nearest" }); } } ctx.weck(); } return !!e || repoBei(x, y) != null; }
  function tipp(x, y, finger) { if (ohneHimmel) return true; const e = finde(x, y, finger ? 26 : 17); if (e) { waehle(e.id === Z.wahl ? null : e.id); return true; } const r = repoBei(x, y); if (r != null) { Z.wahl = null; ctx.setzeRepo(S.repo === r ? -1 : r); return true; } return false; }
  $("himmel").addEventListener("pointerleave", () => { if (Z.hover) { Z.hover = null; for (const z of lauf.querySelectorAll(".erw-z.hi")) z.classList.remove("hi"); ctx.weck(); } });

  const api = {
    plan, bild, schritt,
    zeige(an) { document.body.classList.toggle("erw", an); if (an) { ordSig = ""; domSig = ""; } },
    // Esc: first close the single mention, then the filter, only then back to the galaxy
    zurueck() { if (Z.wahl) { const alt = Z.wahl; waehle(null); const z = tafel.contains(document.activeElement) || document.activeElement === document.body ? tafel.querySelector(`[data-id="${alt}"]`) : null; if (z) z.focus({ preventScroll: true }); return true; } if (Z.filter) { Z.filter = false; domSig = ""; male(); return true; } if (Z.urteil) { Z.urteil = null; neu(); return true; } return false; },
    adresse() { const p = []; if (S.ansicht !== "erw") return p; if (Z.wahl) p.push("m=" + Z.wahl); if (Z.urteil) p.push("w=" + Z.urteil); if (Z.sort !== "datum") p.push("o=" + Z.sort); if (Z.modus !== "liste") p.push("l=" + Z.modus); if (Z.gross) p.push("gr=1"); return p; },
    lies(P) { if (P.get("m")) Z.wahl = P.get("m"); if (FOLGE.includes(P.get("w"))) Z.urteil = P.get("w"); if (P.get("o") === "wirkung") Z.sort = "wirkung"; if (P.get("l") === "repos") Z.modus = "repos"; if (P.get("gr")) Z.gross = true; if (P.get("f")) Z.filter = true; },
    oeffne(id) { Z.wahl = id; Z.urteil = null; Z.modus = "liste"; },
    zustand: () => ({ Z, B, E, einflussJe, treffer }),
  };
  if (ctx.P && ctx.P.get("probe") === "1") window.__erw = api;   // only with the check switch #probe=1
  return api;
}
