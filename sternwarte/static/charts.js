// Line charts as SVG with crosshair, keyboard access, gaps for unknown days and a table twin.
import { day, number, t } from "./i18n.js";

const NS = "http://www.w3.org/2000/svg";
const W = 640;
const H = 250;
const PAD = { left: 38, right: 14, top: 14, bottom: 24 };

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

/** series: [{name, color, values: (number|null)[]}] over `days`; marks: [{day, label}] */
export function lineCard({ title, sub, days, series, marks = [], wide = false, endLabels = false }) {
  const card = el("article", { class: wide ? "card wide" : "card" }, el("h2", {}, title), el("p", { class: "sub" }, sub));
  if (!days.length || !series.some((s) => s.values.some((v) => v != null))) {
    card.append(el("p", { class: "empty" }, t("none")));
    return card;
  }
  if (series.length > 1) card.append(el("div", { class: "legend" }, ...series.map((s) => el("span", {}, dot(s.color), s.name))));
  const width = wide ? W * 2 : W;
  const right = endLabels ? 130 : PAD.right;
  const { step, top } = scale(Math.max(...series.flatMap((s) => s.values.map((v) => v ?? 0))));
  const x = (i) => PAD.left + (days.length < 2 ? 0.5 : i / (days.length - 1)) * (width - PAD.left - right);
  const y = (v) => H - PAD.bottom - (v / top) * (H - PAD.top - PAD.bottom);
  const chart = svg("svg", { viewBox: `0 0 ${width} ${H}`, role: "img", tabindex: 0, "aria-label": `${title}. ${sub}` });
  for (let v = 0; v <= top; v += step) {
    chart.append(svg("line", { x1: PAD.left, x2: width - right, y1: y(v), y2: y(v), class: v ? "gridline" : "axis" }));
    chart.append(svg("text", { x: PAD.left - 8, y: y(v) + 4, "text-anchor": "end" }, number(v)));
  }
  const ticks = Math.min(days.length, wide ? 9 : 5);
  for (const i of new Set(Array.from({ length: ticks }, (_, k) => Math.round((k * (days.length - 1)) / Math.max(1, ticks - 1))))) {
    chart.append(svg("text", { x: x(i), y: H - 5, "text-anchor": i === 0 ? "start" : i === days.length - 1 ? "end" : "middle" }, day(days[i])));
  }
  for (const mark of marks) {
    const i = days.indexOf(mark.day);
    if (i >= 0) chart.append(svg("path", { d: `M${x(i) - 5},${PAD.top - 9}h10l-5,8z`, fill: "var(--ink2)" }));
  }
  for (const s of series) {
    let path = "";
    s.values.forEach((v, i) => {
      if (v == null) return;
      const joined = i > 0 && s.values[i - 1] != null;
      path += `${joined ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      if (!joined && s.values[i + 1] == null) chart.append(svg("circle", { cx: x(i), cy: y(v), r: 3, fill: s.color }));
    });
    chart.append(svg("path", { d: path, fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
  }
  if (endLabels) {
    let floor = -Infinity;
    for (const s of [...series].sort((a, b) => b.values.at(-1) - a.values.at(-1))) {
      floor = Math.max(y(s.values.at(-1)) + 4, floor + 15);
      chart.append(svg("circle", { cx: width - right + 10, cy: floor - 4, r: 4, fill: s.color }));
      chart.append(svg("text", { x: width - right + 19, y: floor }, `${s.name} ${number(s.values.at(-1))}`));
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
    const released = marks.filter((m) => m.day === days[i]).map((m) => `▼ ${t("release")} ${m.label}`);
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

export function barCard({ title, sub, rows }) {
  const card = el("article", { class: "card" }, el("h2", {}, title), el("p", { class: "sub" }, sub));
  if (!rows.length) card.append(el("p", { class: "empty" }, t("none")));
  const max = Math.max(1, ...rows.map((r) => r.value));
  const grid = el("div", { class: "bars" });
  for (const r of rows) {
    grid.append(
      el("span", { class: "n", title: r.name }, r.name),
      el("span", {}, el("div", { class: "b", style: `width:${(100 * r.value) / max}%` })),
      el("span", { class: "v" }, number(r.value)),
    );
  }
  card.append(grid);
  return card;
}
