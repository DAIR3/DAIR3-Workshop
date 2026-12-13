// Many answers to one question. Two modules that read the same list, for a class that compares its own results.
// Adapted from the slides "nineteen" and "spread" of the talk "The Flaws of Others" (Gutiérrez, UT Health San Antonio, December 2026).
//
//   "board"    the question, then every answer on a board of tiles; the most frequent answer lights up
//              { id, section, kicker, title, label, question, lines: [text of step 1, text of step 2],
//                answers: ["112,565", "6", "112,565 or 43,453", ...], modal: "112,565", notes }
//              an answer "a or b" is one person who reported two numbers; it takes two tiles
//   "spread"   the same answers as dots on one logarithmic axis; then why they differ; then what follows
//              { id, section, kicker, title, answers, modal, decades: 7, range, ratio,
//                points: [{ head, text }, ...], close: { head, text }, notes }
//              one step for the plot, one for each point, one for the close
"use strict";
(() => {
  DAIR3.css(`
  .bd { display: grid; grid-template-columns: 590px 1fr; gap: 70px; align-items: start; }
  .bd-left i { display: block; width: 60px; height: 4px; background: var(--ink); margin: 4px 0 18px; }
  .bd-left .cap { margin: 0 0 26px; }
  .bd-q { font: 400 italic 47px/1.2 var(--serif); margin: 0 0 42px; text-wrap: balance; }
  .bd-l1 { font: 400 33px/1.3 var(--sans); color: var(--fg2); margin: 0 0 38px; text-wrap: pretty; }
  .bd-l1 em { font-style: normal; font-weight: 600; color: var(--fg); }
  .bd-l2 { font: 600 46px/1.16 var(--sans); letter-spacing: -0.016em; margin: 0; text-wrap: balance; }
  .bd-l2 em { font-style: normal; color: var(--acc); }
  .bd-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .bd-grid .bd-tile { position: relative; height: 124px; border-radius: 6px; background: var(--navy); color: var(--paper); display: flex; align-items: center; justify-content: space-around; font: 500 38px/1 var(--mono); font-variant-numeric: tabular-nums; overflow: hidden; transform-origin: 50% 0; transform: perspective(700px) rotateX(-88deg); transition: opacity 0.3s ease var(--d, 0s), transform 0.7s var(--e-back) var(--d, 0s); }
  .bd-grid .bd-tile.on { transform: none; }
  .bd-tile.two { grid-column: span 2; }
  .bd-tile b { position: relative; z-index: 1; flex: 1; text-align: center; font-weight: 500; }
  .bd-tile u { position: absolute; top: 0; bottom: 0; left: 0; width: 100%; background: var(--teal); text-decoration: none; transform: scaleY(0); transform-origin: 50% 0; transition: transform 0.5s var(--e-io) var(--m, 0s); }
  .bd-tile.two u { width: calc(50% - 4px); }
  .bd[data-s="2"] .bd-tile u { transform: none; }
  .bd-tile::after { content: ""; position: absolute; z-index: 2; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: rgba(250, 248, 243, 0.22); }

  .sp { display: flex; flex-direction: column; }
  .sp-plot { flex: 1 1 0; min-height: 0; width: 100%; overflow: visible; }
  .sp-range { position: absolute; left: 0; top: 0; font: 500 37px/1.2 var(--sans); letter-spacing: -0.012em; margin: 0; }
  .sp-plot .ax { stroke: var(--ink); stroke-width: 3; }
  .sp-plot .tk { stroke: var(--ink); stroke-width: 2.5; }
  .sp-plot text { font: 500 27px/1 var(--mono); fill: var(--ink); }
  .sp-plot text.tl { font-size: 22px; font-weight: 400; fill: var(--slate); }
  .sp-plot text.md { fill: var(--teal); }
  .sp-plot text.rt { font-weight: 600; }
  .sp-plot .sp-dot { fill: var(--navy); transform: translateY(-70px); transform-box: fill-box; transition: opacity 0.3s ease var(--d, 0s), transform 0.65s var(--e-back) var(--d, 0s); }
  .sp-plot .sp-dot.on { transform: none; }
  .sp-plot .sp-dot.m { fill: var(--teal); }
  .sp-plot .sp-dot.h { fill: var(--paper); stroke: var(--navy); stroke-width: 2.5; }
  .sp-plot .sp-br { fill: none; stroke: var(--ink); stroke-width: 2.5; opacity: 1; stroke-dasharray: var(--len); stroke-dashoffset: var(--len); transition: stroke-dashoffset 1s var(--e-io) var(--d, 0s); }
  .sp-plot .sp-br.on { stroke-dashoffset: 0; }
  .sp-foot { position: relative; margin-top: 30px; }
  .sp-pts { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 90px; }
  .sp-pt { border-top: 4px solid var(--acc); padding-top: 22px; }
  .sp-pt h3 { font: 600 40px/1.14 var(--sans); letter-spacing: -0.014em; margin: 0 0 12px; text-wrap: balance; }
  .sp-pt p { font: 400 28px/1.3 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .sp-close { position: absolute; left: 0; right: 0; bottom: 0; min-height: 100%; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; padding: 32px 44px 34px 54px; background: var(--navy); color: var(--light); }
  .sp-close::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 12px; background: var(--maize); }
  .sp-close h3 { font: 600 40px/1.16 var(--sans); letter-spacing: -0.014em; margin: 0 0 14px; text-wrap: balance; }
  .sp-close h3 em { font-style: normal; color: var(--maize); }
  .sp-close p { font: 400 28px/1.3 var(--sans); color: var(--mist); margin: 0; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });

  DAIR3.module("board", (o, K) => {
    let raf = 0;
    const settle = (cells) => cells.forEach((c) => { c.textContent = c.dataset.v; });
    return {
      ...meta(o), steps: 3,
      html: () => {
        let m = 0;
        const tiles = o.answers.map((a, i) => {
          const parts = a.split(" or "), hit = parts[0] === o.modal;
          const cells = parts.map((p, j) => `<b data-v="${K.esc(j ? "or " + p : p)}">${K.esc(j ? "or " + p : p)}</b>`).join("");
          return `<div class="bd-tile${parts.length > 1 ? " two" : ""}" data-at="0" style="--d:${(0.35 + i * 0.05).toFixed(2)}s">${hit ? `<u style="--m:${(0.1 + m++ * 0.07).toFixed(2)}s"></u>` : ""}${cells}</div>`;
        }).join("");
        return `${K.head(o, K, 1696)}
        <div class="area bd" data-s="0">
          <div class="bd-left">
            <i data-at="0" data-fx="grow-x" style="--d:.2s"></i>
            <div class="cap" data-at="0" data-fx="fade" style="--d:.2s">${K.esc(o.label || "")}</div>
            <p class="bd-q" data-at="0" data-fx="rise" style="--d:.3s">${K.md(o.question)}</p>
            <p class="bd-l1" data-at="1" data-fx="rise">${K.md(o.lines[0])}</p>
            <p class="bd-l2" data-at="2" data-fx="rise" style="--d:.5s">${K.md(o.lines[1])}</p>
          </div>
          <div class="bd-grid">${tiles}</div>
        </div>`;
      },
      onStep(k, ctx) {
        ctx.$(".bd").dataset.s = Math.max(0, k);
        const cells = ctx.$$(".bd-tile b");
        cancelAnimationFrame(raf);
        settle(cells);
        if (k !== 0 || ctx.prev >= 0 || ctx.instant) return;
        // the tiles turn like a departures board: digits run until each tile settles on its answer
        const rnd = K.rng(11), t0 = performance.now();
        let n = 0;
        const tick = (now) => {
          const t = (now - t0) / 1000;
          let busy = false;
          cells.forEach((c, i) => {
            if (t < 0.9 + i * 0.05) { busy = true; if (n % 3 === 0) c.textContent = c.dataset.v.replace(/\d/g, () => Math.floor(rnd() * 10)); } else if (c.textContent !== c.dataset.v) c.textContent = c.dataset.v;
          });
          n++;
          if (busy) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      onLeave() { cancelAnimationFrame(raf); },
    };
  });

  DAIR3.module("spread", (o, K) => {
    const AX = 70, AW = 1556, N = o.decades || 7, DEC = AW / N, AY = 392, R = 13, STEP = 28, H = 516;
    const X = (v) => AX + Math.log10(v) * DEC;
    const vals = [];
    o.answers.forEach((a) => a.split(" or ").forEach((p, j) => vals.push({ v: +p.replace(/,/g, ""), s: p, modal: !j && p === o.modal, hollow: j > 0 })));
    vals.sort((a, b) => a.v - b.v);
    // one dot for each answer; equal and nearly equal answers pile up
    const placed = [];
    vals.forEach((d) => {
      d.x = X(d.v);
      let lvl = 0;
      while (placed.some((p) => Math.hypot(p.x - d.x, p.y - (AY - R - 12 - lvl * STEP)) < STEP - 0.5)) lvl++;
      d.y = AY - R - 12 - lvl * STEP;
      placed.push(d);
    });
    const lo = vals[0], hi = vals[vals.length - 1], mod = vals.filter((d) => d.modal);
    const topAt = (v) => Math.min(...vals.filter((d) => d.v === v).map((d) => d.y));
    const steps = 1 + (o.points || []).length + (o.close ? 1 : 0), last = steps - 1;
    const BY = AY + 82;
    return {
      ...meta(o), steps,
      html: () => `${K.head(o, K, 1696)}
        <div class="area sp">
          <p class="sp-range" data-at="0" data-fx="rise" style="--d:.4s">${K.md(o.range || "")}</p>
          <svg class="sp-plot" viewBox="0 0 1696 ${H}">
            <line class="ax" data-at="0" x1="${AX - 30}" y1="${AY}" x2="${AX + AW + 30}" y2="${AY}" style="--d:.2s"/>
            ${Array.from({ length: N + 1 }, (_, k) => `<line class="tk" data-at="0" x1="${AX + k * DEC}" y1="${AY}" x2="${AX + k * DEC}" y2="${AY + 16}" style="--d:${0.4 + k * 0.06}s"/><text class="tl" data-at="0" x="${AX + k * DEC}" y="${AY + 50}" text-anchor="middle" style="--d:${0.5 + k * 0.06}s">${(10 ** k).toLocaleString("en-US")}</text>`).join("")}
            ${vals.map((d, i) => `<circle class="sp-dot${d.modal ? " m" : ""}${d.hollow ? " h" : ""}" data-at="0" cx="${d.x.toFixed(1)}" cy="${d.y}" r="${d.hollow ? R - 1.25 : R}" style="--d:${(0.9 + i * 0.06).toFixed(2)}s"/>`).join("")}
            <text data-at="0" x="${lo.x.toFixed(1)}" y="${topAt(lo.v) - R - 14}" text-anchor="middle" style="--d:1.2s">${K.esc(lo.s)}</text>
            <text data-at="0" x="${hi.x.toFixed(1)}" y="${topAt(hi.v) - R - 14}" text-anchor="middle" style="--d:2.2s">${K.esc(hi.s)}</text>
            ${mod.length ? `<text class="md" data-at="0" x="${(mod[0].x + R + 18).toFixed(1)}" y="${(mod[0].y + mod[mod.length - 1].y) / 2 + 9}" style="--d:2.1s">${K.esc(o.modal)}</text>` : ""}
            <path class="sp-br" data-at="0" d="M${lo.x.toFixed(1)} ${BY - 14}V${BY}H${hi.x.toFixed(1)}V${BY - 14}" style="--len:${Math.ceil(hi.x - lo.x + 28)};--d:2.4s"/>
            ${o.ratio ? `<text class="rt" data-at="0" x="${((lo.x + hi.x) / 2).toFixed(1)}" y="${BY + 34}" text-anchor="middle" style="--d:3s">${K.esc(o.ratio)}</text>` : ""}
          </svg>
          <div class="sp-foot"><div class="sp-pts">${(o.points || []).map((p, i) => `<div class="sp-pt" data-at="${i + 1}" ${o.close ? `data-until="${last}"` : ""} data-fx="rise"><h3>${K.md(p.head)}</h3><p>${K.md(p.text)}</p></div>`).join("")}</div>
          ${o.close ? `<div class="sp-close" data-at="${last}" data-fx="wipe" style="--d:.35s"><h3>${K.md(o.close.head)}</h3><p>${K.md(o.close.text)}</p></div>` : ""}</div>
        </div>`,
    };
  });
})();
