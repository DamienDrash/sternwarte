// Publications for the view "Erwähnungen", read from the answer of the server.
// The effect is judged in one place only, sternwarte/metrics.py (_compare, _measure). The server sends, for each
// publication, how that judgement grew day by day; this file only picks the state that held at the moment T of the wheel.
import { TAG } from "./daten.js";
import { esc, sicher } from "./i18n.js";

export const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const zeit = (s) => (s ? Date.parse(s.length === 10 ? s + "T00:00:00Z" : s) : null);

export function baueErwDaten(D) {
  const roh = (D.roh.publications || []).filter((p) => D.namen.has(p.repo)).map((p) => {
    const published_at = zeit(p.published_at), fund = zeit(p.found_at);
    return { id: hash(p.repo + "|" + p.url), repo: D.repos[D.namen.get(p.repo)].name, ri: D.namen.get(p.repo), title: esc(p.title), rohTitel: p.title, url: sicher(p.url), source: p.source, published_at, dated: p.dated, reach: p.reach, comments: p.comments, author: p.author || null,
      name: p.source === "website" && p.site ? esc(p.site) : null, rohName: p.source === "website" && p.site ? p.site : null, fundBekannt: fund != null,
      // Known from its first sighting. Rows from before that was recorded count from their date, undated ones from the start.
      gefunden: fund ?? published_at ?? -Infinity,
      verlauf: (p.history || []).map((h) => ({ ...h, ab: zeit(h.from) })) };
  });
  const releases = (D.roh.releases || []).filter((x) => D.namen.has(x.repo) && x.published_at).map((x) => ({ repo: D.repos[D.namen.get(x.repo)].name, name: esc(x.tag), t: zeit(x.published_at) }));
  const funde = roh.filter((m) => m.fundBekannt).map((m) => m.gefunden), T_START = funde.length ? Math.min(...funde) : null;

  // The state at the moment T: only what Sternwarte knew by then, judged with the days complete by then.
  function stand(T) {
    const ende = Math.floor(T / TAG), b = D.bekanntBis(T), rel = releases.filter((x) => x.t <= T);
    const liste = roh.filter((m) => m.gefunden <= T).map((m) => {
      let h = m.verlauf[0] || null; for (const x of m.verlauf) if (x.ab <= T) h = x;
      const aus = { ...m, visitors_sent_14d: h ? h.visitors_sent_14d : null, verdict: h ? h.verdict : "undated", visitors: h ? h.visitors : null, stars: h ? h.stars : null, curve: h ? h.curve : null, also: h ? h.also : 0 };
      if (h && h.series) aus.reihen = { besucher: h.series.visitors, sterne: h.series.stars };
      return aus;
    });
    return { T, ende, bekanntBis: b, liste, releases: rel, sucheAb: T_START };
  }
  return { roh, releases, stand, T_START };
}
