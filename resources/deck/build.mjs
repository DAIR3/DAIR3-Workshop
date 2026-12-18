// Builds a DAIR3 deck: one self-contained HTML file that works offline.
//
//   node resources/deck/build.mjs <deck folder> [--out=index.html]
//
// The deck folder holds deck.js (the running order and the content) and, if it needs images, assets/.
// Everything else comes from this folder: engine/ (runtime and theme), modules/ (reusable slides), fonts/.
// No dependency outside Node. The page carries a content security policy that forbids every connection.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const deckDir = path.resolve(process.argv[2] || ".");
const outArg = process.argv.find((a) => a.startsWith("--out="));
const out = path.join(deckDir, outArg ? outArg.slice(6) : "index.html");
if (!fs.existsSync(path.join(deckDir, "deck.js"))) throw new Error("no deck.js in " + deckDir);

const read = (...p) => fs.readFileSync(path.join(...p), "utf8");
const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const dataUri = (file) => "data:" + (MIME[path.extname(file).toLowerCase()] || "application/octet-stream") + ";base64," + fs.readFileSync(file).toString("base64");

// styles: theme and runtime, with the fonts embedded
const css = (read(KIT, "engine", "theme.css") + "\n" + read(KIT, "engine", "deck.css")).replace(/url\((fonts\/[\w.-]+)\)/g, (_, f) => "url(" + dataUri(path.join(KIT, f)) + ")");

// images of the deck, by file name without extension
const assets = {};
const assetDir = path.join(deckDir, "assets");
if (fs.existsSync(assetDir)) for (const f of fs.readdirSync(assetDir).sort()) if (MIME[path.extname(f).toLowerCase()]) assets[path.basename(f, path.extname(f))] = dataUri(path.join(assetDir, f));

// scripts: engine, every module, then the deck
const modules = fs.readdirSync(path.join(KIT, "modules")).filter((f) => f.endsWith(".js")).sort();
const parts = [["engine/deck.js", read(KIT, "engine", "deck.js")], ...modules.map((f) => ["modules/" + f, read(KIT, "modules", f)]), ["deck.js", read(deckDir, "deck.js")]];
for (const [name, src] of parts) {
  try { new Function(src); } catch (e) { throw new Error("syntax error in " + name + ": " + e.message); }
}
const safe = (s) => s.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const js = parts.map(([name, src]) => "// ---- " + name + " ----\n" + src).join("\n");

const title = (/\.deck\(\{[^}]*?title:\s*"([^"]+)"/.exec(read(deckDir, "deck.js")) || [])[1] || "DAIR3";
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>${title.replace(/[<&]/g, "")}</title>
<style>
${css}
</style>
</head>
<body>
<main id="deck" tabindex="0" aria-label="Presentation. Arrow keys or space to step, O for all slides, N for notes, question mark for help."></main>
<nav id="rail" aria-label="Slides"></nav>
<canvas id="wipe"></canvas>
<div id="black"></div>
<div id="ui"></div>
<script>window.__ASSETS=${safe(JSON.stringify(assets))};</script>
<script>
${safe(js)}
DAIR3.start();
</script>
</body>
</html>
`;
fs.writeFileSync(out, html);
console.log("modules:", modules.join(" "));
console.log("assets:", Object.keys(assets).length);
console.log("wrote", out, (Buffer.byteLength(html) / 1048576).toFixed(2) + " MiB");

// the PDF that the deck names, if any, is printed from the built page by tools/pdf.mjs: say when it is missing,
// or older than one of the files the deck is made of
const pdf = (/\.deck\(\{[^}]*?pdf:\s*"([^"]+)"/.exec(read(deckDir, "deck.js")) || [])[1];
if (pdf) {
  const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).map((f) => path.join(dir, f)) : []);
  const sources = [path.join(deckDir, "deck.js"), path.join(KIT, "build.mjs"), ...["engine", "modules", "fonts"].flatMap((d) => list(path.join(KIT, d))), ...list(assetDir)];
  const newest = Math.max(...sources.map((f) => fs.statSync(f).mtimeMs));
  const file = path.join(deckDir, pdf), t = fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
  const cmd = "node " + path.relative(process.cwd(), path.join(KIT, "tools", "pdf.mjs")) + " " + path.relative(process.cwd(), out);
  console.log(t > newest ? "pdf: " + pdf + " is newer than the deck" : "pdf: " + pdf + (t ? " is older than the deck" : " does not exist yet") + ". Make it with: " + cmd);
}
