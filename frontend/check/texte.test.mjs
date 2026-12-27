// Both languages have the same sentences, and no sentence hides in the code. Runs with `npm test`, without a browser.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { TEXTE } from "../src/texte/alle.js";

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const keys = (o, prefix = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, prefix + k + ".") : [`${prefix}${k}:${Array.isArray(v) ? "list" + v.length : typeof v}`]));

test("German and English have the same keys of the same kind", () => {
  assert.deepEqual(keys(TEXTE.de).sort(), keys(TEXTE.en).sort());
});

test("every key the code asks for exists", () => {
  const have = new Set(keys(TEXTE.de).map((k) => k.split(":")[0])), groups = new Set([...have].flatMap((k) => k.split(".").map((_, i, a) => a.slice(0, i + 1).join("."))));
  const missing = [];
  for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".js"))) for (const m of fs.readFileSync(path.join(src, file), "utf8").matchAll(/\bt\("([a-zA-Z0-9_.]+)"\s*[,)+]/g)) {
    const [, key] = m, open = m[0].endsWith("+");   // t("quelle." + kind): the group must exist
    if (!(open ? groups.has(key.replace(/\.$/, "")) : groups.has(key))) missing.push(`${file}: ${key}`);
  }
  assert.deepEqual(missing, []);
});

test("no German sentence is left in the code", () => {
  const found = [];
  for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".js") && f !== "i18n.js")) fs.readFileSync(path.join(src, file), "utf8").split("\n").forEach((line, i) => {
    const code = line.replace(/\/\*.*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/, "$1");
    if (/[äöüÄÖÜß]/.test(code)) found.push(`${file}:${i + 1}: ${code.match(/.{0,30}[äöüÄÖÜß].{0,30}/)[0]}`);
  });
  assert.deepEqual(found, []);
});
