// Prints a built deck into a PDF: the page at ?print, in headless Chrome, one slide state to a page of 1920 x 1080 px.
//
//   node resources/deck/tools/pdf.mjs <deck>/index.html [<out.pdf>]
//
// Without <out.pdf>, the file that the deck names in DAIR3.deck({ pdf }), next to the page: the arrow at the left of
// the eye downloads that file. Run it after every build that changes the deck; build.mjs says when the PDF is older.
// Needs puppeteer-core and Chrome or Edge, as shoot.mjs does. Every request that is not file:, data: or blob: is refused.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const TOOLS = process.env.DECK_TOOLS || path.join(os.homedir(), ".local/share/maestra-deck-tools");
const puppeteer = createRequire(TOOLS + "/package.json")("puppeteer-core");
const [page_, outArg] = process.argv.slice(2);
if (!page_) throw new Error("usage: node pdf.mjs <index.html> [<out.pdf>]");
const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
if (!chrome) throw new Error("no Chrome or Edge found");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dair3-pdf-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, userDataDir: profile, args: ["--no-first-run", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--host-resolver-rules=MAP * ~NOTFOUND", "--window-size=1920,1080"] });
const logs = [], refused = [];
let out;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.setRequestInterception(true);
  page.on("request", (r) => { const u = r.url(); if (/^(file|data|blob):/.test(u)) r.continue(); else { refused.push(u.slice(0, 200)); r.abort(); } });
  page.on("console", (m) => { if (["error", "warning", "warn"].includes(m.type())) logs.push(m.type() + ": " + m.text().slice(0, 500)); });
  page.on("pageerror", (e) => logs.push("pageerror: " + String(e.stack || e).slice(0, 900)));
  await page.goto(pathToFileURL(path.resolve(page_)).href + "?print", { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction("window.ready === true || !!window.bootError", { timeout: 60000 });
  const err = await page.evaluate("window.bootError || ''");
  if (err) throw new Error("boot failed: " + err);
  const named = await page.evaluate("DAIR3.meta.pdf || ''");
  if (!outArg && !named) throw new Error("the deck names no PDF (DAIR3.deck({ pdf })) and no output file was given");
  out = path.resolve(outArg || path.join(path.dirname(path.resolve(page_)), named));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // the pictures decoded, and every delayed entrance (the latest starts 3.6 s after the page) complete
  await page.evaluate("Promise.all([...document.images].map((i) => i.decode().catch(() => {})))");
  await sleep(6000);
  const pages = await page.evaluate("[...document.querySelectorAll('#deck > .slide')].map((e) => e.dataset.id + '.' + e.dataset.step)");
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, timeout: 180000 });
  console.log("pages:", pages.length);
  console.log("  " + pages.join(" "));
  console.log("wrote", out, (fs.statSync(out).size / 1048576).toFixed(2) + " MiB");
} finally {
  await browser.close();
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
console.log("refused requests:", refused.length ? refused.join(" | ") : "none");
console.log(logs.length ? "console:\n  " + [...new Set(logs)].join("\n  ") : "console: clean");
