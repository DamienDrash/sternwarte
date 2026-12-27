// Small tool for the checks: starts a headless Chrome of its own with a GPU and speaks the DevTools protocol.
// Every check takes the address of a running Sternwarte (`sternwarte serve`, or a folder written by `sternwarte demo`
// behind any static server) and a port for Chrome. Nothing here is needed to build or to run Sternwarte.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const BINARY = process.env.CHROME || (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");

export async function chrome(port, base) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "sternwarte-check-"));
  const child = spawn(BINARY, ["--headless=new", "--use-angle=" + (process.platform === "darwin" ? "metal" : "swiftshader"), "--enable-gpu", "--enable-unsafe-swiftshader", "--hide-scrollbars", "--no-first-run", "--user-data-dir=" + profile, "--remote-debugging-port=" + port, "about:blank"], { stdio: "ignore" });
  const end = () => { try { ws && ws.close(); } catch {} child.kill(); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} };
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.once(signal, () => { end(); process.exit(1); });   // a stopped check takes its Chrome along
  let pages, ws;
  for (let i = 0; i < 160; i++) { await wait(250); try { pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (pages.find((x) => x.type === "page")) break; } catch {} }
  if (!pages || !pages.find((x) => x.type === "page")) { end(); throw new Error("Chrome did not start on port " + port); }   // never leave a Chrome behind
  ws = new WebSocket(pages.find((x) => x.type === "page").webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pending = {}, errors = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data);
    if (m.id) pending[m.id]?.(m.result ?? m);
    else if (m.method === "Runtime.exceptionThrown") errors.push((m.params.exceptionDetails.exception?.description || JSON.stringify(m.params.exceptionDetails)).slice(0, 400));
    else if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "warning")) errors.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 300));
    // The browser itself reports here what the content security policy refused, and requests that failed.
    else if (m.method === "Log.entryAdded" && (m.params.entry.level === "error" || m.params.entry.source === "security")) errors.push(`${m.params.entry.source}: ${m.params.entry.text} ${m.params.entry.url || ""}`.slice(0, 300)); };
  const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (x) => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result?.value; };
  await send("Runtime.enable"); await send("Page.enable"); await send("Log.enable");
  const size = async (W, H, dpr = 2, mobile = false, bottom = 0, top = 0) => {
    const side = W > H && W < 1000 && process.env.SIDE ? { left: +process.env.SIDE, right: +process.env.SIDE, leftMax: +process.env.SIDE, rightMax: +process.env.SIDE } : {};
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: dpr, mobile });
    await send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom, top, bottomMax: bottom, topMax: top, ...side } });
    await send("Emulation.setTouchEmulationEnabled", { enabled: !!mobile }); };
  const load = async (hash, ms = 1700) => { await send("Page.navigate", { url: "about:blank" }); await send("Page.navigate", { url: base + (hash ? "#" + hash : "") }); await wait(ms); };
  const shot = async (file) => { const b = await send("Page.captureScreenshot", file.endsWith(".webp") ? { format: "webp", quality: 88 } : { format: "png" }); fs.writeFileSync(file, Buffer.from(b.data, "base64")); };
  return { send, evaluate, size, load, shot, end, errors };
}
// Waits until the view stands: flight over, labels unchanged over several frames.
export const STANDS = `new Promise((done) => { let old = "", same = 0, n = 0; const timer = setInterval(() => { const sw = window.__sternwarte, h = sw && sw.himmel, m = h ? h.morph() : 1, key = [...document.querySelectorAll(".marke,.name")].map((e) => e.style.transform + e.style.visibility).join("|") + (h ? [h.kam.dist, h.kam.sx, h.kam.sy, h.kam.az].map((v) => v.toFixed(2)).join(",") : ""); same = key === old && (m < 0.001 || m > 0.999) ? same + 1 : 0; old = key; if (same >= 4 || ++n > 70) { clearInterval(timer); done(n); } }, 120); })`;
