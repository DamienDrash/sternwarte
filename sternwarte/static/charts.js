// Glowing charts as SVG: lines with crosshair, keyboard access, gaps for unknown days and a table twin; rings; bars.
import { day, number, t } from "./i18n.js";

const NS = "http://www.w3.org/2000/svg";
const W = 640;
const H = 280;
const PAD = { left: 38, right: 16, top: 36, bottom: 24 };
let ids = 0;

export function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (value != null && value !== false) node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.filter((c) => c != null));
  return node;
}
function svg(tag, attributes = {}, text) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text != null) node.textContent = text;
  return node;
}

/** Every colour has a brighter partner of the same family, so a gradient never looks like another series. */
const BRIGHT = {
  "#338ced": "#46dcff", "#e76624": "#ffb04d", "#00a888": "#5cf5bd", "#d28e05": "#ffe173",
  "#e24d8b": "#ff9ed2", "#0aac23": "#a5ee5a", "#9887ef": "#d9a2ff", "#eb6263": "#ffaf9e",
};
const bright = (color) => BRIGHT[color] ?? "#c9d0e6";

function gradient(defs, box, stops) {
  const id = `g${ids++}`;
  const node = svg("linearGradient", { id, gradientUnits: "userSpaceOnUse", ...box });
  node.append(...stops.map(([offset, color, opacity = 1]) => svg("stop", { offset, "stop-color": color, "stop-opacity": opacity })));
  defs.append(node);
  return `url(#${id})`;
}

/** Splits the values at unknown days. */
function runs(values, x, y) {
  const out = [];
  values.forEach((v, i) => {
    if (v == null) return;
    if (i === 0 || values[i - 1] == null) out.push([]);
    out.at(-1).push([x(i), y(v)]);
  });
  return out;
}

/** A monotone cubic curve: smooth, but never above or below the values it connects. */
function curve(points) {
  const n = points.length;
  const slope = points.slice(1).map((p, i) => (p[1] - points[i][1]) / (p[0] - points[i][0]));
  const tangent = points.map((_, i) => {
    if (i === 0) return slope[0] ?? 0;
    if (i === n - 1) return slope[i - 1];
    const [a, b] = [slope[i - 1], slope[i]];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  let path = `M${points[0].map((c) => c.toFixed(1))}`;
  for (let i = 1; i < n; i++) {
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    const h = (x1 - x0) / 3;
    path += `C${[x0 + h, y0 + h * tangent[i - 1], x1 - h, y1 - h * tangent[i], x1, y1].map((c) => c.toFixed(1))}`;
  }
  return path;
}
const area = (points, floor) => `${curve(points)}V${floor}H${points[0][0].toFixed(1)}Z`;

function glowDot(cx, cy, color) {
  const g = svg("g", { class: "glowdot" });
  g.append(svg("circle", { cx, cy, r: 11, fill: color, opacity: 0.22 }), svg("circle", { cx, cy, r: 6.5, fill: color, opacity: 0.45 }), svg("circle", { cx, cy, r: 3.4, fill: "#fff" }));
  return g;
}

/** A small curve without axes for a key figure. */
export function spark(values, color) {
  const known = values.filter((v) => v != null);
  if (known.length < 3) return null;
  const [low, high] = [Math.min(...known), Math.max(...known)];
  const node = svg("svg", { viewBox: "0 0 120 40", class: "spark", "aria-hidden": "true" });
  const defs = svg("defs");
  node.append(defs);
  const parts = runs(values, (i) => 4 + (i / (values.length - 1)) * 108, (v) => 33 - ((v - low) / (high - low || 1)) * 25);
  const line = gradient(defs, { x1: 0, x2: 120, y1: 0, y2: 0 }, [[0, color], [1, bright(color)]]);
  const fill = gradient(defs, { x1: 0, x2: 0, y1: 5, y2: 40 }, [[0, color, 0.35], [1, color, 0]]);
  for (const part of parts) node.append(svg("path", { d: area(part, 40), fill }), svg("path", { d: curve(part), class: "glow", style: `--c:${color}`, stroke: line, "stroke-width": 2 }));
  node.append(svg("circle", { cx: parts.at(-1).at(-1)[0], cy: parts.at(-1).at(-1)[1], r: 2.6, fill: "#fff" }));
  return node;
}

/** Seven days before an event and the days after it; the dashed line is the average before. */
export function beforeAfter({ values, average, color, label }) {
  const top = Math.max(1, ...values.map((v) => v ?? 0));
  const x = (i) => 5 + (i / (values.length - 1)) * 130;
  const y = (v) => 40 - (v / top) * 30;
  const node = svg("svg", { viewBox: "0 0 140 46", class: "ba", role: "img", "aria-label": label });
  const defs = svg("defs");
  const fill = gradient(defs, { x1: 0, x2: 0, y1: 5, y2: 40 }, [[0, color, 0.45], [1, color, 0]]);
  node.append(defs, svg("line", { x1: x(7), x2: x(7), y1: 8, y2: 40, class: "stem" }), svg("path", { d: `M${x(7)},1l4,4l-4,4l-4,-4z`, fill: "var(--ink)" }));
  if (average != null) node.append(svg("line", { x1: 5, x2: 135, y1: y(average), y2: y(average), class: "usual" }));
  const part = (from, to, stroke, shade) => {
    for (const run of runs(values.map((v, i) => (i >= from && i <= to ? v : null)), x, y)) {
      if (run.length === 1) { node.append(svg("circle", { cx: run[0][0], cy: run[0][1], r: 2, fill: stroke })); continue; }
      if (shade) node.append(svg("path", { d: area(run, 40), fill }));
      node.append(svg("path", { d: curve(run), class: shade ? "glow" : "line", style: `--c:${color}`, stroke, "stroke-width": 2 }));
    }
  };
  part(0, 7, "var(--other)", false);
  part(7, 14, bright(color), true);
  return node;
}

/** Rings of shares. groups: [{label, parts: [{name, color, value}]}]; `focus` brings one name to the front. */
export function ringCard({ title, sub, groups, focus }) {
  const R = 60;
  const turn = 2 * Math.PI * R;
  const percent = (value, total) => `${number(Math.round((100 * value) / total))} %`;
  const rings = groups.map(({ label, parts }) => {
    const known = parts.filter((p) => p.value > 0).sort((a, b) => b.value - a.value);
    const total = known.reduce((n, p) => n + p.value, 0);
    const chosen = known.find((p) => p.name === focus);
    const middle = !total ? t("never") : focus ? percent(chosen?.value ?? 0, total) : number(total);
    const node = svg("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${label}: ${known.map((p) => `${p.name} ${percent(p.value, total)}`).join(", ") || t("none")}` });
    const defs = svg("defs");
    node.append(defs, svg("circle", { cx: 80, cy: 80, r: 75, class: "rim" }), svg("circle", { cx: 80, cy: 80, r: R, class: "track" }));
    let from = 0;
    for (const p of known) {
      const length = (p.value / total) * turn;
      const gap = known.length > 1 ? Math.min(3, length / 3) : 0;
      const [a, b] = [from, from + length].map((s) => s / R);
      const at = (angle) => [80 + R * Math.cos(angle), 80 + R * Math.sin(angle)];
      const [[x1, y1], [x2, y2]] = [at(a), at(Math.min(b, a + Math.PI))];
      const arc = svg("circle", {
        cx: 80, cy: 80, r: R, fill: "none", stroke: gradient(defs, { x1, y1, x2, y2 }, [[0, p.color], [1, bright(p.color)]]), "stroke-width": 15,
        "stroke-dasharray": `${length - gap} ${turn - length + gap}`, "stroke-dashoffset": -from, class: focus && p !== chosen ? "arc dim" : "arc", style: `--c:${p.color}`,
      });
      arc.addEventListener("pointermove", (event) => showTip(event, p.name, [`${label}: ${number(p.value)} (${percent(p.value, total)})`]));
      arc.addEventListener("pointerleave", () => showTip());
      node.append(arc);
      from += length;
    }
    node.append(svg("text", { x: 80, y: 90, "text-anchor": "middle", class: "middle" }, middle));
    const list = chosen ? [chosen] : known.slice(0, 3);
    return el("figure", {}, node, el("figcaption", {}, el("b", {}, label), ...list.map((p) => el("span", {}, dot(p.color), `${p.name} ${percent(p.value, total)}`))));
  });
  return el("article", { class: "card wide" }, el("h2", {}, title), el("p", { class: "sub" }, sub), el("div", { class: "rings" }, ...rings));
}

const tip = document.getElementById("tip");
export function showTip(event, title, lines) {
  if (!title) return void (tip.hidden = true);
  tip.replaceChildren(el("b", {}, title), ...lines.map((l) => el("div", {}, ...[l].flat())));
  tip.hidden = false;
  const box = tip.getBoundingClientRect();
  tip.style.left = `${Math.min(event.clientX + 14, innerWidth - box.width - 8)}px`;
  tip.style.top = `${Math.max(8, Math.min(event.clientY + 14, innerHeight - box.height - 8))}px`;
}
export const dot = (color) => el("span", { class: "dot", style: `background:${color}` });

function scale(max) {
  const raw = Math.max(max, 1) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = Math.max(1, [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= raw && Number.isInteger(s)) ?? Math.ceil(raw));
  return { step, top: step * Math.max(1, Math.ceil(max / step)) };
}

/** series: [{name, color, values: (number|null)[]}] over `days`; marks: [{day, label, kind}] */
export function lineCard({ title, sub, days, series, marks = [], wide = false, endLabels = false }) {
  const card = el("article", { class: wide ? "card wide" : "card" }, el("h2", {}, title), el("p", { class: "sub" }, sub));
  if (!days.length || !series.some((s) => s.values.some((v) => v != null))) {
    card.append(el("p", { class: "empty" }, t("none")));
    return card;
  }
  if (series.length > 1) card.append(el("div", { class: "legend" }, ...series.map((s) => el("span", {}, dot(s.color), s.name))));
  const small = innerWidth < 700; // the drawing is scaled to the card, so a phone gets a narrower one with readable text
  const width = small ? 390 : wide ? W * 2 : W;
  const floor = H - PAD.bottom;
  const right = endLabels ? 130 : PAD.right;
  const { step, top } = scale(Math.max(...series.flatMap((s) => s.values.map((v) => v ?? 0))));
  const x = (i) => PAD.left + (days.length < 2 ? 0.5 : i / (days.length - 1)) * (width - PAD.left - right);
  const y = (v) => H - PAD.bottom - (v / top) * (H - PAD.top - PAD.bottom);
  const chart = svg("svg", { viewBox: `0 0 ${width} ${H}`, role: "img", tabindex: 0, "aria-label": `${title}. ${sub}` });
  const defs = svg("defs");
  chart.append(defs);
  for (let v = 0; v <= top; v += step) {
    chart.append(svg("line", { x1: PAD.left, x2: width - right, y1: y(v), y2: y(v), class: v ? "gridline" : "axis" }));
    chart.append(svg("text", { x: PAD.left - 8, y: y(v) + 4, "text-anchor": "end" }, number(v)));
  }
  const ticks = Math.min(days.length, small ? 3 : wide ? 9 : 5);
  for (const i of new Set(Array.from({ length: ticks }, (_, k) => Math.round((k * (days.length - 1)) / Math.max(1, ticks - 1))))) {
    chart.append(svg("line", { x1: x(i), x2: x(i), y1: PAD.top, y2: floor, class: "gridline" }));
    chart.append(svg("text", { x: x(i), y: H - 5, "text-anchor": i === 0 ? "start" : i === days.length - 1 ? "end" : "middle" }, day(days[i])));
  }
  for (const mark of marks) {
    const i = days.indexOf(mark.day);
    if (i < 0) continue;
    chart.append(svg("line", { x1: x(i), x2: x(i), y1: PAD.top, y2: floor, class: "stem" }));
    const own = mark.kind === "publication";
    const shape = own ? `M${x(i)},${PAD.top - 13}l6,6l-6,6l-6,-6z` : `M${x(i) - 5},${PAD.top - 9}h10l-5,8z`;
    chart.append(svg("path", { d: shape, fill: own ? "#ffe173" : "var(--ink2)" }));
  }
  const lines = [];
  for (const s of series) {
    const fill = gradient(defs, { x1: 0, x2: 0, y1: PAD.top, y2: floor }, [[0, s.color, endLabels && series.length > 1 ? 0.22 : 0.5], [1, s.color, 0]]);
    const stroke = gradient(defs, { x1: PAD.left, x2: width - right, y1: 0, y2: 0 }, [[0, s.color], [1, bright(s.color)]]);
    for (const part of runs(s.values, x, y)) {
      if (part.length === 1) lines.push(svg("circle", { cx: part[0][0], cy: part[0][1], r: 3, fill: s.color }));
      else {
        chart.append(svg("path", { d: area(part, floor), fill, class: "area" }));
        lines.push(svg("path", { d: curve(part), pathLength: 1, class: "glow draw", style: `--c:${s.color}`, stroke, "stroke-width": 2.6 }));
      }
    }
  }
  chart.append(...lines);
  if (!endLabels) {
    // The highest day of each series, unless its label would cover another one.
    const placed = [];
    for (const s of series) {
      const best = Math.max(...s.values.map((v) => v ?? -1));
      if (best <= 0) continue;
      const i = s.values.lastIndexOf(best);
      const [cx, cy] = [x(i), y(best)];
      chart.append(svg("line", { x1: cx, x2: cx, y1: cy, y2: floor, class: "stem" }), glowDot(cx, cy, s.color));
      const label = number(best);
      const half = label.length * 3.7 + 9;
      const lx = Math.max(PAD.left + half, Math.min(width - half, cx));
      if (placed.some(([px, py, ph]) => Math.abs(px - lx) < ph + half && Math.abs(py - cy) < 26)) continue;
      placed.push([lx, cy, half]);
      chart.append(svg("rect", { x: lx - half, y: cy - 33, width: 2 * half, height: 19, rx: 9.5, class: "pill", stroke: s.color }));
      chart.append(svg("text", { x: lx, y: cy - 19, "text-anchor": "middle", class: "peak" }, label));
    }
  }
  if (endLabels) {
    let last = -Infinity;
    for (const s of [...series].sort((a, b) => b.values.at(-1) - a.values.at(-1))) {
      const end = y(s.values.at(-1));
      last = Math.max(end + 4, last + 16);
      chart.append(glowDot(width - right, end, s.color));
      chart.append(svg("circle", { cx: width - right + 20, cy: last - 4, r: 4, fill: s.color }));
      chart.append(svg("text", { x: width - right + 29, y: last }, `${s.name} ${number(s.values.at(-1))}`));
    }
  }
  const cross = svg("line", { y1: PAD.top, y2: H - PAD.bottom, class: "axis", visibility: "hidden" });
  const dots = series.map((s) => svg("circle", { r: 4.5, fill: s.color, stroke: "var(--surface)", "stroke-width": 2, visibility: "hidden" }));
  chart.append(cross, ...dots);
  let at = days.length - 1;
  const show = (i, event) => {
    at = i;
    cross.setAttribute("x1", x(i));
    cross.setAttribute("x2", x(i));
    cross.setAttribute("visibility", "visible");
    series.forEach((s, k) => {
      const v = s.values[i];
      dots[k].setAttribute("visibility", v == null ? "hidden" : "visible");
      if (v != null) dots[k].setAttribute("cy", y(v));
      dots[k].setAttribute("cx", x(i));
    });
    const released = marks.filter((m) => m.day === days[i]).map((m) => (m.kind === "publication" ? `◆ ${m.label}` : `▼ ${t("release")} ${m.label}`));
    const values = series.map((s) => [dot(s.color), `${s.name}: ${number(s.values[i])}`]);
    showTip(event, day(days[i], { weekday: "short", day: "numeric", month: "long" }), [...values, ...released]);
  };
  const hide = () => {
    for (const node of [cross, ...dots]) node.setAttribute("visibility", "hidden");
    showTip();
  };
  chart.addEventListener("pointermove", (e) => {
    const box = chart.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * width;
    show(Math.max(0, Math.min(days.length - 1, Math.round(((px - PAD.left) / (width - PAD.left - right)) * (days.length - 1)))), e);
  });
  chart.addEventListener("pointerleave", hide);
  chart.addEventListener("blur", hide);
  chart.addEventListener("keydown", (e) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const box = chart.getBoundingClientRect();
    const next = Math.max(0, Math.min(days.length - 1, at + move));
    show(next, { clientX: box.left + (x(next) / width) * box.width, clientY: box.top + 20 });
  });
  card.append(chart, tableTwin(days, series));
  return card;
}

function tableTwin(days, series) {
  const details = el("details", {}, el("summary", {}, t("showTable")));
  details.addEventListener("toggle", () => {
    if (!details.open || details.children.length > 1) return;
    const head = el("tr", {}, ...[t("day"), ...series.map((s) => s.name)].map((h) => el("th", { scope: "col" }, h)));
    const rows = days.map((d, i) => el("tr", {}, el("td", {}, day(d)), ...series.map((s) => el("td", {}, number(s.values[i])))));
    details.append(el("div", { class: "scroll" }, el("table", {}, el("thead", {}, head), el("tbody", {}, ...rows.reverse()))));
  });
  return details;
}

export function barCard({ title, sub, rows, tone = "" }) {
  const card = el("article", { class: "card" }, el("h2", {}, title), el("p", { class: "sub" }, sub));
  if (!rows.length) card.append(el("p", { class: "empty" }, t("none")));
  const max = Math.max(1, ...rows.map((r) => r.value));
  const grid = el("div", { class: "bars" });
  for (const [i, r] of rows.entries()) {
    grid.append(
      el("span", { class: "rank" }, String(i + 1).padStart(2, "0")),
      el("span", { class: "n", title: r.name }, r.name),
      el("span", { class: "groove" }, el("div", { class: `b ${tone}`, style: `width:${(100 * r.value) / max}%` })),
      el("span", { class: "v" }, number(r.value)),
    );
  }
  card.append(grid);
  return card;
}
