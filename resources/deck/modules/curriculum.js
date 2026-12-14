// Curriculum modules.
//
//   "stages"     stages on one track, one step each: { id, section, kicker, title, stages: [{ when, head, text }], notes }
//   "honeycomb"  units as hexagons; a second step turns every cell over to show what trainees do in it
//                { id, section, kicker, title, units: [{ name, does, isNew }], flipLabel, notes }
//   "timeline"   years down a line, one step each: { id, section, kicker, title, years: [{ year, head, text, chips: [..] }], notes }
"use strict";
(() => {
  DAIR3.css(`
  .stg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 56px; align-content: center; padding-bottom: 40px; }
  .stg-col { position: relative; padding-top: 118px; }
  .stg-col .bar { position: absolute; left: 0; right: -56px; top: 40px; height: 6px; background: var(--line); }
  .stg-col:last-child .bar { right: 0; }
  .stg-col .bar i { position: absolute; inset: 0; background: var(--acc); transform: scaleX(0); transform-origin: 0 50%; transition: transform 1s var(--e-io) 0.15s; }
  .stg-col .on > .bar i, .stg-col.on .bar i { transform: none; }
  .stg-col .hx { position: absolute; left: 0; top: 0; width: 76px; height: 86px; background: var(--acc); color: #fff; display: grid; place-items: center; font: 600 36px/1 var(--sans); }
  .stg-col:nth-child(2) .hx { background: var(--maize); color: var(--navy); }
  .stg-col:nth-child(2) .bar i { background: var(--maize); }
  .stg-col .cap { margin-bottom: 20px; }
  .stg-col h3 { font: 600 62px/1.04 var(--sans); letter-spacing: -0.022em; margin: 0 0 26px; white-space: nowrap; }
  .stg-col p { font: 400 36px/1.3 var(--sans); margin: 0; color: var(--fg); text-wrap: pretty; max-width: 500px; }
  .stg-col[data-at] { opacity: 1; transform: none; }
  .stg-col > *:not(.bar) { opacity: 0; transform: translateY(26px); transition: opacity 0.7s var(--e) 0.25s, transform 0.8s var(--e) 0.25s; }
  .stg-col.on > * { opacity: 1; transform: none; }
  .stg-col .hx { transition-timing-function: var(--e), var(--e-back) !important; }

  .hc { position: absolute; left: 106px; top: calc(var(--hy) + 50px); }
  .hc-cell { position: absolute; width: 332px; height: 383px; perspective: 1400px; opacity: 0; transform: scale(0.5) translateY(40px); transition: opacity 0.5s var(--e) var(--d), transform 0.8s var(--e-back) var(--d); }
  .hc-cell.on { opacity: 1; transform: none; }
  /* A cell turns over in two halves and never shows a face from behind (Safari does not apply backface-visibility
     to a clipped element): the front turns to its edge and is hidden, then the back, waiting on its edge, turns to face the room. */
  .hc-face { position: absolute; inset: 0; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 44px; box-sizing: border-box; --half: 0.42s; }
  .hc-front { background: var(--navy); color: var(--light); transform: rotateY(0deg); opacity: 1; transition: transform var(--half) cubic-bezier(0.2, 0.6, 0.3, 1) calc(var(--f, 0s) + var(--half)), opacity 0s linear calc(var(--f, 0s) + var(--half)); }
  .hc-cell.new .hc-front { background: var(--teal); }
  .hc-front b { font: 600 64px/1 var(--sans); font-stretch: 88%; color: var(--maize); margin-bottom: 14px; }
  .hc-front span { font: 600 29px/1.12 var(--sans); letter-spacing: -0.008em; text-wrap: balance; }
  .hc-front i { font: 500 15px/1 var(--mono); font-style: normal; letter-spacing: 0.14em; text-transform: uppercase; color: var(--maize); margin-top: 14px; }
  .hc-back { background: var(--wash); color: var(--ink); transform: rotateY(-90deg); opacity: 0; transition: transform var(--half) cubic-bezier(0.6, 0, 0.8, 0.4) var(--f, 0s), opacity 0s linear calc(var(--f, 0s) + var(--half)); }
  .hc-back b { font: 500 17px/1 var(--mono); letter-spacing: 0.12em; color: var(--teal); margin-bottom: 14px; }
  .hc-back span { font: 500 25px/1.2 var(--sans); text-wrap: balance; }
  .hc[data-s="1"] .hc-front { transform: rotateY(90deg); opacity: 0; transition: transform var(--half) cubic-bezier(0.6, 0, 0.8, 0.4) var(--f, 0s), opacity 0s linear calc(var(--f, 0s) + var(--half)); }
  .hc[data-s="1"] .hc-back { transform: rotateY(0deg); opacity: 1; transition: transform var(--half) cubic-bezier(0.2, 0.6, 0.3, 1) calc(var(--f, 0s) + var(--half)), opacity 0s linear calc(var(--f, 0s) + var(--half)); }
  .hc-note { position: absolute; right: 112px; top: 110px; text-align: right; }
  .hc-note .tag { margin-left: 10px; }

  .tl { top: calc(var(--hy) + 54px); }
  .tl-row { position: relative; display: grid; grid-template-columns: 300px 1fr; gap: 0 60px; padding: 0 0 40px 0; }
  .tl-row::before { content: ""; position: absolute; left: 318px; top: 30px; bottom: -30px; width: 4px; background: var(--line); }
  .tl-row:last-child::before { display: none; }
  .tl-year { font: 600 124px/0.9 var(--sans); font-stretch: 86%; letter-spacing: -0.03em; color: var(--acc); font-variant-numeric: tabular-nums; }
  .tl-body { position: relative; padding-left: 70px; }
  .tl-body::before { content: ""; position: absolute; left: -62px; top: 14px; width: 44px; height: 50px; background: var(--acc); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .tl-row:last-child .tl-body::before { background: var(--maize); }
  .tl-body h3 { font: 600 54px/1.08 var(--sans); letter-spacing: -0.016em; margin: 0 0 12px; }
  .tl-body p { font: 400 32px/1.3 var(--sans); color: var(--fg2); margin: 0 0 16px; max-width: 1320px; text-wrap: pretty; }
  .tl-chips { display: flex; gap: 10px; flex-wrap: wrap; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });

  DAIR3.module("stages", (o, K) => ({
    ...meta(o),
    html: () => `${K.head(o, K)}
      <div class="area stg">${o.stages.map((s, i) => `<div class="stg-col" data-at="${i}">
        <div class="bar"><i></i></div><div class="hx hex">${i + 1}</div>
        <div class="cap">${K.esc(s.when)}</div><h3>${K.md(s.head)}</h3><p>${K.md(s.text)}</p></div>`).join("")}</div>`,
  }));

  DAIR3.module("honeycomb", (o, K) => {
    const w = 332, h = 383, gx = 14, per = Math.ceil(o.units.length / 2);
    return {
      ...meta(o), steps: 2,
      html: () => `${K.head(o, K, 1200)}
        <div class="hc-note" data-at="1" data-fx="fade"><span class="cap">${K.esc(o.flipLabel || "")}</span></div>
        <div class="hc">${o.units.map((u, i) => {
          const row = Math.floor(i / per), col = i % per;
          const x = col * (w + gx) + row * (w + gx) / 2, y = row * (h * 0.75 + gx * 0.87);
          const d = (0.35 + col * 0.11 + row * 0.2).toFixed(2), f = (col * 0.09 + row * 0.14).toFixed(2);
          return `<div class="hc-cell${u.isNew ? " new" : ""}" data-at="0" style="left:${x}px;top:${y.toFixed(0)}px;--d:${d}s;--f:${f}s">
            <div class="hc-face hc-front"><b>${i + 1}</b><span>${K.md(u.name)}</span>${u.isNew ? `<i>${K.esc(u.isNew)}</i>` : ""}</div>
            <div class="hc-face hc-back"><b>UNIT ${i + 1}</b><span>${K.md(u.does)}</span></div></div>`;
        }).join("")}</div>`,
      onStep(k, ctx) { ctx.$(".hc").dataset.s = Math.max(0, k); },
    };
  });

  DAIR3.module("timeline", (o, K) => ({
    ...meta(o),
    html: () => `${K.head(o, K)}
      <div class="area tl">${o.years.map((y, i) => `<div class="tl-row" data-at="${i}" data-fx="rise" style="--d:${i ? 0 : 0.35}s">
        <div class="tl-year">${K.esc(y.year)}</div>
        <div class="tl-body"><h3>${K.md(y.head)}</h3><p>${K.md(y.text)}</p>
          <div class="tl-chips">${(y.chips || []).map((c) => `<span class="tag line">${K.esc(c)}</span>`).join("")}</div></div></div>`).join("")}</div>`,
  }));
})();
