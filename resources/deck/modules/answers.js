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
//   "answers"  both on one slide, in three steps: the question and the board; every tile travels to its place on the
//              logarithmic axis and becomes a dot; the closing band. Without lines there are two steps: the board,
//              then the plot and the closing band together, and the tiles of the board are taller
//              { id, section, kicker, title, label, question, lines: [text under the board, text under the plot],
//                answers, modal, decades: 7, range, ratio, close: { head, text }, notes }
//              a person who reported two numbers keeps both tiles in one row, so the board may show that person one place later
//              with shots: [{ name, text, img, join }] the board is not shown. In its place the slide walks through
//              screenshots, one click each: their list on the left, the one in focus on the right (the layout of the
//              module "screens", under a title of full width). A screenshot with join: true is set under the one before
//              it, which stays. The click after the last screenshot brings the question, the plot and the closing band.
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

  .mg-top .cap { margin: 0 0 12px; }
  .mg-q { font: 400 italic 42px/1.15 var(--serif); margin: 0; white-space: nowrap; }
  .mg-stage { position: absolute; left: 0; top: 100px; width: 1696px; height: 430px; }
  .mg-stage .sp-range { top: 44px; }
  .mg-stage .mg-ax { position: absolute; left: 0; top: 0; width: 1696px; height: 430px; overflow: visible; }
  /* one element for each answer: a tile of the board at step 0, a dot of the plot from step 1 on */
  .mg .mg-it { position: absolute; box-sizing: border-box; left: var(--tx); top: var(--ty); width: var(--tw); height: var(--th, 108px); border-radius: var(--tr, 6px); background-color: var(--navy); color: var(--paper); display: grid; place-items: center; font: 500 37px/1 var(--mono); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; transform-origin: 50% 0; transform: perspective(700px) rotateX(-88deg); }
  .mg .mg-it.on { transform: none; transition: opacity 0.3s ease var(--d), transform 0.7s var(--e-back) var(--d), left 1s var(--e-io) var(--m), top 1s var(--e-io) var(--m), width 0.7s var(--e-io) var(--m), height 0.7s var(--e-io) var(--m), border-radius 0.7s ease var(--m), background-color 0.6s ease var(--m), box-shadow 0.6s ease var(--m); }
  .mg-it b { font-weight: 500; transition: opacity 0.25s ease var(--m); }
  .mg-it::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: rgba(250, 248, 243, 0.22); transition: opacity 0.25s ease; }
  .mg:not([data-s="0"]) .mg-it { left: var(--dx); top: var(--dy); width: 22px; height: 22px; border-radius: 11px; }
  .mg:not([data-s="0"]) .mg-it b, .mg:not([data-s="0"]) .mg-it::after { opacity: 0; }
  .mg:not([data-s="0"]) .mg-it.m { background-color: var(--teal); }
  .mg:not([data-s="0"]) .mg-it.h { background-color: var(--paper); box-shadow: inset 0 0 0 2.5px var(--navy); }
  /* with shots there is no board: every answer is a dot from the start, and drops onto the axis */
  .mg.nb .mg-it { left: var(--dx); top: var(--dy); width: 22px; height: 22px; border-radius: 11px; transform: translateY(-70px); }
  .mg.nb .mg-it.on { transform: none; transition: opacity 0.3s ease var(--d), transform 0.65s var(--e-back) var(--d); }
  .mg.nb .mg-it b, .mg.nb .mg-it::after { display: none; }
  .mg.nb .mg-it.m { background-color: var(--teal); }
  .mg.nb .mg-it.h { background-color: var(--paper); box-shadow: inset 0 0 0 2.5px var(--navy); }
  .sc-list.mg-sl, .sc-stage.mg-ss { top: calc(var(--hy) + 46px); }
  .mg-sl .sc-item { grid-template-columns: 50px 1fr; gap: 0 20px; padding: 14px 0; }
  .mg-sl .sc-item i { width: 50px; height: 58px; font-size: 24px; }
  .mg-sl .sc-item h3 { font-size: 34px; margin-top: 11px; }
  .mg-sl .sc-item p { font-size: 26px; text-wrap: pretty; }
  .mg-sl .sc-item.cur p { max-height: 240px; margin: 6px 0 8px; }
  .sc-shot.mg-col { display: flex; flex-direction: column; align-items: flex-end; gap: 30px; }
  .sc-shot.mg-col img { position: static; width: 100%; max-height: none; }
  .mg-foot { position: absolute; left: 0; right: 0; bottom: 0; height: 172px; }
  .mg-lines { position: absolute; inset: 0; display: grid; grid-template-columns: 660px 1fr; gap: 0 80px; align-items: center; border-top: 2px solid var(--line); }
  .mg-l1 { font: 400 32px/1.3 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .mg-l1 em { font-style: normal; font-weight: 600; color: var(--fg); }
  .mg-l2 { font: 600 46px/1.14 var(--sans); letter-spacing: -0.016em; margin: 0; text-wrap: balance; }
  .mg-l2 em { font-style: normal; color: var(--acc); }
  .mg-foot .mg-close { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; }
  .mg-foot .mg-close h3 { font-size: 40px; }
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

  DAIR3.module("answers", (o, K) => {
    // with no lines under the board, the plot and the closing band arrive in one step, and the board may use the room of the foot
    // with shots, the screenshots take the steps 0 to S - 1, and the plot and the closing band arrive together at step S
    const SH = o.shots, S = SH ? SH.length : 0;
    const L = SH ? null : o.lines, plotAt = SH ? S : 1, closeAt = SH ? S : L ? 2 : 1, boardAt = SH ? S : 0;
    const groups = [];
    (SH || []).forEach((it, i) => { if (it.join && groups.length) groups[groups.length - 1].push({ ...it, i }); else groups.push([{ ...it, i }]); });
    const COLS = 7, TW = 228, TH = L ? 108 : 150, GX = (1696 - COLS * TW) / (COLS - 1), GY = L ? 18 : 22, TY = 30;
    const AX = 70, AW = 1556, N = o.decades || 7, DEC = AW / N, AY = 318, R = 11, STEP = 24, BY = AY + 70;
    const X = (v) => AX + Math.log10(v) * DEC;
    // the board: one place for each number; the two numbers of one person stay side by side in one row
    const its = [], queue = o.answers.map((a) => a.split(" or "));
    let slot = 0;
    while (queue.length) {
      let i = 0;
      if ((slot % COLS) + queue[0].length > COLS) { i = queue.findIndex((q) => q.length === 1); if (i < 0) { slot += COLS - (slot % COLS); i = 0; } }
      const parts = queue.splice(i, 1)[0];
      parts.forEach((p, j) => {
        const col = slot % COLS, row = Math.floor(slot / COLS), join = parts.length > 1;
        its.push({ s: j ? "or " + p : p, v: +p.replace(/,/g, ""), modal: !j && p === o.modal, hollow: j > 0,
          tx: col * (TW + GX) - (join && j ? GX / 2 : 0), ty: TY + row * (TH + GY), tw: TW + (join ? GX / 2 : 0), tr: !join ? "" : j ? "0 6px 6px 0" : "6px 0 0 6px" });
        slot++;
      });
    }
    // the plot: equal and nearly equal answers pile up
    const byValue = [...its].sort((a, b) => a.v - b.v), placed = [];
    byValue.forEach((d, i) => {
      d.x = X(d.v); d.rank = i;
      let lvl = 0;
      while (placed.some((p) => Math.hypot(p.x - d.x, p.y - (AY - R - 10 - lvl * STEP)) < STEP - 0.5)) lvl++;
      d.y = AY - R - 10 - lvl * STEP;
      placed.push(d);
    });
    const lo = byValue[0], hi = byValue[byValue.length - 1], mod = byValue.filter((d) => d.modal);
    const topAt = (v) => Math.min(...byValue.filter((d) => d.v === v).map((d) => d.y));
    let raf = 0;
    return {
      ...meta(o), steps: o.close ? closeAt + 1 : plotAt + 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area mg${SH ? " nb" : ""}" data-s="0">
          <div class="mg-top"><div class="cap" data-at="${boardAt}" data-fx="fade" style="--d:.2s">${K.esc(o.label || "")}</div><p class="mg-q" data-at="${boardAt}" data-fx="rise" style="--d:.25s">${K.md(o.question)}</p></div>
          <div class="mg-stage">
            <svg class="sp-plot mg-ax" viewBox="0 0 1696 430">
              <line class="ax" data-at="${plotAt}" x1="${AX - 30}" y1="${AY}" x2="${AX + AW + 30}" y2="${AY}"/>
              ${Array.from({ length: N + 1 }, (_, k) => `<line class="tk" data-at="${plotAt}" x1="${AX + k * DEC}" y1="${AY}" x2="${AX + k * DEC}" y2="${AY + 14}" style="--d:${(0.1 + k * 0.04).toFixed(2)}s"/><text class="tl" data-at="${plotAt}" x="${AX + k * DEC}" y="${AY + 44}" text-anchor="middle" style="--d:${(0.15 + k * 0.04).toFixed(2)}s">${(10 ** k).toLocaleString("en-US")}</text>`).join("")}
              <text data-at="${plotAt}" x="${lo.x.toFixed(1)}" y="${topAt(lo.v) - R - 12}" text-anchor="middle" style="--d:1.2s">${K.esc(lo.s)}</text>
              <text data-at="${plotAt}" x="${hi.x.toFixed(1)}" y="${topAt(hi.v) - R - 12}" text-anchor="middle" style="--d:1.2s">${K.esc(hi.s)}</text>
              ${mod.length ? `<text class="md" data-at="${plotAt}" x="${(mod[0].x + R + 16).toFixed(1)}" y="${(mod[0].y + mod[mod.length - 1].y) / 2 + 9}" style="--d:1.2s">${K.esc(o.modal)}</text>` : ""}
              <path class="sp-br" data-at="${plotAt}" d="M${lo.x.toFixed(1)} ${BY - 14}V${BY}H${hi.x.toFixed(1)}V${BY - 14}" style="--len:${Math.ceil(hi.x - lo.x + 28)};--d:1.3s"/>
              ${o.ratio ? `<text class="rt" data-at="${plotAt}" x="${((lo.x + hi.x) / 2).toFixed(1)}" y="${BY + 34}" text-anchor="middle" style="--d:1.9s">${K.esc(o.ratio)}</text>` : ""}
            </svg>
            ${o.range ? `<p class="sp-range" data-at="${plotAt}" data-fx="rise" style="--d:1.2s">${K.md(o.range)}</p>` : ""}
            ${its.map((d, i) => `<div class="mg-it${d.modal ? " m" : ""}${d.hollow ? " h" : ""}" data-at="${boardAt}" style="--tx:${d.tx.toFixed(1)}px;--ty:${d.ty}px;--tw:${d.tw.toFixed(1)}px;--th:${TH}px;${d.tr ? `--tr:${d.tr};` : ""}--dx:${(d.x - R).toFixed(1)}px;--dy:${d.y - R}px;--d:${(SH ? 0.45 + d.rank * 0.05 : 0.3 + i * 0.04).toFixed(2)}s;--m:${(d.rank * 0.02).toFixed(2)}s"><b data-v="${K.esc(d.s)}">${K.esc(d.s)}</b></div>`).join("")}
          </div>
          <div class="mg-foot">
            ${L ? `<div class="mg-lines" data-at="0" ${o.close ? 'data-until="2"' : ""} data-fx="fade">
              <p class="mg-l1" data-at="0" data-fx="rise" style="--d:.6s">${K.md(L[0])}</p>
              <p class="mg-l2" data-at="1" data-fx="rise" style="--d:.9s">${K.md(L[1])}</p>
            </div>` : ""}
            ${o.close ? `<div class="band mg-close" data-at="${closeAt}" data-fx="wipe" style="--d:${L ? 0.25 : 0.9}s"><h3>${K.md(o.close.head)}</h3>${o.close.text ? `<p>${K.md(o.close.text)}</p>` : ""}</div>` : ""}
          </div>
        </div>
        ${SH ? `<div class="sc-list mg-sl" data-at="0" data-until="${S}" data-fx="fade" style="--d:.3s">${SH.map((it, i) => `<div class="sc-item"><i class="hex">${i + 1}</i><h3>${K.md(it.name)}</h3><p>${K.md(it.text)}</p></div>`).join("")}</div>
        <div class="sc-stage mg-ss">${groups.map((g) => `<div class="sc-shot${g.length > 1 ? " mg-col" : ""}" data-at="${g[0].i}" data-until="${g[g.length - 1].i + 1}" data-fx="rise" style="--d:${g[0].i ? 0.1 : 0.4}s">${g.map((it) => `<img${g.length > 1 ? ` data-at="${it.i}" data-fx="rise"` : ""} alt="${K.esc(it.name.replace(/[*^]/g, ""))}" src="${K.asset(it.img)}">`).join("")}</div>`).join("")}</div>` : ""}`,
      onStep(k, ctx) {
        ctx.$(".mg").dataset.s = Math.max(0, k);
        if (SH) { ctx.$$(".sc-item").forEach((e, i) => { e.classList.toggle("cur", i === k); e.classList.toggle("seen", i < k); }); return; }
        const cells = ctx.$$(".mg-it b");
        cancelAnimationFrame(raf);
        cells.forEach((c) => { c.textContent = c.dataset.v; });
        if (k !== 0 || ctx.prev >= 0 || ctx.instant) return;
        // the tiles turn like a departures board: digits run until each tile settles on its answer
        const rnd = K.rng(11), t0 = performance.now();
        let n = 0;
        const tick = (now) => {
          const t = (now - t0) / 1000;
          let busy = false;
          cells.forEach((c, i) => {
            if (t < 0.8 + i * 0.04) { busy = true; if (n % 3 === 0) c.textContent = c.dataset.v.replace(/\d/g, () => Math.floor(rnd() * 10)); } else if (c.textContent !== c.dataset.v) c.textContent = c.dataset.v;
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
