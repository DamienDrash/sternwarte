// Behaviour of the running page: keys, the wheel as a slider, a table behind every view, reduced motion, the page
// without WebGL, links, languages, and the figures of the head lines against sums over the payload.
//   node behaviour.mjs <address> <port>
import { chrome, STANDS, wait } from "./chrome.mjs";

const [base, port] = process.argv.slice(2), data = await (await fetch(new URL("api/instrument.json", base))).json();
const C = await chrome(+port || 9795, base), problems = [], DAY = 864e5;
const ok = (what, pass, detail = "") => { console.log(pass ? "ok  " : "FAIL", what, pass ? "" : detail); if (!pass) problems.push(what); };
const digits = (text) => (text || "").replace(/[^0-9]/g, "");
const key = (k, more = {}) => C.evaluate(`dispatchEvent(new KeyboardEvent("keydown", ${JSON.stringify({ key: k, bubbles: true, ...more })})); 0`);
try {
  await C.size(1440, 900, 1);
  await C.load("intro=0&still=1&lang=en", 1500); await C.evaluate(STANDS);
  const now = await C.evaluate("__sternwarte.D.jetzt"), T = () => C.evaluate("__sternwarte.ring.zielT()");   // the page's own now: a running service answers each request with a newer one

  // ---- figures against the payload ----
  const stars = data.stars.filter((s) => Date.parse(s.at) <= now).length;
  ok("head of the galaxy = stars in the payload", digits(await C.evaluate("document.getElementById('zahl').textContent")) === String(stars), `${stars}`);
  await key("t"); await wait(200);
  const rows = JSON.parse(await C.evaluate("JSON.stringify([...document.querySelectorAll('#tabelle tbody tr')].map(r => [...r.children].map(c => c.textContent)))"));
  const by = Object.fromEntries(rows.map((r) => [r[0].split(" ")[0], r]));
  ok("table of the galaxy has a row for every repository", data.repos.every((r) => by[r.name]), JSON.stringify(Object.keys(by)).slice(0, 200));
  const num = (v) => (v == null ? "–" : String(v));
  ok("its stars equal the summaries", data.repos.every((r) => digits(by[r.name]?.[1]) === digits(num(r.summary.stars))));
  ok("its visitors of 7 days equal the summaries", data.repos.every((r) => (r.summary.visitors.last7 == null ? by[r.name]?.[3].startsWith("–") : digits(by[r.name]?.[3]) === String(r.summary.visitors.last7))));
  ok("unknown downloads are a dash, not 0", data.repos.every((r) => (r.summary.downloads == null ? by[r.name]?.[6] === "–" : digits(by[r.name]?.[6]) === String(r.summary.downloads))));
  ok("links in the table are safe", await C.evaluate("[...document.querySelectorAll('#tabelle a')].every(a => /^https?:/.test(a.href) && a.rel === 'noopener noreferrer')"));
  await key("Escape"); await wait(150);
  ok("Esc closes the table", await C.evaluate("document.getElementById('tabelle').hidden"));

  // ---- keys and the wheel ----
  const t0 = await T(); await key("ArrowLeft"); await wait(100);
  ok("arrow left goes back one day", Math.abs((await T()) - (t0 - DAY)) < 1000, `${(await T()) - t0}`);
  await key("ArrowRight", { shiftKey: true }); await wait(100);
  ok("shift and arrow right goes forward one hour", Math.abs((await T()) - (t0 - DAY + 36e5)) < 1000);
  await key("End"); await wait(100);
  ok("End returns to now and never beyond", Math.abs((await T()) - now) < 1000);
  await key("ArrowRight"); await wait(100);
  ok("nothing lies in the future", (await T()) <= now + 1000);
  ok("the wheel is a slider with a value", await C.evaluate("(r => r.getAttribute('role') === 'slider' && +r.getAttribute('aria-valuemax') > 0 && !!r.getAttribute('aria-valuetext'))(document.getElementById('ring'))"));

  // ---- every view opens by its key and has a table ----
  for (const [k, id] of [["v", "verlauf"], ["c", "anteile"], ["s", "stunden"], ["b", "besucher"], ["h", "herkunft"], ["u", "umlauf"], ["w", "erw"], ["g", "himmel"]]) {
    await key(k); await C.evaluate(STANDS);
    const open = (await C.evaluate("__sternwarte.S.ansicht")) === id; await key("t"); await wait(150);
    const table = await C.evaluate("(t => !t.hidden && !!t.querySelector('caption') && t.querySelector('caption').textContent.length > 3 && t.querySelectorAll('th').length > 1)(document.getElementById('tabelle'))");
    const raw = await C.evaluate("/undefined|NaN|\\b(haupt|rad|raum|umlauf|erw)\\.[a-z]/.test(document.getElementById('tabelle').innerText)");
    ok(`view ${id}: opens with ${k.toUpperCase()}, has a table, shows no raw value`, open && table && !raw); await key("t"); await wait(100);
  }
  ok("the bar lists eight views", (await C.evaluate("document.querySelectorAll('#ansichten button').length")) === 8);
  if (data.event) { await C.load("a=umlauf&still=1&lang=en", 1200); await C.evaluate(STANDS);
    const head = digits(await C.evaluate("document.getElementById('zahl').textContent")); ok("head of the orbit = downloads of all releases", data.total.downloads == null ? head === "" : head === String(data.total.downloads), head); }

  // ---- the tables of the views against sums over the payload ----
  const table = async (view) => { await C.load(`a=${view}&still=1&lang=en`, 1200); await C.evaluate(STANDS); return JSON.parse(await C.evaluate("JSON.stringify(__sternwarte.ansicht().tabelle().zeilen)")); };
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10), plain = (cell) => String(cell).replace(/<[^>]+>/g, "");
  if (data.repos.length) {
    const growth = await table("verlauf"), mine = (name) => data.stars.filter((x) => x.repo === name && Date.parse(x.at) <= now).length;
    ok("growth: stars of each repository = stars in the payload", data.repos.every((r) => growth.some((z) => plain(z[0]).startsWith(r.name.slice(0, 14)) && digits(plain(z[1])) === String(mine(r.name)))));
    const visitors = await table("besucher"), day0 = Math.floor(now / DAY) * DAY, perDay = new Map();
    for (const x of data.traffic) if (x.kind === "views") perDay.set(x.day, (perDay.get(x.day) || 0) + x.uniques);
    const wrong = visitors.map((z, k) => [iso(day0 - k * DAY), plain(z[1])]).filter(([day, cell]) => (/^[0-9.,]+$/.test(cell) ? digits(cell) !== String(perDay.get(day)) : perDay.has(day) && day <= data.window_end));
    ok("visitors: every day shows the sum of the payload, and no known day is missing", wrong.length === 0, JSON.stringify(wrong.slice(0, 3)));
    const orbit = (await table("umlauf")).at(-1).map(plain), total = data.total, same = (cell, value) => (value == null ? !/^[+−-]?[0-9]/.test(cell) : digits(cell.split(" (")[0]) === String(Math.abs(value)));
    ok("orbit: cloners and clones of 7 days = summary", same(orbit[5], total.cloners.last7) && same(orbit[6], total.clones.last7), orbit.slice(5, 7).join(" / "));
    ok("orbit: downloads and their change in 7 days = summary", same(orbit[1], total.downloads) && same(orbit[2], total.downloads_7d), orbit.slice(1, 3).join(" / "));
    ok("orbit: open issues and pull requests = summary", same(orbit[7], total.open_issues) && same(orbit[8], total.open_prs), orbit.slice(7, 9).join(" / "));
    ok("orbit: PyPI requests of 30 days = summary", total.pypi ? same(orbit[3], total.pypi.last30) && same(orbit[4], total.pypi.last30_with_system) : !/^[0-9]/.test(orbit[3]), orbit.slice(3, 5).join(" / "));
    const origin = (await table("herkunft")).map((z) => z.map(plain)), sum = origin.find((z) => /^100/.test(z[2] || ""));
    if (sum && (await C.evaluate("__sternwarte.D.kornJe")) === 1) { const days14 = Array.from({ length: 14 }, (_, k) => iso(Date.parse(data.window_end) - k * DAY)); ok("origin: visitors of the 14 days = sum of the payload", digits(sum[1]) === String(days14.reduce((n, d) => n + (perDay.get(d) || 0), 0)), sum[1]); }
    const hours = await table("stunden"), today = data.stars.filter((x) => x.at.slice(0, 10) === iso(now) && Date.parse(x.at) <= now).length;
    ok("hours: one row for each star of today", hours.length === today, `${hours.length} / ${today}`);
  }

  // ---- mentions ----
  await C.load("a=erw&still=1&lang=en", 1400); await C.evaluate(STANDS);
  const known = data.publications.filter((p) => !p.found_at || Date.parse(p.found_at) <= now).length;
  ok("head of the mentions = publications known now", digits((await C.evaluate("document.getElementById('zahl').textContent")).split(" ")[0]) === String(known), `${known}`);
  ok("links in the mentions are safe", await C.evaluate("[...document.querySelectorAll('#erw a, #erw-links a')].every(a => /^https?:/.test(a.href) && /noopener/.test(a.rel) && /noreferrer/.test(a.rel))"));
  ok("no markup of strangers became an element", await C.evaluate("document.querySelectorAll('img, iframe, object, embed, script:not([src=\"instrument.js\"])').length === 0"));

  // ---- sources and warnings ----
  await C.load("intro=0&still=1&lang=en", 1300); await C.evaluate("document.getElementById('qknopf').click()"); await wait(150);
  const panel = await C.evaluate("document.getElementById('qtafel').innerText");
  ok("the panel names every warning", data.alerts.every((a) => panel.includes(a.en.title)), `${data.alerts.length}`);
  ok("links of warnings are safe", await C.evaluate("[...document.querySelectorAll('#qtafel a')].every(a => /^https?:/.test(a.href) && a.rel === 'noopener noreferrer')"));

  // ---- languages ----
  await C.load("intro=0&still=1&lang=de", 1300); const de = await C.evaluate("document.getElementById('ansichten').innerText + document.documentElement.lang");
  ok("German and English differ and set the language of the page", /Galaxie/.test(de) && de.endsWith("de") && !/Galaxy/.test(de));

  // ---- reduced motion: once it stands, nothing is drawn any more ----
  await C.load("a=verlauf&still=1&lang=en", 1500); await C.evaluate(STANDS); await wait(1800);
  const a = await C.evaluate("__sternwarte.zahlen().zeiten.length"); await wait(900); const b = await C.evaluate("__sternwarte.zahlen().zeiten.length");
  ok("with reduced motion the page stops drawing when nothing changes", b - a <= 2 || b === 240, `${a} -> ${b}`);

  // ---- without WebGL: sentences, wheel, sources and tables remain ----
  await C.load("ohnegl=1&lang=en", 1500);
  ok("without WebGL the head still counts the stars", digits(await C.evaluate("document.getElementById('zahl').textContent")) === String(stars));
  ok("without WebGL the page says so", /WebGL/.test(await C.evaluate("document.getElementById('legende').textContent")));
  await key("t"); await wait(200);
  ok("without WebGL the table opens", await C.evaluate("!document.getElementById('tabelle').hidden && document.querySelectorAll('#tabelle tbody tr').length >= " + Math.min(1, data.repos.length)));
  await key("Escape"); await key("ArrowLeft"); await wait(200);
  ok("without WebGL the wheel turns", Math.abs((await T()) - ((await C.evaluate("__sternwarte.D.jetzt")) - DAY)) < 1000);

  ok("nothing in the console, nothing refused by the content security policy", C.errors.length === 0, [...new Set(C.errors)].join(" | "));
  console.log(problems.length ? `${problems.length} PROBLEMS` : "all checks passed");
} finally { C.end(); }
process.exit(problems.length ? 1 : 0);
