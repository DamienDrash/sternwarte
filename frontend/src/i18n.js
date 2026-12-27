// Two languages, as before: German and English. Each module keeps its sentences in texte/<module>.js;
// this file picks the language and formats dates and numbers. Changing the language reloads the page: the state
// is in the address, so nothing is lost.
import { TEXTE } from "./texte/alle.js";

const gespeichert = (() => { try { return localStorage.getItem("lang"); } catch { return null; } })();
const gewuenscht = new URLSearchParams(location.hash.slice(1)).get("lang") || gespeichert || (navigator.language || "en");
export const lang = gewuenscht.toLowerCase().startsWith("de") ? "de" : "en";
export function wechsleSprache() { try { localStorage.setItem("lang", lang === "de" ? "en" : "de"); } catch {} const p = new URLSearchParams(location.hash.slice(1)); p.delete("lang"); location.hash = p.toString(); location.reload(); }

// t(key, ...values) with a key like haupt.jetzt: a sentence or the result of its function. A missing key shows itself, so that it is found.
export function t(key, ...args) {
  let v = TEXTE[lang]; for (const teil of key.split(".")) v = v == null ? v : v[teil];
  if (v == null) return key;
  return typeof v === "function" ? v(...args) : v;
}
// Text written by strangers (titles, names of sites and pages, tags) goes into the page only through this.
const ERSATZ = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ERSATZ[c]);
// Only http and https addresses become links.
export const sicher = (url) => { try { const u = new URL(String(url)); return u.protocol === "http:" || u.protocol === "https:" ? u.href : null; } catch { return null; } };

const p2 = (n) => String(n).padStart(2, "0");
const WT = { de: ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] }[lang];
const MO = { de: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] }[lang];
const de = lang === "de";
// All moments are shown in UTC, the clock of GitHub's traffic days. The page says so next to the time.
export const fmt = {
  tag: (ms) => { const d = new Date(ms); return de ? `${p2(d.getUTCDate())}.${p2(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}` : `${d.getUTCDate()} ${MO[d.getUTCMonth()]} ${d.getUTCFullYear()}`; },
  kurz: (ms) => { const d = new Date(ms); return de ? `${p2(d.getUTCDate())}.${p2(d.getUTCMonth() + 1)}.` : `${d.getUTCDate()} ${MO[d.getUTCMonth()]}`; },
  wt: (ms) => WT[new Date(ms).getUTCDay()],
  uhr: (ms) => { const d = new Date(ms); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; },
  monat: (ms) => { const d = new Date(ms); return `${MO[d.getUTCMonth()]} ${d.getUTCFullYear()}`; },
  zahl: (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, de ? "." : ","),
  komma: (n, stellen = 1) => n.toFixed(stellen).replace(".", de ? "," : "."),
  dauer: (tage) => t("zeit.dauer", tage),
};
