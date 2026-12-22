import { barCard, beforeAfter, dot, el, lineCard, ringCard, showTip, spark } from "./charts.js";
import { Galaxy } from "./galaxy.js";
import { day, lang, number, t, toggleLang } from "./i18n.js";

const $ = (id) => document.getElementById(id);
const COLORS = Array.from({ length: 8 }, (_, i) => getComputedStyle(document.documentElement).getPropertyValue(`--s${i}`).trim());
const color = (slot) => COLORS[slot] ?? "#8a93ad";
const DAY = 86400000;
const RANGES = [14, 30, 90, 0];
const state = { repo: null, range: 30 };
let data;
let galaxy;
let playing = 0;

const summary = () => (state.repo ? data.repos.find((r) => r.name === state.repo).summary : data.total);

function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  state.repo = data.repos.some((r) => r.name === p.get("repo")) ? p.get("repo") : null;
  if (RANGES.includes(Number(p.get("range") ?? NaN))) state.range = Number(p.get("range"));
}
function select(change) {
  Object.assign(state, change);
  const p = new URLSearchParams({ ...(state.repo && { repo: state.repo }), range: state.range });
  history.replaceState(null, "", `#${p}`);
  render();
}

function dayList(first) {
  const end = Date.parse(data.window_end);
  const start = state.range ? Math.max(end - (state.range - 1) * DAY, Date.parse(first)) : Date.parse(first);
  const out = [];
  for (let d = start; d <= end; d += DAY) out.push(new Date(d).toISOString().slice(0, 10));
  return out;
}

function arrow(now, before) {
  if (now == null || before == null) return null;
  if (!before) return now ? { cls: "up", text: `▲ ${number(now)}` } : { cls: "", text: "±0" };
  const change = Math.round((100 * (now - before)) / before);
  return { cls: change > 0 ? "up" : change < 0 ? "down" : "", text: `${change > 0 ? "▲ +" : change < 0 ? "▼ −" : "±"}${number(Math.abs(change))} %` };
}

function renderFilters() {
  const button = (label, pressed, onclick, slot) =>
    el("button", { type: "button", "aria-pressed": String(pressed), onclick }, slot == null ? null : dot(color(slot)), label);
  $("repos").setAttribute("aria-label", t("repoFilter"));
  $("ranges").setAttribute("aria-label", t("rangeFilter"));
  $("repos").replaceChildren(
    button(t("all"), !state.repo, () => select({ repo: null })),
    ...data.repos.map((r) => button(r.name, state.repo === r.name, () => select({ repo: r.name }), r.slot)),
  );
  $("ranges").replaceChildren(...RANGES.map((n) => button(n ? t("days", n) : t("ever"), state.range === n, () => select({ range: n }))));
}

function renderAlerts() {
  const shown = data.alerts.filter((a) => !state.repo || !a.repo || a.repo === state.repo);
  $("alerts").replaceChildren(
    ...shown.map((a) => {
      const title = a[lang].title;
      return el("li", {},
        el("span", { class: `badge ${a.severity}` }, t("severity")[a.severity]),
        el("strong", {}, a.url ? el("a", { href: a.url, target: "_blank", rel: "noopener" }, title) : title),
        el("p", {}, a[lang].action));
    }),
    ...(shown.length ? [] : [el("li", {}, el("span", { class: "badge chance" }, "✓"), el("strong", {}, t("noAlerts")))]),
  );
}

function renderTiles() {
  const s = summary();
  const tile = (label, value, sub, cls = "", curve = null) =>
    el("div", { class: "tile" }, el("span", {}, label), el("strong", {}, value), el("small", { class: cls }, sub), curve);
  const end = Date.parse(data.window_end);
  const recent = Array.from({ length: 14 }, (_, i) => new Date(end - (13 - i) * DAY).toISOString().slice(0, 10));
  const mine = (r) => !state.repo || r.repo === state.repo;
  const daily = (rows, field, slot) => {
    const by = Map.groupBy(rows.filter(mine), (r) => r.day);
    return spark(recent.map((d) => by.get(d)?.reduce((n, r) => n + r[field], 0) ?? null), COLORS[slot]);
  };
  const traffic = (kind) => data.traffic.filter((r) => r.kind === kind);
  const stars = data.stars.filter(mine).map((r) => r.at.slice(0, 10));
  const starCurve = spark(recent.map((d) => stars.filter((s) => s <= d).length), COLORS[3]);
  const week = (label, pair, curve, neutral) => {
    const a = arrow(pair.last7, pair.previous7);
    return tile(label, number(pair.last7), a ? `${a.text} ${t("vsWeek")}` : t("noCompare"), neutral ? "" : a?.cls, curve); // clones are mostly CI: no good or bad
  };
  const gained = (label, total, plus, curve) => tile(label, number(total), plus == null ? t("noCompare") : `${plus > 0 ? "▲ +" : "±"}${number(plus)} ${t("in7")}`, plus > 0 ? "up" : "", curve);
  const pypiTile = (p) => {
    const a = arrow(p.last7, p.previous7);
    const known = p.last30 ? Math.round((100 * p.last30_with_system) / p.last30) : 0;
    const box = tile(t("kPypi"), number(p.last30), [t("pypiKnown", number(p.last30_with_system), known), t("pypiWeek", number(p.last7)) + (a ? ` (${a.text} ${t("vsWeek")})` : "")].join(" · "), "", daily(data.pypi, "downloads", 4));
    box.classList.add("wide");
    return box;
  };
  $("tiles").replaceChildren(
    gained(t("kStars"), s.stars, s.stars_7d, starCurve),
    week(t("kVisitors"), s.visitors, daily(traffic("views"), "uniques", 1)),
    week(t("kViews"), s.views, daily(traffic("views"), "count", 0)),
    week(t("kCloners"), s.cloners, daily(traffic("clones"), "uniques", 6), true),
    gained(t("kDownloads"), s.downloads, s.downloads_7d, daily(data.downloads, "downloads", 2)),
    tile(t("kRate"), s.conversion14 == null ? t("never") : `${number(s.conversion14)} %`, t("rateSub")),
    tile(t("kIssues"), number(s.open_issues), t("prs", s.open_prs)),
    gained(t("kForks"), s.forks, s.forks_7d),
    ...(s.pypi ? [pypiTile(s.pypi)] : []),
  );
}

/** Releases and publications of the chosen repository; for all of them together the marks would cover the chart. */
function marks() {
  if (!state.repo) return [];
  const mine = (rows, label, kind) => rows.filter((r) => r.repo === state.repo && r.published_at).map((r) => ({ day: r.published_at.slice(0, 10), label: label(r), kind }));
  return [...mine(data.releases, (r) => r.tag, "release"), ...mine(data.publications, (p) => p.title, "publication")];
}

function renderPublications() {
  const shown = data.publications.filter((p) => !state.repo || p.repo === state.repo);
  const change = (label, m) => (m ? el("span", {}, `${label} `, el("b", { class: m.clear ? "up" : "" }, `${number(m.before_per_day)} → ${number(m.after_per_day)}`)) : null);
  const row = (p) => {
    const slot = data.repos.find((r) => r.name === p.repo).slot;
    const facts = [
      p.reach == null ? null : t("reach")[p.source === "github" ? "github" : p.source === "x" ? "x" : "points"](number(p.reach)),
      p.comments ? t("comments", number(p.comments)) : null,
      p.visitors_sent_14d == null ? null : t("sent", number(p.visitors_sent_14d)),
      p.dated === "seen" ? t("firstSeen") : null,
    ].filter(Boolean);
    const measured = p.curve && p[p.curve.of];
    return el("li", {},
      el("div", { class: "when" }, el("b", {}, p.published_at ? day(p.published_at) : t("never")), el("span", { class: `source ${p.source}` }, t("source")[p.source] ?? p.source)),
      el("div", { class: "what" },
        el("a", { href: p.url, target: "_blank", rel: "noopener noreferrer" }, p.title === t("source")[p.source] ? t("posts", p.title) : p.title || p.url),
        el("small", {}, dot(color(slot)), [p.repo, ...facts].join(" · "))),
      p.curve ? beforeAfter({ values: p.curve.values, average: measured?.before_per_day, color: COLORS[p.curve.of === "stars" ? 3 : 1], label: t("curve", t(p.curve.of === "stars" ? "kStars" : "visitors")) }) : el("span"),
      el("div", { class: "effect" }, change(t("visitors"), p.visitors), change(t("kStars"), p.stars)),
      el("span", { class: `verdict ${p.verdict}`, title: t("verdictWhy")[p.verdict] }, t("verdict")[p.verdict]));
  };
  const dated = shown.filter((p) => p.published_at);
  const rest = [...dated.slice(8), ...shown.filter((p) => !p.published_at)];
  $("publications").replaceChildren(
    ...(shown.length ? [] : [el("p", { class: "empty" }, t("noPublications"))]),
    el("ul", {}, ...dated.slice(0, 8).map(row)),
    ...(rest.length ? [el("details", { open: !dated.length }, el("summary", {}, t("morePublications", rest.length)), el("ul", {}, ...rest.map(row)))] : []),
  );
}

function trafficCard(kind, title, sub, names) {
  const rows = data.traffic.filter((r) => r.kind === kind && (!state.repo || r.repo === state.repo));
  const days = rows.length ? dayList(rows[0].day) : [];
  const by = Map.groupBy(rows, (r) => r.day);
  const sum = (d, field) => by.get(d)?.reduce((n, r) => n + r[field], 0) ?? null;
  return lineCard({
    title, sub, days, marks: marks(),
    series: [
      { name: names[0], color: COLORS[0], values: days.map((d) => sum(d, "count")) },
      { name: names[1], color: COLORS[1], values: days.map((d) => sum(d, "uniques")) },
    ],
  });
}

function renderCharts() {
  const repos = data.repos.filter((r) => !state.repo || r.name === state.repo);
  const stars = data.stars.filter((s) => !state.repo || s.repo === state.repo);
  const first = repos.map((r) => r.created_at.slice(0, 10)).sort()[0];
  const days = first ? dayList(first) : [];
  const series = repos
    .filter((r) => r.summary.stars || state.repo)
    .map((r) => {
      const mine = stars.filter((s) => s.repo === r.name).map((s) => s.at.slice(0, 10)).sort();
      let i = 0;
      return { name: r.name, color: color(r.slot), values: days.map((d) => { while (mine[i] <= d) i++; return i; }) };
    });
  const share = (label, value) => ({ label, parts: data.repos.map((r) => ({ name: r.name, color: color(r.slot), value: value(r.summary) ?? 0 })) });
  const cards = [
    lineCard({ title: t("cStars"), sub: t("cStarsSub"), days, series, marks: marks(), wide: true, endLabels: true }),
    ringCard({
      title: t("cShare"), sub: t("cShareSub"), focus: state.repo,
      groups: [share(t("kStars"), (s) => s.stars), share(t("kVisitors"), (s) => s.visitors.last7), share(t("kCloners"), (s) => s.cloners.last7), share(t("kDownloads"), (s) => s.downloads)],
    }),
    trafficCard("views", t("cViews"), t("cViewsSub"), [t("views"), t("visitors")]),
    trafficCard("clones", t("cClones"), t("cClonesSub"), [t("clones"), t("cloners")]),
  ];
  const loads = data.downloads.filter((r) => !state.repo || r.repo === state.repo);
  const by = Map.groupBy(loads, (r) => r.day);
  if (by.size >= 3) {
    const list = dayList(loads[0].day);
    const values = list.map((d) => by.get(d)?.reduce((n, r) => n + r.downloads, 0) ?? null);
    cards.push(lineCard({ title: t("cDownloads"), sub: t("cDownloadsSub"), days: list, series: [{ name: t("kDownloads"), color: COLORS[0], values }], wide: true }));
  }
  const pypi = data.pypi.filter((r) => !state.repo || r.repo === state.repo);
  if (pypi.length) {
    const byDay = Map.groupBy(pypi, (r) => r.day);
    const until = pypi.at(-1).day;
    const list = dayList(pypi[0].day);
    // PyPIStats leaves out days without downloads; after its newest day nothing is known.
    const values = (field) => list.map((d) => byDay.get(d)?.reduce((n, r) => n + r[field], 0) ?? (d <= until ? 0 : null));
    cards.push(lineCard({
      title: t("cPypi"), sub: t("cPypiSub"), days: list, marks: marks(), wide: true,
      series: [{ name: t("pypiAll"), color: COLORS[0], values: values("downloads") }, { name: t("pypiSystem"), color: COLORS[1], values: values("with_system") }],
    }));
  }
  $("charts").replaceChildren(...cards);
}

function renderTable() {
  const head = ["tRepo", "tStars", "tStars7", "tVisitors", "tCloners", "tDownloads", ...(data.total.pypi ? ["tPypi"] : []), "tRate", "tIssues", "tPrs", "tRelease"];
  const trend = (now, before) => {
    const a = arrow(now, before);
    return el("td", {}, number(now), a?.cls ? el("span", { class: a.cls }, ` ${a.text.charAt(0)}`) : null);
  };
  const rows = [...data.repos].sort((a, b) => b.summary.stars - a.summary.stars || b.summary.visitors.last7 - a.summary.visitors.last7);
  $("table").replaceChildren(el("table", {},
    el("thead", {}, el("tr", {}, ...head.map((h) => el("th", { scope: "col" }, t(h))))),
    el("tbody", {}, ...rows.map(({ name, slot, url, description, summary: s }) => el("tr", {},
      el("td", { title: description }, dot(color(slot)), el("a", { href: url, target: "_blank", rel: "noopener" }, name)),
      el("td", {}, number(s.stars)), trend(s.stars_7d, s.stars_previous7), trend(s.visitors.last7, s.visitors.previous7), trend(s.cloners.last7, s.cloners.previous7),
      el("td", {}, number(s.downloads)), ...(data.total.pypi ? [el("td", {}, s.pypi ? number(s.pypi.last30) : t("never"))] : []), el("td", {}, s.conversion14 == null ? t("never") : `${number(s.conversion14)} %`),
      el("td", {}, number(s.open_issues)), el("td", {}, number(s.open_prs)), el("td", {}, s.last_release ? day(s.last_release) : t("never"))))),
  ));
}

function renderLists() {
  const top = (rows, name) => {
    const sums = new Map();
    for (const r of rows) if (!state.repo || r.repo === state.repo) sums.set(name(r), (sums.get(name(r)) ?? 0) + r.count);
    return [...sums].map(([n, value]) => ({ name: n, value })).sort((a, b) => b.value - a.value).slice(0, 10);
  };
  $("lists").replaceChildren(
    barCard({ title: t("referrers"), sub: t("referrersSub"), rows: top(data.referrers, (r) => r.name) }),
    barCard({ title: t("paths"), sub: t("pathsSub"), tone: "warm", rows: top(data.paths, (r) => r.name.replace(/^\/[^/]+\/(?=.)/, "")) }),
  );
}

function renderHero(ms = Number(galaxyTime())) {
  const total = data.stars.filter((s) => (!state.repo || s.repo === state.repo) && Date.parse(s.at) <= ms).length;
  $("count").textContent = number(total);
  $("when").textContent = day(ms, { day: "numeric", month: "short", year: "numeric" });
  $("week").textContent = t("week", summary().stars_7d);
  const news = playing && data.publications.find((p) => {
    const age = (ms - Date.parse(p.published_at)) / DAY;
    return age >= 0 && age < 5 && (!state.repo || p.repo === state.repo);
  });
  $("event").textContent = news ? `◆ ${news.repo}: ${news.title}` : "";
  $("play").textContent = t(playing ? "stop" : "play");
}
const galaxyTime = () => galaxy.start + ((galaxy.end - galaxy.start) * $("slider").value) / 1000;

function play() {
  cancelAnimationFrame(playing);
  if (playing) {
    playing = 0;
    $("slider").value = 1000;
    galaxy.setTime(galaxy.end);
    return renderHero();
  }
  const begin = performance.now();
  const span = (galaxy.end - galaxy.start) / DAY;
  const step = (now) => {
    const share = Math.min(1, Math.max(0, now - begin) / 14000);
    $("slider").value = share * 1000;
    const ms = galaxy.start + (galaxy.end - galaxy.start) * share;
    galaxy.setTime(ms, share < 1 ? span * 0.022 : 0);
    playing = share < 1 ? requestAnimationFrame(step) : 0;
    renderHero(ms);
  };
  playing = requestAnimationFrame(step);
}

function render() {
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll("[data-t]")) node.textContent = t(node.dataset.t);
  $("lang").textContent = lang === "de" ? "English" : "Deutsch";
  $("slider").setAttribute("aria-label", t("timeline"));
  $("in").setAttribute("aria-label", t("zoomIn"));
  $("out").setAttribute("aria-label", t("zoomOut"));
  $("demo").hidden = !data.demo;
  $("demo").textContent = t("demo");
  if (data.synced_at) $("sync").textContent = t("synced", new Date(data.synced_at).toLocaleString(lang, { dateStyle: "medium", timeStyle: "short" }));
  if (!galaxy.ok) document.querySelector(".hint").textContent = t("noGl");
  galaxy.setFocus(state.repo);
  renderHero();
  renderFilters();
  renderAlerts();
  renderTiles();
  renderCharts();
  renderPublications();
  renderTable();
  renderLists();
}

async function load() {
  const response = await fetch("api/dashboard.json", { cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  data = await response.json();
  galaxy.setData(data.repos, data.stars, color);
  readHash();
  render();
}

galaxy = new Galaxy($("sky"), $("labels"), {
  onHover: (star, event) => {
    if (star) {
      const [title, line] = galaxy.describe(star);
      showTip(event, title, [line]);
    } else showTip();
  },
  onPick: (name) => select({ repo: name === state.repo ? null : name }),
});
$("play").addEventListener("click", play);
$("slider").addEventListener("input", () => {
  cancelAnimationFrame(playing);
  playing = 0;
  galaxy.setTime(galaxyTime());
  renderHero();
});
$("in").addEventListener("click", () => galaxy.zoom(0.8));
$("out").addEventListener("click", () => galaxy.zoom(1.25));
$("lang").addEventListener("click", () => { toggleLang(); render(); });
addEventListener("hashchange", () => { readHash(); render(); });
matchMedia("(max-width: 699px)").addEventListener("change", () => data && render());
load().catch((error) => {
  console.error(error);
  $("alerts").replaceChildren(el("li", {}, el("span", { class: "badge critical" }, "⛔"), el("strong", {}, t("failed"))));
});
setInterval(() => { if (!document.hidden && !playing) load().catch(console.error); }, 15 * 60000);
