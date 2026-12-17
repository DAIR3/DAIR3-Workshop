// Curriculum design modules, after AID-CIF (Gutiérrez 2026, arXiv:2612.00952). Reusable in any lesson on course design.
//
//   "alignment"   the three elements of a curriculum specification arrive, link into a triangle, then stop agreeing
//                 { id, section, kicker, title, nodes: [{ name, sub, def, local }] x3, center: [aligned, broken],
//                   failHead, failures: [{ name, text }], source, notes }
//   "slo"         a weak learning outcome is examined against the four parts, then rewritten; two steps for each example
//                 { id, section, kicker, title, parts: [{ name, def }] x4,
//                   examples: [{ weak, weakVerb, verdict: [..4], strong: [[part, text], ...], found: [..4], origin }], notes }
//                 part is "v" (verb), "c" (content), "k" (condition), "s" (criterion / standard) or "" (plain)
//   "rewrites"    the same examples in two steps: every weak outcome on the left, then every rewrite on the right,
//                 with the four parts as a key under them (the key arrives with the rewrites)
//                 title2 is a second line of the title that arrives with the rewrites; with it the title is set
//                 smaller and on one line
//                 { id, section, kicker, title, title2, weakLabel, strongLabel, parts: [{ name, def }] x4,
//                   examples: [{ weak, weakVerb, strong: [[part, text], ...], origin }], notes }
//   "admissible"  personalized paths wander; with a specification they differ and stay inside the course
//                 { id, section, kicker, title, states: [{ head, text }] x2, labels: { start, end, set }, quote, source, notes }
"use strict";
(() => {
  DAIR3.css(`
  .al-stage { position: absolute; left: 80px; top: calc(var(--hy) + 38px); width: 1000px; height: 620px; }
  .al-stage svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .al-edge { stroke: var(--mist); stroke-width: 5; stroke-linecap: round; fill: none; stroke-dasharray: 700; stroke-dashoffset: 700; transition: stroke-dashoffset 1.1s var(--e-io), stroke 0.6s ease; }
  .al[data-s="1"] .al-edge, .al[data-s="2"] .al-edge { stroke-dashoffset: 0; }
  .al[data-s="1"] .al-edge:nth-of-type(2) { transition-delay: 0.25s; } .al[data-s="1"] .al-edge:nth-of-type(3) { transition-delay: 0.5s; }
  .al[data-s="2"] .al-edge { stroke: var(--coral); stroke-dasharray: 16 22; transition: stroke 0.5s ease; }
  .al-pulse { fill: var(--maize); opacity: 0; transition: opacity 0.5s ease 1s; }
  .al[data-s="1"] .al-pulse { opacity: 1; }
  .al-node { position: absolute; width: 272px; height: 314px; margin: -157px 0 0 -136px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 34px; box-sizing: border-box; opacity: 0; transform: translate(var(--fx), var(--fy)) scale(0.4) rotate(-30deg); transition: opacity 0.5s ease var(--d), transform 1s var(--e-back) var(--d), margin 0.9s var(--e-io); }
  .al-node.on { opacity: 1; transform: none; }
  .al-node b { font: 600 32px/1 var(--sans); letter-spacing: 0.02em; text-transform: uppercase; margin-bottom: 10px; }
  .al-node span { font: 500 21px/1.18 var(--sans); text-wrap: balance; }
  .al-node.n0 { background: var(--maize); color: var(--navy); } .al-node.n1 { background: var(--teal-2); color: var(--navy); } .al-node.n2 { background: var(--sky); color: var(--navy); }
  .al[data-s="2"] .n0 { margin-top: -175px; } .al[data-s="2"] .n1 { margin-left: -164px; margin-top: -147px; } .al[data-s="2"] .n2 { margin-left: -108px; margin-top: -147px; }
  .al-center { position: absolute; left: 500px; top: 368px; transform: translate(-50%, -50%); text-align: center; font: 500 22px/1.25 var(--mono); letter-spacing: 0.16em; text-transform: uppercase; white-space: nowrap; }
  .al-center.ok { color: var(--maize); } .al-center.no { color: var(--coral); }
  .al-side { position: absolute; left: 1140px; top: calc(var(--hy) + 40px); width: 668px; }
  .al-def { display: grid; grid-template-columns: 46px 1fr; gap: 6px 20px; margin-bottom: 28px; }
  .al-def i { width: 40px; height: 46px; margin-top: 2px; }
  .al-def h3 { font: 600 38px/1.1 var(--sans); margin: 0; }
  .al-def p { grid-column: 2; font: 400 25px/1.3 var(--sans); color: var(--mist); margin: 0; text-wrap: pretty; }
  .al-def .loc { grid-column: 2; font: 500 18px/1.2 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--light); margin-top: 6px; }
  .al-def .loc u { text-decoration: none; color: var(--mist); }
  .al-fail { position: absolute; left: 1140px; top: calc(var(--hy) + 40px); width: 668px; }
  .al-fail h3 { font: 600 38px/1.12 var(--sans); margin: 0 0 26px; color: var(--coral-2); }
  .al-fail .row { display: grid; grid-template-columns: 44px 1fr; gap: 18px; margin-bottom: 22px; }
  .al-fail .row svg { width: 40px; height: 40px; color: var(--coral); }
  .al-fail .row b { display: block; font: 600 31px/1.15 var(--sans); }
  .al-fail .row span { font: 400 25px/1.28 var(--sans); color: var(--mist); }
  .g-navy .src { color: var(--mist); opacity: 0.85; }

  .slo-card { position: relative; height: 404px; background: var(--paper); color: var(--ink); overflow: hidden; }
  .slo-card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 12px; background: var(--coral); transition: background 0.5s ease; }
  .slo-card.fix::before { background: var(--teal); }
  .slo-lab { position: absolute; left: 52px; top: 34px; font: 500 19px/1 var(--mono); letter-spacing: 0.14em; text-transform: uppercase; color: var(--coral); }
  .slo-lab.good { color: var(--teal); }
  .slo-org { position: absolute; right: 44px; top: 34px; font: 400 18px/1 var(--mono); letter-spacing: 0.04em; color: var(--slate); }
  .slo-weak { position: absolute; left: 52px; top: 78px; bottom: 28px; width: 1120px; display: flex; align-items: center; font: 600 82px/1.08 var(--sans); letter-spacing: -0.022em; }
  .slo-weak > div { text-wrap: balance; }
  .slo-weak u { text-decoration: none; box-decoration-break: clone; -webkit-box-decoration-break: clone; background-image: linear-gradient(var(--coral), var(--coral)); background-repeat: no-repeat; background-position: 0 100%; background-size: 0 8px; transition: background-size 0.7s var(--e-io) 0.5s, color 0.5s ease 0.5s; }
  .slo-card.diag .slo-weak u { background-size: 100% 8px; color: var(--coral); }
  .slo-strong { position: absolute; left: 52px; right: 60px; top: 78px; bottom: 22px; display: flex; align-items: center; font: 500 46px/1.44 var(--sans); letter-spacing: -0.008em; }
  .slo-strong > div { text-wrap: pretty; }
  .slo-strong mark { color: inherit; padding: 3px 10px 5px; margin: 0 -2px; box-decoration-break: clone; -webkit-box-decoration-break: clone; background: none; transition: background 0.5s ease var(--d, 0.3s); }
  .on > div > mark.v { background: var(--maize-t); --d: 0.4s; } .on > div > mark.c { background: var(--teal-t); --d: 0.75s; } .on > div > mark.k { background: var(--sky-t); --d: 1.1s; } .on > div > mark.s { background: var(--rose-t); --d: 1.45s; }
  .slo-stamp { position: absolute; right: 64px; font: 600 34px/1 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--coral); border: 5px solid var(--coral); padding: 14px 20px 12px; opacity: 0; transform: scale(2.4) rotate(-14deg); transition: opacity 0.2s ease, transform 0s linear 0.2s; background: rgba(250, 248, 243, 0.9); }
  /* the delay belongs to the arrival only: a stamp that leaves must be gone before the rewritten outcome is read */
  .slo-stamp.on { opacity: 0.94; transform: rotate(var(--r)); transition: opacity 0.18s ease var(--d), transform 0.4s cubic-bezier(0.2, 1.4, 0.4, 1) var(--d); }
  .slo-scan { position: absolute; top: 0; bottom: 0; left: -8%; width: 8%; background: linear-gradient(90deg, rgba(var(--teal-2-rgb), 0), rgba(var(--teal-2-rgb), 0.4) 70%, rgba(var(--teal-2-rgb), 0.95)); opacity: 0; pointer-events: none; }
  .slo-scan.go { animation: slo-scan 1.1s var(--e-io) forwards; }
  @keyframes slo-scan { 0% { left: -8%; opacity: 1; } 90% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
  .slo-parts { margin-top: 44px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 34px; }
  .slo-part { display: grid; grid-template-columns: 92px 1fr; gap: 0 22px; }
  .slo-lamp { grid-row: 1 / 4; width: 92px; height: 106px; background: var(--navy-3); display: grid; place-items: center; color: var(--navy); transition: background 0.45s ease, transform 0.5s var(--e-back); }
  .slo-lamp svg { width: 44px; height: 44px; opacity: 0; transition: opacity 0.3s ease; }
  .slo-lamp .q { position: absolute; font: 600 44px/1 var(--sans); opacity: 0; }
  .slo-part h3 { font: 600 36px/1.1 var(--sans); margin: 4px 0 6px; }
  .slo-part p { font: 400 25px/1.25 var(--sans); color: var(--mist); margin: 0; }
  .slo-part .v { font: 500 21px/1.25 var(--mono); letter-spacing: 0.02em; margin-top: 12px; min-height: 48px; color: var(--mist); transition: color 0.4s ease; }
  .slo-part.bad .slo-lamp { background: var(--coral); transform: scale(1.08); } .slo-part.bad .slo-lamp .x { opacity: 1; color: #fff; } .slo-part.bad .v { color: var(--coral-2); }
  .slo-part.meh .slo-lamp { background: var(--meh); } .slo-part.meh .slo-lamp .q { opacity: 1; color: var(--navy); } .slo-part.meh .v { color: var(--mist); }
  .slo-part.ok .slo-lamp { background: var(--pc); transform: scale(1.08); } .slo-part.ok .slo-lamp .y { opacity: 1; } .slo-part.ok .v { color: var(--pc); }
  .slo-part .slo-lamp .x, .slo-part .slo-lamp .y { position: absolute; }
  .slo-count { position: absolute; right: 112px; top: 92px; font: 500 20px/1 var(--mono); letter-spacing: 0.14em; color: var(--mist); }
  .slo-count b { color: var(--maize); font-weight: 500; }

  h1.t.rw-t { font-size: 62px; white-space: nowrap; }
  .lead.rw-t2 { font: 600 44px/1.15 var(--sans); letter-spacing: -0.018em; color: var(--light); margin: 14px 0 0; white-space: nowrap; }
  .lead.rw-t2 em { font-style: normal; font-weight: 600; color: var(--maize); }
  .rw { display: flex; flex-direction: column; }
  .rw-head, .rw-row { display: grid; grid-template-columns: 470px 1fr; gap: 0 62px; }
  .rw-head { margin: 0 0 12px; }
  .rw-head .cap.a { color: var(--coral-2); } .rw-head .cap.b { color: var(--teal-2); }
  .rw-rows { flex: 1; min-height: 0; display: grid; grid-auto-rows: 1fr; gap: 16px; }
  .rw-row { position: relative; }
  .rw-weak, .rw-strong { position: relative; box-sizing: border-box; background: var(--paper); color: var(--ink); display: flex; flex-direction: column; justify-content: center; }
  .rw-weak::before, .rw-strong::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 12px; background: var(--coral); }
  .rw-strong::before { background: var(--teal); }
  .rw-weak { padding: 12px 26px 14px 42px; font: 600 38px/1.1 var(--sans); letter-spacing: -0.018em; }
  .rw-weak > div { text-wrap: balance; }
  .rw-weak u { text-decoration: none; box-decoration-break: clone; -webkit-box-decoration-break: clone; background-image: linear-gradient(var(--coral), var(--coral)); background-repeat: no-repeat; background-position: 0 100%; background-size: 0 6px; transition: background-size 0.6s var(--e-io), color 0.5s ease; }
  .rw[data-s="1"] .rw-weak u { background-size: 100% 6px; color: var(--coral); }
  .rw-arrow { position: absolute; left: 480px; top: 50%; width: 42px; height: 22px; margin-top: -11px; color: var(--maize); }
  .rw-arrow svg { display: block; width: 100%; height: 100%; }
  .rw-strong { padding: 12px 34px 12px 44px; font: 500 27px/1.44 var(--sans); letter-spacing: -0.004em; }
  .rw-strong mark { color: inherit; padding: 2px 8px 4px; margin: 0 -2px; box-decoration-break: clone; -webkit-box-decoration-break: clone; background: none; transition: background 0.5s ease var(--md, 0.3s); }
  .rw-strong.on mark.v { background: var(--maize-t); --md: 0.5s; } .rw-strong.on mark.c { background: var(--teal-t); --md: 0.65s; } .rw-strong.on mark.k { background: var(--sky-t); --md: 0.8s; } .rw-strong.on mark.s { background: var(--rose-t); --md: 0.95s; }
  .rw-org { font: 400 16px/1 var(--mono); letter-spacing: 0.04em; color: var(--slate); margin-top: 8px; }
  .rw-parts { margin-top: 26px; display: grid; grid-template-columns: 1.3fr 0.95fr 1.2fr 0.9fr; gap: 30px; }
  .rw-part { display: grid; grid-template-columns: 44px 1fr; gap: 0 16px; align-items: center; }
  .rw-part i { grid-row: 1 / 3; width: 44px; height: 50px; background: var(--pc); }
  .rw-part b { font: 600 28px/1.1 var(--sans); }
  .rw-part span { font: 400 20px/1.2 var(--sans); color: var(--mist); white-space: nowrap; }

  .adm-text { position: absolute; left: 112px; top: calc(var(--hy) + 50px); width: 780px; }
  .adm-text .tag { margin-bottom: 26px; }
  .adm-text h3 { font: 600 52px/1.06 var(--sans); letter-spacing: -0.018em; margin: 0 0 20px; text-wrap: balance; }
  .adm-text p { font: 400 32px/1.3 var(--sans); color: var(--mist); margin: 0; text-wrap: pretty; }
  .adm-quote { margin-top: 38px; font: 400 italic 28px/1.34 var(--serif); color: var(--light); border-left: 4px solid var(--maize); padding-left: 26px; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes, ground: "navy" });
  const POS = [[500, 158], [205, 458], [795, 458]];
  // each node starts near the middle of the triangle and moves out to its corner
  const FROM = [["0px", "210px"], ["250px", "-90px"], ["-250px", "-90px"]];
  const COL = ["var(--maize)", "var(--teal-2)", "var(--sky)"];

  DAIR3.module("alignment", (o, K) => ({
    ...meta(o), steps: 3,
    html: () => `${K.head(o, K, 1700)}
      <div class="al" data-s="0">
        <div class="al-stage">
          <svg viewBox="0 0 1000 620">
            <path class="al-edge" d="M${POS[0]}L${POS[1]}"/><path class="al-edge" d="M${POS[1]}L${POS[2]}"/><path class="al-edge" d="M${POS[2]}L${POS[0]}"/>
            <circle class="al-pulse" r="11"/><circle class="al-pulse" r="11"/><circle class="al-pulse" r="11"/>
          </svg>
          ${o.nodes.map((n, i) => `<div class="al-node hex n${i}" data-at="0" style="left:${POS[i][0]}px;top:${POS[i][1]}px;--fx:${FROM[i][0]};--fy:${FROM[i][1]};--d:${0.5 + i * 0.7}s"><b>${K.esc(n.name)}</b><span>${K.esc(n.sub)}</span></div>`).join("")}
          <div class="al-center ok" data-at="1" data-until="2" data-fx="pop" style="--d:1.2s">${K.md(o.center[0])}</div>
          <div class="al-center no" data-at="2" data-fx="pop" style="--d:.3s">${K.md(o.center[1])}</div>
        </div>
        <div class="al-side" data-until="2">${o.nodes.map((n, i) => `<div class="al-def" data-at="0" data-fx="right" style="--d:${0.75 + i * 0.7}s"><i class="hex" style="background:${COL[i]}"></i><h3>${K.esc(n.name)}</h3><p>${K.md(n.def)}</p>${n.local ? `<div class="loc" data-at="1" data-fx="fade" style="--d:${1.2 + i * 0.2}s"><u>${K.esc(o.localLabel || "")}</u> ${K.esc(n.local)}</div>` : ""}</div>`).join("")}</div>
        <div class="al-fail" data-at="2" data-fx="fade"><h3>${K.md(o.failHead)}</h3>${o.failures.map((f, i) => `<div class="row" data-at="2" data-fx="right" style="--d:${0.35 + i * 0.3}s">${K.icon.cross}<div><b>${K.esc(f.name)}</b><span>${K.md(f.text)}</span></div></div>`).join("")}</div>
      </div>
      ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:2.4s">${K.esc(o.source)}</div>` : ""}`,
    setup(ctx) {
      K.hexfield(ctx, { calm: "none", density: 0.35, seed: 5 });
      const dots = ctx.$$(".al-pulse");
      // one pulse on each side of the triangle, all turning the same way
      ctx.loop((t) => dots.forEach((d, i) => {
        const a = POS[i], b = POS[(i + 1) % 3], p = (t * 0.33) % 1, e = K.ease.io3(p);
        d.setAttribute("cx", K.lerp(a[0], b[0], e)); d.setAttribute("cy", K.lerp(a[1], b[1], e));
      }));
    },
    onStep(k, ctx) { ctx.$(".al").dataset.s = Math.max(0, k); },
  }));

  const PC = ["var(--maize)", "var(--teal-2)", "var(--sky)", "var(--rose)"];
  DAIR3.module("slo", (o, K) => {
    const n = o.examples.length;
    // step 0: the first weak outcome alone. Then, for example i: step 2i+1 examines it and step 2i+2 rewrites it.
    const where = (k) => (k <= 0 ? { i: 0, ph: "raw" } : { i: Math.floor((k - 1) / 2), ph: (k - 1) % 2 ? "fix" : "diag" });
    return {
      ...meta(o), steps: 2 * n + 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="slo-count" data-at="0" data-fx="fade"${o.qr ? ' style="right:400px"' : ""}>EXAMPLE <b class="slo-i">1</b> OF ${n}</div>
        <div class="area"><div class="slo-card" data-at="0" data-fx="wipe" style="--d:.3s">
          ${o.examples.map((e, i) => {
            const w0 = i ? 2 * i + 1 : 0, s0 = 2 * i + 2;
            const weak = K.esc(e.weak).replace(K.esc(e.weakVerb), `<u>${K.esc(e.weakVerb)}</u>`);
            return `<div class="slo-lab" data-at="${w0}" data-until="${s0}" data-fx="fade">${K.esc(o.weakLabel)}</div>
              <div class="slo-weak" data-at="${w0}" data-until="${s0}" data-fx="blur" style="--d:${i ? 0 : 0.7}s"><div>${weak}</div></div>
              ${o.stamps.map((s, j) => `<div class="slo-stamp" data-at="${2 * i + 1}" data-until="${s0}" style="top:${134 + j * 104}px;--r:${j ? 3 : -5}deg;--d:${1.25 + j * 0.35}s">${K.esc(s)}</div>`).join("")}
              <div class="slo-lab good" data-at="${s0}" ${i < n - 1 ? `data-until="${s0 + 1}"` : ""} data-fx="fade">${K.esc(o.strongLabel)}</div>
              <div class="slo-org" data-at="${s0}" ${i < n - 1 ? `data-until="${s0 + 1}"` : ""} data-fx="fade">${K.esc(e.origin || "")}</div>
              <div class="slo-strong" data-at="${s0}" ${i < n - 1 ? `data-until="${s0 + 1}"` : ""} data-fx="rise"><div>${e.strong.map(([p, t]) => (p ? `<mark class="${p}">${K.esc(t)}</mark>` : K.esc(t))).join("")}</div></div>`;
          }).join("")}
          <div class="slo-scan"></div>
        </div>
        <div class="slo-parts">${o.parts.map((p, j) => `<div class="slo-part" data-at="0" data-fx="rise" style="--d:${0.9 + j * 0.12}s;--pc:${PC[j]}">
          <div class="slo-lamp hex"><span class="x">${K.icon.cross}</span><span class="y">${K.icon.check}</span><span class="q">?</span></div>
          <h3>${K.esc(p.name)}</h3><p>${K.esc(p.def)}</p><div class="v"></div></div>`).join("")}</div></div>`,
      setup(ctx) { K.hexfield(ctx, { calm: "none", density: 0.3, seed: 8 }); },
      onStep(k, ctx) {
        const { i, ph } = where(k), e = o.examples[i];
        const card = ctx.$(".slo-card");
        card.classList.toggle("diag", ph === "diag");
        card.classList.toggle("fix", ph === "fix");
        ctx.$(".slo-i").textContent = i + 1;
        const scan = ctx.$(".slo-scan");
        scan.classList.remove("go");
        if (ph === "diag" && !ctx.instant) { void scan.offsetWidth; scan.classList.add("go"); }
        ctx.$$(".slo-part").forEach((p, j) => {
          const st = ph === "raw" || k < 0 ? "" : ph === "fix" ? "ok" : e.verdict[j][0];
          const txt = ph === "raw" || k < 0 ? "" : ph === "fix" ? e.found[j] : e.verdict[j][1];
          const set = () => { p.classList.remove("bad", "meh", "ok"); if (st) p.classList.add(st); p.querySelector(".v").textContent = txt; };
          if (ph === "raw" || k < 0) set(); else ctx.after(ph === "diag" ? 0.45 + j * 0.22 : 0.4 + j * 0.35, set);
        });
      },
    };
  });

  // The same examples as "slo", all at once: the outcomes as often written on the left, then every rewrite on the right.
  DAIR3.module("rewrites", (o, K) => ({
    ...meta(o), steps: 2,
    html: () => `${o.title2 ? K.head(o, K, 1696).replace('<h1 class="t"', '<h1 class="t rw-t"').replace(/<\/div>$/, `<p class="lead rw-t2" data-at="1" data-fx="rise">${K.md(o.title2)}</p></div>`) : K.head(o, K, 1696)}
      <div class="area rw" data-s="0">
        <div class="rw-head"><span class="cap a" data-at="0" data-fx="fade" style="--d:.3s">${K.esc(o.weakLabel)}</span><span class="cap b" data-at="1" data-fx="fade">${K.esc(o.strongLabel)}</span></div>
        <div class="rw-rows">${o.examples.map((e, i) => {
          const weak = K.esc(e.weak).replace(K.esc(e.weakVerb), `<u>${K.esc(e.weakVerb)}</u>`);
          return `<div class="rw-row"><div class="rw-weak" data-at="0" data-fx="rise" style="--d:${(0.35 + i * 0.12).toFixed(2)}s"><div>${weak}</div></div>
            <i class="rw-arrow" data-at="1" data-fx="left">${K.icon.arrow}</i>
            <div class="rw-strong" data-at="1" data-fx="wipe"><div>${e.strong.map(([p, t]) => (p ? `<mark class="${p}">${K.esc(t)}</mark>` : K.esc(t))).join("")}</div>${e.origin ? `<div class="rw-org">${K.esc(e.origin)}</div>` : ""}</div></div>`;
        }).join("")}</div>
        <div class="rw-parts">${o.parts.map((p, j) => `<div class="rw-part" data-at="1" data-fx="rise" style="--d:${(0.9 + j * 0.08).toFixed(2)}s;--pc:${PC[j]}"><i class="hex"></i><b>${K.esc(p.name)}</b><span>${K.esc(p.def)}</span></div>`).join("")}</div>
      </div>`,
    setup(ctx) { K.hexfield(ctx, { calm: "none", density: 0.3, seed: 8 }); },
    onStep(k, ctx) { ctx.$(".rw").dataset.s = Math.max(0, k); },
  }));

  DAIR3.module("admissible", (o, K) => {
    const CX = 1410, CY = 548, R = 400, N = 12, M = 7;
    let mix = 0; // 0: paths wander; 1: every path ends at the outcome
    const rnd = K.rng(41);
    const start = [CX - R * 0.78, CY], goal = [CX + R * 0.72, CY];
    const paths = Array.from({ length: N }, (_, p) => {
      const dir = ((p / (N - 1)) - 0.5) * 2.3 + (rnd() - 0.5) * 0.3; // heading of the wild path
      const wild = [], kept = [];
      const bend = (rnd() - 0.5) * 1.3, amp = 0.25 + rnd() * 0.5, lane = ((p / (N - 1)) - 0.5) * 2;
      for (let m = 0; m <= M; m++) {
        const u = m / M;
        const len = u * (520 + rnd() * 260);
        const a = dir + bend * u * u + Math.sin(u * 5 + p) * 0.18;
        wild.push([start[0] + len * Math.cos(a) * 0.95 + 20 * u, start[1] + len * Math.sin(a)]);
        // the kept path: its own lane through the hexagon, then to the common end
        const x = K.lerp(start[0], goal[0], u);
        const env = Math.sin(Math.PI * u);
        let y = CY + lane * R * 0.62 * env + Math.sin(u * 9 + p * 1.7) * 26 * amp * env;
        kept.push([x, y]);
      }
      return { wild, kept, ph: rnd(), sp: 0.1 + rnd() * 0.07 };
    });
    return {
      ...meta(o), steps: 2,
      html: () => `${K.head(o, K, 940)}
        ${o.states.map((s, i) => `<div class="adm-text" data-at="${i}" ${i ? "" : 'data-until="1"'} data-fx="rise" style="--d:${i ? 0.3 : 0.5}s"><span class="tag ${i ? "" : "line"}" ${i ? "" : 'style="color:var(--coral);box-shadow:inset 0 0 0 2px var(--coral)"'}>${K.esc(s.tag)}</span><h3>${K.md(s.head)}</h3><p>${K.md(s.text)}</p>${i && o.quote ? `<div class="adm-quote" data-at="1" data-fx="fade" style="--d:1.2s">${K.md(o.quote)}</div>` : ""}</div>`).join("")}
        ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:1.5s">${K.esc(o.source)}</div>` : ""}`,
      setup(ctx) {
        const c = K.canvas(ctx.body);
        ctx.body.insertBefore(c.cv, ctx.body.firstChild);
        const L = o.labels;
        const draw = (t, _ctx, dt = 1 / 60) => {
          if (!c.cv.width) return;
          const target = ctx.step >= 1 ? 1 : 0;
          // an exponential approach with a time constant of 0.36 s: the same on a 30, 60 or 120 Hz screen
          mix = ctx.instant ? target : mix + (target - mix) * (1 - Math.exp(-dt / 0.36));
          const g = c.g, e = K.ease.io3(K.clamp(mix));
          // the colors of the palette in use: a path is coral while it wanders and teal-2 once it is admissible
          const teal2 = K.color("teal-2"), t2 = K.rgb("teal-2"), co = K.rgb("coral"), maize = K.color("maize"), light = K.rgb("light");
          g.clearRect(0, 0, 1920, 1080);
          // the admissible set
          if (e > 0.01) {
            g.save();
            g.globalAlpha = e;
            const hp = new Path2D(K.hexPath(CX, CY, R));
            g.fillStyle = `rgba(${t2},0.10)`; g.fill(hp);
            g.strokeStyle = teal2; g.lineWidth = 5; g.stroke(hp);
            g.font = '500 20px "Plex Mono"'; g.fillStyle = teal2; g.textAlign = "center";
            g.fillText(L.set.toUpperCase().split("").join(" "), CX, CY - R + 122);
            g.restore();
          }
          g.lineCap = "round"; g.lineJoin = "round";
          paths.forEach((p, pi) => {
            const pts = p.wild.map((w, m) => [K.lerp(w[0], p.kept[m][0], e), K.lerp(w[1], p.kept[m][1], e)]);
            const col = (a) => `rgba(${Math.round(K.lerp(co[0], t2[0], e))},${Math.round(K.lerp(co[1], t2[1], e))},${Math.round(K.lerp(co[2], t2[2], e))},${a})`;
            const grow = ctx.instant ? 1 : K.clamp((t - 0.9 - pi * 0.07) / 1.4);
            if (grow <= 0) return;
            const smooth = (upTo) => {
              g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
              const last = upTo * M;
              for (let m = 1; m <= M; m++) {
                if (m - 1 >= last) break;
                const f = Math.min(1, last - (m - 1));
                const a = pts[m - 1], b = pts[m];
                const q = [K.lerp(a[0], b[0], f), K.lerp(a[1], b[1], f)];
                g.lineTo(q[0], q[1]);
              }
            };
            g.strokeStyle = col(0.42); g.lineWidth = 3; smooth(grow); g.stroke();
            // a learner moves along the path
            const u = ((t * p.sp + p.ph) % 1) * grow, f = u * M, m = Math.min(M - 1, Math.floor(f));
            const x = K.lerp(pts[m][0], pts[m + 1][0], f - m), y = K.lerp(pts[m][1], pts[m + 1][1], f - m);
            g.fillStyle = col(1); g.beginPath(); g.arc(x, y, 9, 0, 6.3); g.fill();
            g.fillStyle = `rgba(${light},0.95)`; g.beginPath(); g.arc(x, y, 3.4, 0, 6.3); g.fill();
          });
          // start and end
          const node = (x, y, label, a, colr) => { g.save(); g.globalAlpha = a; g.fillStyle = colr; g.fill(new Path2D(K.hexPath(x, y, 30))); g.font = '500 19px "Plex Mono"'; g.fillStyle = `rgb(${light})`; g.textAlign = "center"; g.fillText(label.toUpperCase(), x, y + 62); g.restore(); };
          node(start[0], start[1], L.start, ctx.instant ? 1 : K.clamp((t - 0.5) / 0.6), maize);
          node(goal[0], goal[1], L.end, e, maize);
        };
        ctx.loop(draw);
        this._draw = draw;
      },
      onStep(k, ctx) {
        if (ctx.prev < 0 && !ctx.instant) mix = 0; // entered from the slide before: start from the wandering paths
        if (ctx.instant && this._draw) this._draw(9);
      },
    };
  });
})();
