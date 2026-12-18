// DAIR3 deck engine.
//
// A deck is a list of slides. A slide is HTML drawn in a 1920 x 1080 frame, plus the number of steps it has.
// An element with data-at="k" is shown from step k on, so the picture at any step is a function of the step alone
// and stepping backward is exact. A slide may add onStep(k, ctx) for what CSS cannot do (counting, canvases).
//
//   DAIR3.deck({ title, footer, pdf })  names the deck; pdf: a file next to the page, the deck as a PDF (tools/pdf.mjs makes it)
//   DAIR3.module(name, fn)              registers a reusable module: fn(options, kit) returns one slide or a list
//   DAIR3.use(name, options)            adds the slides of a module to the deck
//   DAIR3.slide(def)                    adds one slide written by hand
//   DAIR3.css(text)                     adds the styles of a module
//
// Slide definition:
//   id, title, section     identity; the title shows in the rail, the overview and the notes
//   ground                 "paper" (default), "wash" or "navy"
//   html                   string, or function (kit) -> string. A heading is <div class="pad"> with .kicker, h1.t, .lead;
//                          the engine measures it and sets --hy on the slide (ctx.hy in scripts), the y of its bottom edge.
//                          Content placed in <div class="area"> starts below the heading, whatever its number of lines.
//   steps                  number of steps; by default one more than the largest data-at / data-until / data-dim
//   notes                  string, or one string for each step
//   setup(ctx)             once, after the HTML is in the page
//   onStep(k, ctx)         at every change of step; ctx.instant is true when no animation should play
//   onLeave(ctx)           when the slide is left
//   foot: false            no footer;  wipe: false  no hex wipe into this slide
//   print                  the steps that ?print shows, as a list; by default, see below
//
// Address: #id or #id.step. Query: ?print (all slides, one to a page), ?headless (no motion, for screenshots),
// ?calm (no motion, for a viewer who asks for none), ?cv=protan | deutan | tritan (a palette for that color vision).
// ?print shows a slide at its last step, and also at every earlier step after which something leaves the slide
// (a picture replaced by the next one, a draft by its rewrite), so that a copy on paper holds all the content.
//
// The PDF: when the deck names one (pdf), an arrow at the left of the eye downloads it. tools/pdf.mjs prints ?print
// into that file; build.mjs says when the file is older than the deck.
//
// Settings: DAIR3.settings holds the two choices a viewer can make while the deck runs, the palette for color vision
// and motion or stillness. The eye at the top right and the key C change the palette; the module "settings" shows both.
// The choices are written into the address and nowhere else: a reload keeps them, a fresh copy of the file has none.
//
// Motion is the same on every device. The engine does not follow the "reduce motion" setting of the device:
// on a phone with that setting on, most of a deck stopped moving and nothing on the screen said why. A viewer
// who wants a still deck adds ?calm to the address.
// A canvas has its pixels only while its slide is on screen, so a phone holds one slide's canvases, not the deck's.
"use strict";
(() => {
  const D = (window.DAIR3 = { slides: [], modules: {}, kit: {}, meta: { title: "DAIR3", footer: "" } });
  const K = D.kit;
  const ASSETS = window.__ASSETS || {};
  const qs = new URLSearchParams(location.search);
  const PRINT = qs.has("print");
  const HEADLESS = qs.has("headless");
  let CALM = qs.has("calm");
  const W = 1920, H = 1080;
  // color vision: the standard palette and one for each kind of dichromacy (the values are in theme.css)
  const VISIONS = [
    { id: "standard", name: "Standard", gloss: "the DAIR³ palette" },
    { id: "protan", name: "Protanopia", gloss: "red-blind" },
    { id: "deutan", name: "Deuteranopia", gloss: "green-blind" },
    { id: "tritan", name: "Tritanopia", gloss: "blue-blind" },
  ];
  let vision = VISIONS.some((v) => v.id === qs.get("cv")) ? qs.get("cv") : "standard";

  D.css = (text) => {
    const st = document.createElement("style");
    // text-wrap: balance is not in every browser, and those that have it do not always agree: the engine balances
    // these elements itself (see balance below), and finds them by the custom property written here
    st.textContent = text.replace(/text-wrap:\s*balance/g, "text-wrap: balance; --bal: 1");
    document.head.appendChild(st);
  };
  D.deck = (meta) => Object.assign(D.meta, meta);
  D.module = (name, fn) => (D.modules[name] = fn);
  D.slide = (def) => (D.slides.push(def), def);
  D.use = (name, opts = {}) => {
    const m = D.modules[name];
    if (!m) throw new Error("DAIR3.use: no module named " + name);
    const r = m(opts, K);
    return (Array.isArray(r) ? r : [r]).map(D.slide);
  };

  // ---- kit: small helpers shared by modules --------------------------------
  K.W = W;
  K.H = H;
  K.asset = (name) => ASSETS[name] || "";
  K.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // inline markup for slide text: *accent*, ^superscript^ ; everything else is escaped
  K.md = (s) => K.esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\^([^^]+)\^/g, "<sup>$1</sup>").replace(/\n/g, "<br>");
  K.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  K.lerp = (a, b, t) => a + (b - a) * t;
  K.ease = { out3: (t) => 1 - Math.pow(1 - t, 3), io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2) };
  // a seeded random source, so that every drawing is the same on every run
  K.rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // corners of a hexagon with a point at the top
  K.hexPts = (cx, cy, r, rot = -90) => Array.from({ length: 6 }, (_, i) => { const a = ((rot + 60 * i) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  K.hexPath = (cx, cy, r, rot) => "M" + K.hexPts(cx, cy, r, rot).map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z";
  // a token of the theme as the page computes it now, for canvases: K.color("teal-2") is a CSS color,
  // K.rgb("teal-2") its [r, g, b]. Both follow the palette in use; ask at drawing time, do not keep the answer.
  const tone = {}, tone3 = {};
  K.color = (name) => tone[name] || (tone[name] = getComputedStyle(document.documentElement).getPropertyValue("--" + name).trim());
  K.rgb = (name) => {
    if (tone3[name]) return tone3[name];
    const c = K.color(name), m = /^#([0-9a-f]{6})$/i.exec(c), n = m ? null : (c.match(/[\d.]+/g) || [0, 0, 0]).map(Number);
    return (tone3[name] = m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : n.slice(0, 3));
  };
  K.icon = {
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 12S5.5 5.4 12 5.4 22.2 12 22.2 12 18.5 18.6 12 18.6 1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3.1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.8l4.8 4.7L19.5 6.8"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: '<svg viewBox="0 0 48 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h42M35 4l9 8-9 8"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4v11.8M7.2 10.6l4.8 4.8 4.8-4.8M3.8 15.6v4.2h16.4v-4.2"/></svg>',
  };
  // counts a number up inside an element; instant writes the final value
  K.count = (el, to, { from = 0, dur = 1.3, dec = 0, pre = "", suf = "", instant = false, delay = 0 } = {}) => {
    const fmt = (v) => pre + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    cancelAnimationFrame(el.__raf);
    clearTimeout(el.__to);
    if (instant || CALM || HEADLESS || PRINT) return void (el.textContent = fmt(to));
    el.textContent = fmt(from);
    el.__to = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = K.clamp((now - t0) / (dur * 1000));
        el.textContent = fmt(K.lerp(from, to, K.ease.out3(p)));
        if (p < 1) el.__raf = requestAnimationFrame(tick);
      };
      el.__raf = requestAnimationFrame(tick);
    }, delay * 1000);
  };
  // a canvas drawn in frame coordinates (1920 x 1080), sharp at any window size
  // Both kinds of canvas belong to the slide whose setup made them. The engine gives them their pixels (fit) when
  // the slide comes on screen and takes them back (free) when it has left; a drawing must expect a canvas of size 0.
  const own = (o) => { (building ? building.canvases : loose).push(o); if (PRINT || !building) o.fit(); return o; };
  K.canvas = (parent, cls = "") => {
    const cv = document.createElement("canvas");
    cv.className = cls;
    cv.width = cv.height = 0;
    cv.style.cssText = "position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none";
    parent.appendChild(cv);
    const g = cv.getContext("2d");
    const fit = () => {
      const k = Math.min(3, (PRINT ? 1 : scale) * (window.devicePixelRatio || 1));
      const w = Math.round(W * k), h = Math.round(H * k);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      g.setTransform(w / W, 0, 0, h / H, 0, 0);
    };
    return own({ cv, g, fit, free: () => { cv.width = cv.height = 0; } });
  };
  // a canvas of w x h frame pixels placed inside an element of the slide. dirty is true after it was cleared by a change of size.
  K.boxCanvas = (parent, w, h) => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 0;
    cv.style.cssText = `display:block;width:${w}px;height:${h}px`;
    parent.appendChild(cv);
    const g = cv.getContext("2d");
    const o = { cv, g, w, h, dirty: true };
    o.fit = () => {
      const k = Math.min(3, (PRINT ? 1 : scale) * (window.devicePixelRatio || 1));
      const pw = Math.round(w * k), ph = Math.round(h * k);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; o.dirty = true; }
      g.setTransform(pw / w, 0, 0, ph / h, 0, 0);
    };
    o.free = () => { cv.width = cv.height = 0; o.dirty = true; };
    return own(o);
  };
  // a canvas that fills the window behind the frame (for grounds that bleed past it)
  K.bgCanvas = (bg) => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 0;
    bg.appendChild(cv);
    const g = cv.getContext("2d");
    const o = { cv, g, w: 0, h: 0, s: 1, ox: 0, oy: 0, dirty: true };
    o.fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = PRINT ? W : innerWidth, h = PRINT ? H : innerHeight, s = PRINT ? 1 : scale, ox = PRINT ? 0 : offX, oy = PRINT ? 0 : offY;
      const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (cv.width === pw && cv.height === ph && o.s === s && o.ox === ox && o.oy === oy) return;
      Object.assign(o, { w, h, s, ox, oy, dirty: true });
      cv.width = pw; cv.height = ph;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // onFree: set by the drawing, to drop what it derived from the canvas (an offscreen copy, for example)
    o.free = () => { cv.width = cv.height = 0; o.w = o.h = 0; o.dirty = true; if (o.onFree) o.onFree(); };
    return own(o);
  };

  // ---- SHA-256, so that every slide can carry the hash of its own text ------
  const sha256 = (() => {
    const primes = [];
    for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n);
    const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
    const KC = primes.map((p) => frac(Math.cbrt(p)));
    const H0 = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)));
    const rr = (x, k) => (x >>> k) | (x << (32 - k));
    return (str) => {
      const bytes = new TextEncoder().encode(str), l = bytes.length;
      const n = ((l + 9 + 63) >> 6) << 6;
      const b = new Uint8Array(n);
      b.set(bytes);
      b[l] = 0x80;
      const dv = new DataView(b.buffer);
      dv.setUint32(n - 8, Math.floor(l / 0x20000000));
      dv.setUint32(n - 4, (l << 3) >>> 0);
      const h = H0.slice(), w = new Int32Array(64);
      for (let o = 0; o < n; o += 64) {
        for (let i = 0; i < 16; i++) w[i] = dv.getInt32(o + i * 4);
        for (let i = 16; i < 64; i++) {
          const a = w[i - 15], c = w[i - 2];
          w[i] = (w[i - 16] + (rr(a, 7) ^ rr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rr(c, 17) ^ rr(c, 19) ^ (c >>> 10))) | 0;
        }
        let [a, bb, c, d, e, f, g, hh] = h;
        for (let i = 0; i < 64; i++) {
          const t1 = (hh + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + KC[i] + w[i]) | 0;
          const t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
          hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
        }
        [a, bb, c, d, e, f, g, hh].forEach((v, i) => (h[i] = (h[i] + v) | 0));
      }
      return h.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
    };
  })();
  K.sha256 = sha256;

  // ---- runtime -------------------------------------------------------------
  let scale = 1, offX = 0, offY = 0;
  let building = null; // the slide whose setup is running
  const loose = []; // canvases made outside a setup: always sized
  const S = []; // slide states
  let cur = -1, step = 0, busy = false, t0 = null;
  let deckEl, railEl, uiEl, wipeEl;

  function layout() {
    scale = Math.min(innerWidth / W, innerHeight / H);
    offX = (innerWidth - W * scale) / 2;
    offY = (innerHeight - H * scale) / 2;
    const st = document.documentElement.style;
    st.setProperty("--s", PRINT ? 1 : scale);
    st.setProperty("--ox", (PRINT ? 0 : offX) + "px");
    st.setProperty("--oy", (PRINT ? 0 : offY) + "px");
    loose.forEach((c) => c.fit());
    S.forEach((s, i) => { if (PRINT || i === cur) s.canvases.forEach((c) => c.fit()); });
  }

  function mkCtx(s) {
    const timers = new Set();
    const ctx = {
      def: s.def, el: s.el, frame: s.frame, body: s.body, bg: s.bg, K, instant: false, dir: 1,
      get step() { return s.k; },
      get hy() { return s.hy; },
      $: (q) => s.el.querySelector(q),
      $$: (q) => [...s.el.querySelectorAll(q)],
      // runs fn(t, dt) on every frame while this slide is on screen; t in seconds since the slide was entered
      // dt is the time since the previous frame, in seconds, never more than 0.1: ease with it, not per frame
      loop: (fn) => s.loops.push(fn),
      // a timer that is cancelled when the step changes or the slide is left
      after: (sec, fn) => { if (ctx.instant) return fn(); const id = setTimeout(() => { timers.delete(id); fn(); }, sec * 1000); timers.add(id); },
      clear: () => { timers.forEach(clearTimeout); timers.clear(); },
    };
    return ctx;
  }

  // Balanced text, the same in every browser: for each block of text marked --bal that runs over more than one line,
  // the narrowest width that keeps its number of lines and lets no word stick out. Fonts are embedded and loaded
  // before this runs. Lines are counted from the boxes of the text itself, so a box of fixed height is not mistaken
  // for a long text, and a superscript is not mistaken for a line.
  function balance(root) {
    const range = document.createRange();
    for (const e of root.querySelectorAll("*")) {
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
      const cs = getComputedStyle(e);
      if (cs.getPropertyValue("--bal").trim() !== "1" || cs.display.startsWith("inline") || cs.display === "contents") continue;
      const line = parseFloat(cs.lineHeight);
      if (!e.offsetHeight || !(line > 0)) continue;
      const tol = 0.45 * line * (e.getBoundingClientRect().height / e.offsetHeight);
      const lines = () => {
        range.selectNodeContents(e);
        const mids = [];
        for (const q of range.getClientRects()) { if (q.width < 0.5) continue; const m = (q.top + q.bottom) / 2; if (!mids.some((t) => Math.abs(t - m) < tol)) mids.push(m); }
        return mids.length;
      };
      const n = lines();
      if (n < 2) continue; // one line: nothing to balance
      const was = e.style.maxWidth;
      const narrow = () => lines() > n || e.scrollWidth > e.clientWidth + 1;
      let lo = 0, hi = Math.ceil(e.offsetWidth);
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        e.style.maxWidth = mid + "px";
        if (narrow()) lo = mid; else hi = mid;
      }
      e.style.maxWidth = hi + "px";
      if (narrow()) e.style.maxWidth = was; // never make a block worse
    }
  }

  function build() {
    deckEl = document.getElementById("deck");
    D.slides.forEach((def, i) => {
      const s = make(def, i);
      S.push(s);
      if (!PRINT) return;
      // ?print: the slide at its last step, and a copy of it before it for each earlier step that goes on paper.
      // Each copy is set to its step as soon as it is made, since a module may keep the elements of its last setup.
      const pages = pagesOf(s);
      paint(s, pages[pages.length - 1]);
      pages.slice(0, -1).forEach((k) => { const c = make(def, i, s.el); copies.push(c); paint(c, k); });
    });
  }
  const copies = []; // ?print: the copies of slides shown at more than one step
  const paint = (s, k) => { apply(s, k, { instant: true }); s.loops.forEach((fn) => fn(4, s.ctx, 0)); };
  // ?print: the steps of a slide that go on paper. Its last step, and every step after which an element leaves it.
  function pagesOf(s) {
    if (Array.isArray(s.def.print)) return [...new Set(s.def.print.map((k) => K.clamp(Math.round(k), 0, s.steps - 1)))].sort((a, b) => a - b);
    const els = [...s.el.querySelectorAll("[data-at],[data-until]")];
    const on = (e, k) => k >= (e.dataset.at != null ? +e.dataset.at : 0) && k < (e.dataset.until != null ? +e.dataset.until : Infinity);
    const out = [];
    for (let k = 0; k < s.steps - 1; k++) if (els.some((e) => on(e, k) && !on(e, k + 1))) out.push(k);
    return [...out, s.steps - 1];
  }

  // one slide in the page, before the element "before" if given: its HTML, its heading measured, its setup run
  function make(def, i, before = null) {
    const el = document.createElement("section");
    el.className = "slide g-" + (def.ground || "paper");
    el.dataset.id = def.id;
    el.innerHTML = '<div class="bg"></div><div class="frame"><div class="body"></div></div>';
    const s = { def, i, el, bg: el.children[0], frame: el.children[1], body: el.children[1].children[0], loops: [], canvases: [], k: -1, tEnter: 0 };
    s.body.innerHTML = typeof def.html === "function" ? def.html(K) : def.html || "";
    deckEl.insertBefore(el, before);
    balance(s.body);
    // the bottom of the heading (kicker, title, lead) in frame pixels: modules place their content below --hy
    s.hy = Math.round(Math.max(0, ...[...s.body.querySelectorAll(".pad > .kicker, .pad > h1.t, .pad > .lead, .pad > .qrc")].map((e) => e.offsetParent.offsetTop + e.offsetTop + e.offsetHeight)));
    el.style.setProperty("--hy", s.hy + "px");
    s.ctx = mkCtx(s);
    building = s;
    if (def.setup) def.setup(s.ctx);
    building = null;
    let max = 0;
    s.el.querySelectorAll("[data-at],[data-until],[data-dim]").forEach((e) => { for (const a of ["at", "until", "dim"]) if (e.dataset[a] != null) max = Math.max(max, +e.dataset[a]); });
    s.steps = def.steps || max + 1;
    s.hash = sha256(def.id + "\n" + s.body.textContent.replace(/\s+/g, " ").trim()).slice(0, 7);
    if (def.foot !== false) {
      const f = document.createElement("footer");
      f.className = "foot";
      f.innerHTML = `<span><b>DAIR<sup>3</sup></b><i style="font-style:normal">${K.esc(def.section || "")}</i></span><span><i class="sha" style="font-style:normal">sha256 ${s.hash}</i><i class="no" style="font-style:normal">${String(i + 1).padStart(2, "0")}</i></span>`;
      s.frame.appendChild(f);
    }
    return s;
  }

  function apply(s, k, { instant = false, dir = 1 } = {}) {
    s.ctx.clear();
    if (instant) s.el.classList.add("instant");
    s.el.querySelectorAll("[data-at],[data-until],[data-dim]").forEach((e) => {
      const at = e.dataset.at != null ? +e.dataset.at : 0;
      const until = e.dataset.until != null ? +e.dataset.until : Infinity;
      e.classList.toggle("on", k >= at && k < until);
      if (e.dataset.dim != null) e.classList.toggle("dim", k >= +e.dataset.dim);
    });
    s.el.dataset.step = k;
    const prev = s.k;
    s.k = k;
    s.ctx.instant = instant || CALM || HEADLESS || PRINT;
    s.ctx.dir = dir;
    s.ctx.prev = prev;
    if (s.def.onStep) s.def.onStep(k, s.ctx);
    if (instant) { void s.el.offsetWidth; requestAnimationFrame(() => s.el.classList.remove("instant")); }
  }

  function enter(s, k, instant) {
    s.tEnter = performance.now();
    if (!instant) { apply(s, -1, { instant: true }); s.el.classList.remove("instant"); void s.el.offsetWidth; }
    apply(s, k, { instant });
  }

  function show(i, k = 0, { instant = false, dir = 1 } = {}) {
    if (CALM) instant = true;
    i = K.clamp(i, 0, S.length - 1);
    const to = S[i], from = S[cur];
    k = K.clamp(k, 0, to.steps - 1);
    if (to === from) { apply(to, k, { instant, dir }); step = k; return sync(); }
    const swap = () => {
      if (from) {
        from.el.classList.remove("cur"); from.ctx.clear(); if (from.def.onLeave) from.def.onLeave(from.ctx);
        // once the outgoing slide has faded, its canvases give their memory back
        if (!PRINT) setTimeout(() => { if (S[cur] !== from) from.canvases.forEach((c) => c.free()); }, 800);
      }
      cur = i; step = k;
      to.canvases.forEach((c) => c.fit());
      to.el.classList.add("cur");
      document.body.classList.toggle("dark", (to.def.ground || "paper") === "navy");
      document.body.classList.toggle("norail", to.def.rail === false);
      enter(to, k, instant);
      sync();
    };
    const wipe = !instant && !HEADLESS && from && dir > 0 && to.def.wipe !== false && (to.def.wipe || to.def.section !== from.def.section);
    if (wipe) hexWipe(swap, to.def.ground === "navy"); else swap();
  }

  const next = () => { if (busy) return; start(); const s = S[cur]; if (step < s.steps - 1) show(cur, step + 1); else if (cur < S.length - 1) show(cur + 1, 0); };
  const prev = () => { if (busy) return; const s = S[cur]; if (step > 0) show(cur, step - 1, { instant: true, dir: -1 }); else if (cur > 0) show(cur - 1, S[cur - 1].steps - 1, { instant: true, dir: -1 }); };
  const jump = (i, k = 0) => show(i, k, { instant: true });
  const start = () => { if (t0 == null) t0 = performance.now(); };

  // the wipe between sections: hexagons close over the outgoing slide and open on the next
  function hexWipe(swap, toDark) {
    busy = true;
    const cv = wipeEl, g = cv.getContext("2d");
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    cv.style.display = "block";
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = Math.max(46, 74 * scale), dx = Math.sqrt(3) * r, dy = 1.5 * r;
    const rnd = K.rng(7);
    const cells = [];
    const cols = Math.ceil(innerWidth / dx) + 2, rows = Math.ceil(innerHeight / dy) + 2;
    const [nv, n2, tl, t2] = ["navy", "navy-2", "teal", "teal-2"].map(K.color);
    const pal = toDark ? [nv, nv, n2, tl] : [nv, n2, tl, t2];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + (j % 2) * 0.5 - 0.5) * dx, y = (j - 0.5) * dy;
      const u = (x / innerWidth) * 0.62 + (y / innerHeight) * 0.18 + rnd() * 0.2;
      cells.push({ x, y, u, c: rnd() < 0.035 ? K.color("maize") : pal[(rnd() * pal.length) | 0] });
    }
    const T = 1.05, tA = performance.now();
    let swapped = false;
    const hex = (x, y, rad) => { g.beginPath(); for (let a = 0; a < 6; a++) { const t = ((60 * a - 90) * Math.PI) / 180; g.lineTo(x + rad * Math.cos(t), y + rad * Math.sin(t)); } g.closePath(); g.fill(); };
    const tick = (now) => {
      const p = (now - tA) / 1000 / T;
      g.clearRect(0, 0, innerWidth, innerHeight);
      if (p >= 0.5 && !swapped) { swapped = true; swap(); }
      for (const c of cells) {
        // each cell grows during the first half and shrinks during the second, in a wave from the left
        const q = p < 0.5 ? K.clamp((p * 2 - c.u * 0.62) / 0.38) : 1 - K.clamp(((p - 0.5) * 2 - c.u * 0.62) / 0.38);
        if (q <= 0) continue;
        g.fillStyle = c.c;
        hex(c.x, c.y, r * 1.02 * K.ease.io3(q));
      }
      if (p < 1) requestAnimationFrame(tick); else { cv.style.display = "none"; busy = false; }
    };
    requestAnimationFrame(tick);
  }

  // ---- rail, notes, overview, help ------------------------------------------
  function buildRail() {
    railEl = document.getElementById("rail");
    S.forEach((s, i) => {
      const b = document.createElement("button");
      if (i && s.def.section !== S[i - 1].def.section) b.className = "gap";
      b.innerHTML = `<span class="tip">${String(i + 1).padStart(2, "0")} · ${K.esc(s.def.title || s.def.id)}</span>`;
      b.setAttribute("aria-label", "Slide " + (i + 1) + ": " + (s.def.title || s.def.id));
      b.addEventListener("click", (e) => { e.stopPropagation(); jump(i); });
      railEl.appendChild(b);
    });
  }
  const noteOf = (s, k) => (Array.isArray(s.def.notes) ? s.def.notes[Math.min(k, s.def.notes.length - 1)] : s.def.notes) || "";
  let notesEl = null, overEl = null, helpEl = null;
  function sync() {
    const s = S[cur];
    if (!s) return;
    [...railEl.children].forEach((b, i) => { b.classList.toggle("past", i < cur); b.classList.toggle("now", i === cur); });
    // some browsers refuse to rewrite the address of a local file; the deck works without it
    if (!PRINT) try { history.replaceState(null, "", "#" + s.def.id + (step ? "." + step : "")); } catch (e) {}
    if (notesEl) drawNotes();
    document.title = (s.def.title ? s.def.title + " · " : "") + D.meta.title;
  }
  const clock = () => { if (t0 == null) return "0:00"; const t = Math.floor((performance.now() - t0) / 1000); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  function drawNotes() {
    const s = S[cur], nx = step < s.steps - 1 ? "next step" : S[cur + 1] ? S[cur + 1].def.title || S[cur + 1].def.id : "end";
    notesEl.innerHTML = `<div class="nt">${K.esc(s.def.section || "")} · ${K.esc(s.def.title || s.def.id)}</div><p class="nb">${K.esc(noteOf(s, step))}</p><div class="nm"><span><b>${clock()}</b> elapsed</span><span>slide <b>${cur + 1}</b> of ${S.length}</span><span>step <b>${step + 1}</b> of ${s.steps}</span><span class="nx">then: ${K.esc(nx)}</span></div>`;
  }
  function toggleNotes() {
    if (notesEl) { notesEl.remove(); notesEl = null; return; }
    notesEl = document.createElement("div");
    notesEl.className = "notes";
    uiEl.appendChild(notesEl);
    drawNotes();
  }
  setInterval(() => notesEl && drawNotes(), 1000);
  function toggleOver() {
    if (overEl) { overEl.remove(); overEl = null; return; }
    overEl = document.createElement("div");
    overEl.className = "over";
    let sec = null;
    S.forEach((s, i) => {
      if (s.def.section !== sec) { sec = s.def.section; const h = document.createElement("div"); h.className = "sec"; h.textContent = sec || ""; overEl.appendChild(h); }
      const b = document.createElement("button");
      b.setAttribute("aria-current", i === cur);
      b.innerHTML = `<div class="th"></div><span><i>${String(i + 1).padStart(2, "0")}</i>${K.esc(s.def.title || s.def.id)}</span>`;
      b.addEventListener("click", (e) => { e.stopPropagation(); toggleOver(); jump(i); });
      overEl.appendChild(b);
      // the thumbnail is a copy of the slide at its last step; its canvases are drawn once and copied small
      if (i !== cur) { s.canvases.forEach((c) => c.fit()); apply(s, s.steps - 1, { instant: true }); s.loops.forEach((fn) => fn(4, s.ctx, 0)); }
      const th = b.firstChild, copy = s.el.cloneNode(true);
      copy.classList.add("cur", "instant");
      copy.querySelectorAll("canvas").forEach((c, j) => {
        const src = s.el.querySelectorAll("canvas")[j], f = Math.min(1, 480 / (src.width || 1));
        c.width = Math.max(1, Math.round(src.width * f)); c.height = Math.max(1, Math.round(src.height * f));
        try { c.getContext("2d").drawImage(src, 0, 0, c.width, c.height); } catch (e) {}
      });
      if (i !== cur) s.canvases.forEach((c) => c.free());
      th.appendChild(copy);
      requestAnimationFrame(() => { copy.style.transform = "scale(" + th.clientWidth / W + ")"; copy.style.setProperty("--s", 1); copy.style.setProperty("--ox", "0px"); copy.style.setProperty("--oy", "0px"); });
    });
    uiEl.appendChild(overEl);
    const c = overEl.querySelector('[aria-current="true"]');
    if (c) c.scrollIntoView({ block: "center" });
  }
  const KEYS = [["Right arrow, space, click or tap, swipe left", "next step"], ["Left arrow, right click, swipe right", "back"], ["O", "all slides"], ["N", "speaker notes and clock"], ["F", "full screen"], ["B", "black screen"], ["T", "restart the clock"], ["C, or the eye at the top right", "palette for color vision"], ["Home, End", "first slide, last slide"], ["?", "this list"]];
  function toggleHelp() {
    if (helpEl) { helpEl.remove(); helpEl = null; return; }
    helpEl = document.createElement("div");
    helpEl.className = "help";
    const keys = D.meta.pdf ? [...KEYS.slice(0, -1), ["The arrow at the left of the eye", "the slides as a PDF"], KEYS[KEYS.length - 1]] : KEYS;
    helpEl.innerHTML = keys.map(([k, v]) => `<b>${v}</b><span>${k}</span>`).join("");
    uiEl.appendChild(helpEl);
  }

  // ---- settings: the palette for color vision, and motion ---------------------
  const heard = [];
  const address = () => {
    if (PRINT) return;
    const q = new URLSearchParams(location.search);
    if (vision === "standard") q.delete("cv"); else q.set("cv", vision);
    if (CALM) q.set("calm", ""); else q.delete("calm");
    const s = q.toString().replace(/=(?=&|$)/g, "");
    try { history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash); } catch (e) {}
  };
  const changed = () => { address(); drawEye(); heard.forEach((fn) => fn()); };
  function setVision(v, quiet) {
    if (!VISIONS.some((x) => x.id === v)) return;
    vision = v;
    document.documentElement.dataset.cv = v;
    for (const k in tone) delete tone[k];
    for (const k in tone3) delete tone3[k];
    // every canvas is drawn again in the new palette, now if its slide is on screen and otherwise when it comes
    [...loose, ...S.flatMap((s) => s.canvases)].forEach((c) => { c.dirty = true; });
    const s = S[cur];
    if (s) s.loops.forEach((fn) => fn((performance.now() - s.tEnter) / 1000, s.ctx, 0));
    if (!quiet) changed();
  }
  function setCalm(on) {
    CALM = !!on;
    document.body.classList.toggle("calm", CALM);
    if (S[cur]) apply(S[cur], step, { instant: true });
    changed();
  }
  D.settings = K.settings = {
    visions: VISIONS,
    get vision() { return vision; },
    get calm() { return CALM; },
    setVision, setCalm,
    onChange: (fn) => heard.push(fn),
    // the six accents of a palette as marks, for a menu or a slide: the element that carries data-cv shows that palette
    swatches: () => ["teal", "teal-2", "maize", "coral", "sky", "rose"].map((c) => `<i style="background:var(--${c})"></i>`).join(""),
  };
  let eyeEl = null, cvEl = null, toastEl = null, toastT = 0;
  function toast(text) {
    if (!uiEl) return;
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; uiEl.appendChild(toastEl); }
    toastEl.textContent = text;
    toastEl.style.opacity = 1;
    clearTimeout(toastT);
    toastT = setTimeout(() => { toastEl.style.opacity = 0; }, 1600);
  }
  // the eye at the top right of the window: opens the list of palettes
  function buildEye() {
    eyeEl = document.createElement("button");
    eyeEl.id = "eye";
    eyeEl.innerHTML = K.icon.eye;
    eyeEl.setAttribute("aria-label", "Palette for color vision");
    eyeEl.setAttribute("aria-haspopup", "menu");
    eyeEl.addEventListener("click", (e) => { e.stopPropagation(); toggleCv(); });
    uiEl.appendChild(eyeEl);
    drawEye();
  }
  // the arrow at the left of the eye: downloads the PDF that the deck names, a file next to the page
  function buildPdf() {
    if (!D.meta.pdf) return;
    const a = document.createElement("a");
    a.id = "dl";
    a.href = D.meta.pdf;
    a.setAttribute("download", D.meta.pdf.split("/").pop());
    a.innerHTML = K.icon.download;
    a.title = "Download the slides as a PDF";
    a.setAttribute("aria-label", a.title);
    uiEl.appendChild(a);
  }
  function drawEye() {
    if (!eyeEl) return;
    eyeEl.classList.toggle("set", vision !== "standard");
    eyeEl.setAttribute("aria-expanded", !!cvEl);
    if (cvEl) cvEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", b.dataset.v === vision));
  }
  function toggleCv(open = !cvEl) {
    if (!open) { if (cvEl) { cvEl.remove(); cvEl = null; } return drawEye(); }
    if (cvEl) return;
    cvEl = document.createElement("div");
    cvEl.className = "cvm";
    cvEl.setAttribute("role", "menu");
    cvEl.setAttribute("aria-label", "Palette for color vision");
    cvEl.innerHTML = `<p>Color vision</p>` + VISIONS.map((v) => `<button role="menuitemradio" data-v="${v.id}" data-cv="${v.id}"><b>${v.name}</b><small>${v.gloss}</small><span>${D.settings.swatches()}</span></button>`).join("");
    cvEl.addEventListener("click", (e) => { e.stopPropagation(); const b = e.target.closest("button"); if (b) setVision(b.dataset.v); });
    uiEl.appendChild(cvEl);
    drawEye();
  }

  function controls() {
    addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      // a focused button or link takes its own Enter and space
      if ((k === "Enter" || k === " ") && e.target.closest && e.target.closest("button, a")) return;
      if (k === "Escape") { if (cvEl) toggleCv(false); if (overEl) toggleOver(); if (helpEl) toggleHelp(); return; }
      if (overEl && k.toLowerCase() !== "o") return;
      if (k === "ArrowRight" || k === " " || k === "PageDown" || k === "Enter") { e.preventDefault(); next(); }
      else if (k === "ArrowLeft" || k === "PageUp" || k === "Backspace") { e.preventDefault(); prev(); }
      else if (k === "Home") jump(0);
      else if (k === "End") jump(S.length - 1, 99);
      else if (k === "o" || k === "O") toggleOver();
      else if (k === "n" || k === "N") toggleNotes();
      else if (k === "f" || k === "F") { const el = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); }
      else if (k === "b" || k === "B" || k === ".") document.body.classList.toggle("blk");
      else if (k === "t" || k === "T") { t0 = performance.now(); notesEl && drawNotes(); }
      else if (k === "c" || k === "C") { const i = VISIONS.findIndex((v) => v.id === vision), v = VISIONS[(i + 1) % VISIONS.length]; setVision(v.id); toast("Palette: " + v.name + (v.id === "standard" ? "" : " (" + v.gloss + ")")); }
      else if (k === "?" || k === "/") toggleHelp();
    });
    // touch: a tap is a click and steps forward; a swipe to the left steps forward, a swipe to the right steps back
    let touch = null, swiped = 0;
    deckEl.addEventListener("touchstart", (e) => { touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    deckEl.addEventListener("touchend", (e) => {
      if (!touch || overEl) return;
      const t = e.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y;
      touch = null;
      if (Math.abs(dx) < 44 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      swiped = performance.now();
      if (dx < 0) next(); else prev();
    }, { passive: true });
    deckEl.addEventListener("click", (e) => {
      if (e.target.closest("a,button,[data-nonav]") || performance.now() - swiped < 500) return;
      if (cvEl) return toggleCv(false); // a click outside the list of palettes closes it and goes nowhere
      next();
    });
    addEventListener("contextmenu", (e) => { if (e.target.closest("#deck")) { e.preventDefault(); prev(); } });
    let idle;
    const wake = () => { document.body.classList.remove("idle"); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add("idle"), 2600); };
    addEventListener("pointermove", wake);
    wake();
    addEventListener("resize", layout);
    addEventListener("orientationchange", () => setTimeout(layout, 250));
    if (window.visualViewport) visualViewport.addEventListener("resize", layout);
    addEventListener("hashchange", () => { const [i, k] = fromHash(); if (i >= 0 && (i !== cur || k !== step)) jump(i, k); });
  }
  const fromHash = () => { const m = /^#([\w-]+)(?:\.(\d+))?$/.exec(location.hash); return m ? [S.findIndex((s) => s.def.id === m[1]), +(m[2] || 0)] : [-1, 0]; };

  let lastFrame = 0;
  function frameLoop(now) {
    const s = S[cur], dt = K.clamp((now - lastFrame) / 1000, 0, 0.1);
    lastFrame = now;
    if (s && s.loops.length && !document.body.classList.contains("blk")) {
      const t = (now - s.tEnter) / 1000;
      for (const fn of s.loops) fn(t, s.ctx, dt);
    }
    requestAnimationFrame(frameLoop);
  }

  D.start = async () => {
    try {
      uiEl = document.getElementById("ui");
      wipeEl = document.getElementById("wipe");
      if (PRINT) document.body.classList.add("print");
      if (CALM) document.body.classList.add("calm");
      setVision(vision, true);
      if (document.fonts && document.fonts.load) await Promise.all(['600 40px "Plex Sans"', '400 40px "Plex Sans"', '500 20px "Plex Mono"', 'italic 400 40px "Plex Serif"'].map((f) => document.fonts.load(f).catch(() => {})));
      layout();
      build();
      buildRail();
      layout();
      // in ?print, build has set every slide to its step
      if (!PRINT) {
        controls();
        buildPdf();
        buildEye();
        const [i, k] = fromHash();
        show(i >= 0 ? i : 0, k, { instant: HEADLESS });
        requestAnimationFrame(frameLoop);
      }
      // for tests and screenshots
      window.__deck = { S, next, prev, jump, info: () => ({ slide: cur, id: S[cur] && S[cur].def.id, step, steps: S[cur] && S[cur].steps, busy }), seek: (id, k) => jump(S.findIndex((s) => s.def.id === id), k) };
      window.ready = true;
    } catch (e) {
      window.bootError = String((e && e.stack) || e);
      console.error(e);
    }
  };
})();
