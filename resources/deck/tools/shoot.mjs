// Renders the steps of a built deck in headless Chrome, for review, and walks it with the keyboard.
//
//   node resources/deck/tools/shoot.mjs <index.html> <out dir> [--ids=a,b] [--size=1600x900] [--steps=all|last] [--walk] [--wait=1.6]
//
// Needs puppeteer-core in a tools folder outside the repository and Chrome or Edge. The folder is DECK_TOOLS,
// or ~/.local/share/maestra-deck-tools. To make one: mkdir it, then run "npm init -y && npm i puppeteer-core" inside.
// Every request that is not file:, data: or blob: is refused and reported, so a run also shows that the page works offline.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const TOOLS = process.env.DECK_TOOLS || path.join(os.homedir(), ".local/share/maestra-deck-tools");
const puppeteer = createRequire(TOOLS + "/package.json")("puppeteer-core");
const [page_, outDir] = process.argv.slice(2);
const arg = (name, d = null) => { const a = process.argv.find((x) => x === "--" + name || x.startsWith("--" + name + "=")); return a ? (a.includes("=") ? a.split("=").slice(1).join("=") : true) : d; };
const [W, H] = String(arg("size", "1600x900")).split("x").map(Number);
const ids = arg("ids") ? String(arg("ids")).split(",") : null;
const wait = +arg("wait", 1.6) * 1000;
const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
if (!chrome) throw new Error("no Chrome or Edge found");
fs.mkdirSync(outDir, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dair3-shoot-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, userDataDir: profile, args: ["--no-first-run", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--host-resolver-rules=MAP * ~NOTFOUND", `--window-size=${W},${H}`] });
const logs = [], refused = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.setRequestInterception(true);
  page.on("request", (r) => { const u = r.url(); if (/^(file|data|blob):/.test(u)) r.continue(); else { refused.push(u.slice(0, 200)); r.abort(); } });
  page.on("console", (m) => { if (["error", "warning", "warn"].includes(m.type())) logs.push(m.type() + ": " + m.text().slice(0, 500)); });
  page.on("pageerror", (e) => logs.push("pageerror: " + String(e.stack || e).slice(0, 900)));
  const walk = !!arg("walk");
  await page.goto(pathToFileURL(path.resolve(page_)).href + (walk ? "" : "?headless"), { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction("window.ready === true || !!window.bootError", { timeout: 60000 });
  const err = await page.evaluate("window.bootError || ''");
  if (err) throw new Error("boot failed: " + err);
  const slides = await page.evaluate("__deck.S.map(s => ({id: s.def.id, n: s.steps, hash: s.hash}))");
  console.log("slides:", slides.length, "steps:", slides.reduce((a, s) => a + s.n, 0));
  if (walk) {
    const state = () => page.evaluate("(() => { const i = __deck.info(); return i.id + '.' + i.step; })()");
    const seen = new Set([await state()]);
    const total = slides.reduce((a, s) => a + s.n, 0);
    for (let i = 0; i < total * 2; i++) { await page.keyboard.press("ArrowRight"); await sleep(i % 3 ? 90 : 40); seen.add(await state()); if ((await page.evaluate("__deck.info().busy"))) await sleep(1200); }
    await sleep(1400);
    const endF = await state();
    for (let i = 0; i < total * 2; i++) { await page.keyboard.press("ArrowLeft"); await sleep(50); seen.add(await state()); }
    const endB = await state();
    for (const k of ["n", "n", "o", "Escape", "?", "Escape", "b", "b"]) { await page.keyboard.press(k); await sleep(250); }
    console.log("walk: forward ended at", endF, "| backward ended at", endB, "| states reached:", seen.size, "of", total);
  } else {
    let n = 0;
    for (let si = 0; si < slides.length; si++) {
      const s = slides[si];
      if (ids && !ids.includes(s.id)) continue;
      const steps = arg("steps", "all") === "last" ? [s.n - 1] : [...Array(s.n).keys()];
      for (const k of steps) {
        await page.evaluate(`__deck.seek(${JSON.stringify(s.id)}, ${k})`);
        await sleep(wait);
        await page.screenshot({ path: path.join(outDir, `${String(si + 1).padStart(2, "0")}-${s.id}-${k}.jpg`), type: "jpeg", quality: 80 });
        n++;
      }
    }
    console.log("frames:", n);
  }
} finally {
  await browser.close();
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
console.log("refused requests:", refused.length ? refused.join(" | ") : "none");
console.log(logs.length ? "console:\n  " + [...new Set(logs)].join("\n  ") : "console: clean");
