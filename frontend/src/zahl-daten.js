// The figures beyond stars and visitors, read from the answer of the server. Fields mean what they mean in store.py:
//   snapshots.downloads              downloads of release files, a counter with one reading a day (installable files only)
//   pypi.downloads, pypi.with_system requests to PyPI a day and the part that names an operating system; no row without a package
//   traffic kind=clones              clones and cloners a day, including CI and bots, about a day late
//   snapshots.open_issues, open_prs  one reading a day
//   sources kind=path                popular pages, GitHub's list over 14 days
// Unknown is null, never 0. Nothing comes from the future: every answer takes the moment T of the wheel.
import { TAG, STD } from "./daten.js";
import { t, esc } from "./i18n.js";

export function baueZahlen(D) {
  const N = D.RECN, R0 = D.REC0, tagVon = (T) => Math.floor((T - R0) / TAG), zeit = (s) => (s ? Date.parse(s.length === 10 ? s + "T00:00:00Z" : s) : null);
  const Z = D.repos.map(() => ({ stand: new Array(N).fill(null), offen: new Array(N).fill(null), py: new Array(N).fill(null), pyVon: N, pyBis: -1, rel: [], hatPypi: false, hatRelease: false }));
  for (const x of D.roh.snapshots) { const i = D.namen.get(x.repo), d = D.tagNr(x.day); if (i == null || d < 0 || d >= N) continue; Z[i].stand[d] = x.downloads; if (x.open_issues != null || x.open_prs != null) Z[i].offen[d] = [x.open_issues, x.open_prs]; }
  for (const x of D.roh.pypi) { const i = D.namen.get(x.repo), d = D.tagNr(x.day); if (i == null || d < 0 || d >= N) continue; Z[i].py[d] = { n: x.downloads, s: x.with_system }; Z[i].hatPypi = true; Z[i].pyVon = Math.min(Z[i].pyVon, d); Z[i].pyBis = Math.max(Z[i].pyBis, d); }
  // PyPIStats leaves out days without a request: between its first and its newest day a missing day is a real zero.
  for (const z of Z) for (let d = z.pyVon; d <= z.pyBis; d++) if (!z.py[d]) z.py[d] = { n: 0, s: 0 };
  for (const x of D.roh.releases) { const i = D.namen.get(x.repo); if (i == null || !x.published_at) continue; Z[i].rel.push({ tag: esc(x.tag), t: zeit(x.published_at) }); Z[i].hatRelease = true; }
  D.repos.forEach((r, i) => { Z[i].kl = D.klone[i]; Z[i].rel.sort((a, b) => a.t - b.t); });
  const PY_ENDE = Math.max(-1, ...Z.map((z) => z.pyBis)), klEnde = (() => { let b = -1; for (const z of Z) for (let d = N - 1; d > b; d--) if (z.kl[d]) { b = d; break; } return b; })();
  const pypi = D.quellen.find((q) => q.name === "pypi"), T_STOERUNG = pypi && pypi.state === "failing" ? pypi.seit ?? D.jetzt : Infinity;
  const wahl = (f) => D.repos.filter((r) => f < 0 || r.i === f);
  // Until which day is what known?
  const klBis = (T) => Math.min(klEnde, Math.floor((T - D.verzug(klEnde) - R0) / TAG) - 1);
  const pyBis = (T) => Math.min(PY_ENDE, Math.floor((T - D.verzug(PY_ENDE) - R0) / TAG) - 1);
  const gestoert = (T) => T >= T_STOERUNG;
  // The reading of the counter on day d, and the downloads of that day: the difference to the reading before. Both null while a reading is missing.
  const standAm = (i, d) => { for (let k = Math.min(d, N - 1); k >= 0; k--) if (Z[i].stand[k] != null) return Z[i].stand[k]; return null; };
  const dlAm = (i, d) => { if (d < 1 || d >= N || Z[i].stand[d] == null || Z[i].stand[d - 1] == null) return null; return Math.max(0, Z[i].stand[d] - Z[i].stand[d - 1]); };
  const dlStand = (i, T) => { const d = tagVon(T); return d < 0 ? null : standAm(i, d); };

  // One day of a lane: { fest, blass, teile: [{ repo, fest, blass }] } or { grund } while unknown.
  // fest = the narrower part that carries weight (downloads, cloners, requests with a known system), blass = the rest.
  function tag(bahn, d, T, f) {
    const t0 = R0 + d * TAG; if (t0 > T) return null; if (d < 0) return { grund: "vor" };
    if (bahn === "kl" && d > klBis(T)) return { grund: "unterwegs" };
    if (bahn === "py" && d > pyBis(T)) return { grund: gestoert(T) && d > PY_ENDE ? "gestoert" : "unterwegs" };
    const teile = []; let fest = 0, blass = 0, fehlt = 0;
    for (const r of wahl(f)) { const z = Z[r.i]; let a = 0, b = 0;
      if (bahn === "dl") { if (!z.hatRelease) continue; a = dlAm(r.i, d); if (a == null) { fehlt++; continue; } }
      else if (bahn === "kl") { if (!z.kl[d]) { fehlt++; continue; } a = z.kl[d].u; b = z.kl[d].n - z.kl[d].u; }
      else { if (!z.hatPypi) continue; if (!z.py[d]) { fehlt++; continue; } a = z.py[d].s; b = z.py[d].n - z.py[d].s; }
      teile.push({ repo: r.i, fest: a, blass: b }); fest += a; blass += b; }
    // A sum without one of its repositories would pass for the whole: then the day is unknown.
    if (fehlt) return { grund: d < (bahn === "py" ? Math.min(...wahl(f).filter((r) => Z[r.i].hatPypi).map((r) => Z[r.i].pyVon)) : 1) ? "vor" : "fehlt" };
    return { fest, blass, teile, laeuft: bahn === "dl" && T < t0 + TAG };
  }
  const hat = (bahn, f) => bahn === "kl" || wahl(f).some((r) => (bahn === "dl" ? Z[r.i].hatRelease : Z[r.i].hatPypi));
  const groesster = (bahn, f) => { const key = "_max" + bahn + f; if (Z[key] == null) { let m = 1; for (let d = 0; d < N; d++) { const x = tag(bahn, d, R0 + N * TAG, f); if (x && !x.grund) m = Math.max(m, x.fest + x.blass); } Z[key] = m; } return Z[key]; };
  const summeBekannt = (werte) => (werte.some((v) => v == null) ? null : werte.reduce((a, b) => a + b, 0));

  // Key figures like summary() in metrics.py: the same names, the same windows. null = unknown.
  function summe(T, f) {
    const dT = Math.min(tagVon(T), N - 1), l = wahl(f); if (dT < 0) return { vor: true, downloads: null, downloads_7d: null, pypi: null, cloners: { last7: null, previous7: null }, clones: { last7: null, previous7: null }, open_issues: null, open_prs: null, last_release: null, klBis: -1, offenJe: [] };
    const mitRel = l.filter((r) => Z[r.i].hatRelease), mitPy = l.filter((r) => Z[r.i].hatPypi);
    const downloads = summeBekannt(mitRel.map((r) => dlStand(r.i, T))), vor7 = summeBekannt(mitRel.map((r) => (dT - 7 >= 0 ? standAm(r.i, dT - 7) : null)));
    const b = klBis(T), kls = (feld, zurueck) => { let n = null; for (let d = b - zurueck - 6; d <= b - zurueck; d++) for (const r of l) { const k = d >= 0 ? Z[r.i].kl[d] : null; if (k) n = (n || 0) + k[feld]; } return n; };
    const vergleichbar = b - 13 >= 0 && l.some((r) => { for (let d = b - 13; d <= b - 7; d++) if (!Z[r.i].kl[d]) return false; return true; });
    let pypi = null; if (mitPy.length) { const e = pyBis(T), ps = (feld, tage, zurueck = 0) => { let n = 0; for (let d = e - zurueck - tage + 1; d <= e - zurueck; d++) if (d >= 0) for (const r of mitPy) if (Z[r.i].py[d]) n += Z[r.i].py[d][feld]; return n; }, von = Math.min(...mitPy.map((r) => Z[r.i].pyVon));
      pypi = e < von ? { until: null, last7: null, previous7: null, last30: null, last30_with_system: null, tage: 0, gestoert: gestoert(T), pakete: mitPy.length } : { until: R0 + e * TAG, last7: ps("n", 7), previous7: e - 13 >= von ? ps("n", 7, 7) : null, last30: ps("n", 30), last30_with_system: ps("s", 30), tage: Math.min(30, e - von + 1), gestoert: gestoert(T), pakete: mitPy.length }; }
    const rel = []; for (const r of l) for (const x of Z[r.i].rel) if (x.t <= T) rel.push({ ...x, repo: r.i }); rel.sort((a, c) => c.t - a.t);
    const offenAm = (i) => { for (let k = dT; k >= 0; k--) if (Z[i].offen[k]) return Z[i].offen[k]; return [null, null]; }, offenJe = l.map((r) => { const [issues, prs] = offenAm(r.i); return { repo: r.i, issues, prs }; });
    return { downloads: mitRel.length ? downloads : 0, downloads_7d: mitRel.length ? (downloads != null && vor7 != null ? downloads - vor7 : null) : 0, hatRelease: mitRel.length > 0, releases: mitRel.length, pypi,
      cloners: { last7: b < 0 ? null : kls("u", 0), previous7: vergleichbar ? kls("u", 7) : null }, clones: { last7: b < 0 ? null : kls("n", 0), previous7: vergleichbar ? kls("n", 7) : null }, klBis: b,
      open_issues: summeBekannt(offenJe.map((o) => o.issues)), open_prs: summeBekannt(offenJe.map((o) => o.prs)), offenJe,
      last_release: rel.length ? rel[0] : null };
  }
  // Releases in the window (the notches on the lane of the downloads)
  const releases = (T, f, seit) => { const o = []; for (const r of wahl(f)) for (const x of Z[r.i].rel) if (x.t <= T && x.t >= seit) o.push({ ...x, repo: r.i }); return o; };
  // Popular pages: GitHub's list over the 14 days before the day it was fetched (views and unique visitors for each page).
  // It describes those days, so it answers only for moments within them; for earlier ones no list is kept here.
  function seiten(T, f) {
    const o = new Map(); let bis = -1;
    for (const r of wahl(f)) { const s = D.seitenJe[r.i]; if (s.tag < 0 || tagVon(T) < s.tag - 13) continue; bis = Math.max(bis, s.tag);
      for (const x of s.zeilen) { const pfad = x.name.replace(/^\/[^/]+\/[^/]+/, ""), name = pfad === "" ? t("zahlen.startseite") : esc(pfad), e = o.get(name) || { name, pfad, count: 0, uniques: 0 }; e.uniques += x.uniques; e.count += x.count; o.set(name, e); } }
    if (bis < 0) return null; const l = [...o.values()].sort((a, c) => c.count - a.count); l.bis = R0 + bis * TAG; return l;
  }
  return { N, tagVon, tag, hat, groesster, summe, releases, seiten, klBis, pyBis, gestoert, je: Z, PY_ENDE };
}
