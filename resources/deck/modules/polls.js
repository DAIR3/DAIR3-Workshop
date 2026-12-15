// Modules for what a room answered, and for what a session asks.
//
//   "cloud"      the words a room gave to one question, sized by how often they came; the rarest arrive first
//                { id, section, kicker, title, question, rows: [[[word, weight], ...], ...], source, notes }
//                weight is 3 (most frequent), 2 or 1. A row of the list is a row on the slide.
//   "questions"  numbered questions, one step each, with the points under each question
//                { id, section, kicker, title, from, items: [{ q, points: [..] }], once, notes }
//                with once: true all the questions arrive in one step
//   "polls"      two polls side by side and one conclusion: bars for a question with several answers,
//                shares for a question with one answer, drawn with one mark for each respondent
//                { id, section, kicker, title,
//                  bars:   { q, sub, rows: [{ label, pct }] },
//                  shares: { q, unit, rows: [{ pct, n, label, tone }] },     tone: "alert" | "" | "quiet"
//                  close, source, notes }
"use strict";
(() => {
  DAIR3.css(`
  .cl { display: flex; flex-direction: column; }
  .cl-q { font: 600 40px/1.15 var(--sans); letter-spacing: -0.012em; color: var(--acc); margin: 0; }
  .cl-rows { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; padding-bottom: 30px; }
  .cl-row { display: flex; align-items: center; gap: 22px; }
  .cl-w { display: flex; align-items: center; white-space: nowrap; clip-path: polygon(var(--c) 0, calc(100% - var(--c)) 0, 100% 50%, calc(100% - var(--c)) 100%, var(--c) 100%, 0 50%); }
  .cl-w.w1 { --c: 24px; height: 82px; padding: 0 48px; font: 600 36px/1 var(--sans); background: #e3e8ea; color: var(--ink); }
  .cl-w.w2 { --c: 31px; height: 108px; padding: 0 62px; font: 600 50px/1 var(--sans); letter-spacing: -0.01em; background: var(--teal); color: #fff; }
  .cl-w.w3 { --c: 46px; height: 160px; padding: 0 92px; font: 600 96px/1 var(--sans); letter-spacing: -0.022em; background: var(--navy); color: var(--maize); }

  .qs { display: flex; flex-direction: column; }
  .qs-from { font: 400 27px/1.3 var(--sans); color: var(--fg2); margin: 0 0 14px; }
  .qs-rows { flex: 1; display: grid; grid-auto-rows: 1fr; }
  .qs-row { display: grid; grid-template-columns: 84px 640px 1fr; gap: 0 40px; align-items: center; border-top: 2px solid var(--line); }
  .qs-row:first-child { border-top: 0; }
  .qs-row > i { width: 76px; height: 86px; background: var(--acc); color: #fff; display: grid; place-items: center; font: 600 36px/1 var(--sans); font-style: normal; }
  .qs-row:last-child > i { background: var(--maize); color: var(--navy); }
  .qs-row h3 { font: 600 44px/1.12 var(--sans); letter-spacing: -0.016em; margin: 0; text-wrap: balance; }
  .qs-row ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .qs-row li { position: relative; padding-left: 34px; font: 400 30px/1.26 var(--sans); color: var(--fg2); text-wrap: pretty; }
  .qs-row li::before { content: ""; position: absolute; left: 0; top: 10px; width: 16px; height: 18px; background: var(--acc); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }

  .pl { display: flex; flex-direction: column; }
  .pl-cols { flex: 1; display: grid; grid-template-columns: 920px 1fr; gap: 0 76px; align-content: center; }
  .pl-q { font: 600 37px/1.14 var(--sans); letter-spacing: -0.012em; color: var(--acc); margin: 0; text-wrap: balance; }
  .pl-sub { font: 400 19px/1.3 var(--mono); letter-spacing: 0.02em; color: var(--fg2); margin: 12px 0 0; }
  .pl-bars { margin-top: 28px; display: grid; gap: 15px; }
  .pl-bar { display: grid; grid-template-columns: 540px 1fr 92px; gap: 0 20px; align-items: center; height: 50px; }
  .pl-bar span { font: 400 27px/1.1 var(--sans); white-space: nowrap; }
  .pl-bar .tr { position: relative; height: 44px; background: #e3e8ea; }
  .pl-bar .tr i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--acc); transform: scaleX(0); transform-origin: 0 50%; transition: transform 1.1s var(--e-io) var(--d); }
  .on .pl-bar .tr i { transform: none; }
  .pl-bar b { font: 600 36px/1 var(--sans); font-stretch: 88%; font-variant-numeric: tabular-nums; }
  .pl-shares { margin-top: 24px; display: grid; gap: 18px; }
  .pl-share { display: grid; grid-template-columns: 206px 1fr; gap: 0 20px; align-items: center; }
  .pl-share b { font: 600 100px/0.9 var(--sans); font-stretch: 88%; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: var(--ink); }
  .pl-share p { font: 400 27px/1.22 var(--sans); margin: 0 0 10px; text-wrap: pretty; }
  .pl-marks { display: flex; gap: 5px; height: 22px; }
  .pl-marks i { width: 19px; height: 22px; background: var(--ink); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); transform: scale(0); transition: transform 0.4s var(--e-back) var(--d); }
  .on .pl-share .pl-marks i { transform: none; }
  .pl-share.alert b { color: var(--coral); } .pl-share.alert .pl-marks i { background: var(--coral); }
  .pl-share.quiet .pl-marks i { background: var(--slate); }
  .pl-unit { font: 400 19px/1.3 var(--mono); letter-spacing: 0.02em; color: var(--fg2); margin: 12px 0 0; }
  .pl .band { margin: 0 0 12px; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });
  const src = (o, K, d = 1) => (o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:${d}s;bottom:70px">${K.esc(o.source)}</div>` : "");

  DAIR3.module("cloud", (o, K) => {
    // entrance: weight 1 first, then weight 2, then the most frequent word, alone and last
    const order = { 1: 0, 2: 0, 3: 0 };
    const delay = (w) => (w === 1 ? 0.7 + order[1]++ * 0.09 : w === 2 ? 1.7 + order[2]++ * 0.13 : 2.9 + order[3]++ * 0.3).toFixed(2);
    const cells = o.rows.map((r) => r.map(([t, w]) => ({ t, w })));
    // delays are given in order of weight, so walk the weights from the lightest
    for (const w of [1, 2, 3]) cells.forEach((r) => r.forEach((c) => { if (c.w === w) c.d = delay(w); }));
    return {
      ...meta(o), steps: 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area cl"><p class="cl-q" data-at="0" data-fx="rise" style="--d:.3s">${K.md(o.question)}</p>
        <div class="cl-rows">${cells.map((r) => `<div class="cl-row">${r.map((c) => `<div class="cl-w w${c.w}" data-at="0" data-fx="pop" style="--d:${c.d}s">${K.esc(c.t)}</div>`).join("")}</div>`).join("")}</div></div>
        ${src(o, K, 3.2)}`,
    };
  });

  DAIR3.module("questions", (o, K) => ({
    ...meta(o), steps: o.once ? 1 : o.items.length,
    html: () => `${K.head(o, K, 1696)}
      <div class="area qs">${o.from ? `<p class="qs-from" data-at="0" data-fx="fade" style="--d:.35s">${K.md(o.from)}</p>` : ""}
      <div class="qs-rows">${o.items.map((it, i) => `<div class="qs-row" data-at="${o.once ? 0 : i}" data-fx="rise" style="--d:${o.once ? (0.45 + i * 0.12).toFixed(2) : i ? 0 : 0.45}s"><i class="hex">${i + 1}</i><h3>${K.md(it.q)}</h3>
        <ul>${it.points.map((p, j) => `<li data-at="${o.once ? 0 : i}" data-fx="left" style="--d:${(o.once ? 0.7 + i * 0.12 + j * 0.06 : (i ? 0.3 : 0.75) + j * 0.16).toFixed(2)}s">${K.md(p)}</li>`).join("")}</ul></div>`).join("")}</div></div>`,
  }));

  DAIR3.module("polls", (o, K) => ({
    ...meta(o), steps: 3,
    html: () => `${K.head(o, K, 1696)}
      <div class="area pl"><div class="pl-cols">
        <div data-at="0" data-fx="rise" style="--d:.35s"><h3 class="pl-q">${K.md(o.bars.q)}</h3>${o.bars.sub ? `<p class="pl-sub">${K.esc(o.bars.sub)}</p>` : ""}
          <div class="pl-bars">${o.bars.rows.map((r, i) => `<div class="pl-bar"><span>${K.md(r.label)}</span><div class="tr"><i style="width:${r.pct}%;--d:${(0.7 + i * 0.14).toFixed(2)}s"></i></div><b data-n="${r.pct}">${r.pct}%</b></div>`).join("")}</div></div>
        <div data-at="1" data-fx="rise"><h3 class="pl-q">${K.md(o.shares.q)}</h3>
          <div class="pl-shares">${(() => { let seen = 0; return o.shares.rows.map((r, i) => { const from = seen; seen += r.n || 0; return `<div class="pl-share ${r.tone || ""}"><b data-n="${r.pct}">${r.pct}%</b><div><p>${K.md(r.label)}</p>
            ${r.n ? `<div class="pl-marks">${Array.from({ length: r.n }, (_, j) => `<i style="--d:${(0.4 + (from + j) * 0.035).toFixed(3)}s"></i>`).join("")}</div>` : ""}</div></div>`; }).join(""); })()}</div>
          ${o.shares.unit ? `<p class="pl-unit">${K.esc(o.shares.unit)}</p>` : ""}</div>
      </div>
      ${o.close ? `<div class="band" data-at="2" data-fx="wipe"><h3>${K.md(o.close)}</h3></div>` : ""}</div>
      ${src(o, K, 1.4)}`,
    onStep(k, ctx) {
      // the numbers count up when their poll arrives, and stand still when the deck steps back
      const run = (sel, at, d0, dd) => ctx.$$(sel).forEach((e, i) => { if (k === at && ctx.prev < at) K.count(e, +e.dataset.n, { dur: 1.1, delay: d0 + i * dd, suf: "%", instant: ctx.instant }); else K.count(e, +e.dataset.n, { suf: "%", instant: true }); });
      run(".pl-bar b", 0, 0.7, 0.14);
      run(".pl-share b", 1, 0.3, 0.3);
    },
  }));
})();
