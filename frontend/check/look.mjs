// node look.mjs <address> <port> <folder> name=WxH@density[m][+inset]:hash[~script] ...
// Takes pictures of the running page. m = phone, +34 = safe area at the bottom; a name ending in .webp is written as WebP.
// Prints what the console reported.
import path from "node:path";
import { chrome, STANDS, wait } from "./chrome.mjs";

const [base, port, folder, ...jobs] = process.argv.slice(2), C = await chrome(+port, base);
try {
  for (const job of jobs) { const [, name, W, H, dpr, m, inset, hash] = job.match(/^([^=]+)=(\d+)x(\d+)@([\d.]+)(m?)(?:\+(\d+))?:(.*)$/); await C.size(+W, +H, +dpr, !!m, +(inset || 0));
    const [h, js] = hash.split("~"); await C.load(h); if (js) { await C.evaluate(js); await wait(300); } const n = await C.evaluate(STANDS); await wait(500); await C.shot(path.resolve(folder, /\.(png|webp)$/.test(name) ? name : name + ".png")); console.log(name, "after", n, "ticks"); }
  console.log(C.errors.length ? "ERRORS\n" + [...new Set(C.errors)].join("\n") : "no errors in the console");
} finally { C.end(); }
process.exit();
