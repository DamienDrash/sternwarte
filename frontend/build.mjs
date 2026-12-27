// Bundles the page: frontend/src/haupt.js and three.js become sternwarte/static/instrument.js.
//   node build.mjs           writes the bundle
//   node build.mjs --check   fails if the bundle in the repository does not match the sources
// The bundle is checked in, so that installing Sternwarte needs no JavaScript tool.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const target = join(here, "..", "sternwarte", "static", "instrument.js");
const result = await build({
  entryPoints: [join(here, "src", "haupt.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  legalComments: "eof",
  charset: "utf8",
  write: false,
  absWorkingDir: here,
});
const bundle = result.outputFiles[0].text;
if (process.argv.includes("--check")) {
  let current = "";
  try { current = readFileSync(target, "utf8"); } catch {}
  if (current !== bundle) {
    console.error("sternwarte/static/instrument.js does not match frontend/src: run `npm run build` in frontend/ and commit the result.");
    process.exit(1);
  }
  console.log("bundle matches the sources");
} else {
  writeFileSync(target, bundle);
  console.log(`${target}: ${Math.round(bundle.length / 1024)} KB`);
}
