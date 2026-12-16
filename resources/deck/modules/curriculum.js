// Curriculum modules.
//
//   "stages"     stages on one track, one step each: { id, section, kicker, title, stages: [{ when, head, text }], notes }
//   "honeycomb"  units as hexagons; a second step turns every cell over to show what trainees do in it
//                { id, section, kicker, title, units: [{ name, does, isNew }], flipLabel, backLabel, side, notes }
//                backLabel: the word before the number on the back of a cell ("UNIT" by default)
//                side: { cap, items: [..], mark: index of the item drawn in the accent, note, close }: a column on the
//                right, for six cells or fewer; close is a band shown when the cells turn over; every part is optional
//   "timeline"   years down a line, one step each: { id, section, kicker, title, years: [{ year, head, text, chips: [..] }], notes }
//   "hive"       units and years on one slide: the units as a cluster of hexagons on the right (rows of 3, 2, 3 ...),
//                the years in a column under the title. A second step turns every cell over.
//                { id, section, kicker, title, units: [{ name, does, mark }], markLabel, flipLabel,
//                  years: [{ year, head, text }], notes }
//                a unit with mark: true is drawn in the accent and carries markLabel ("Shown today")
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
  .hc-side { position: absolute; left: 1362px; right: 112px; top: calc(var(--hy) + 50px); bottom: 134px; display: flex; flex-direction: column; }
  .hc-side .cap { margin: 0 0 22px; }
  .hc-side ul { list-style: none; margin: 0; padding: 0; }
  .hc-side li { font: 600 44px/1.3 var(--sans); letter-spacing: -0.016em; color: var(--mist); }
  .hc-side li.mk { color: var(--acc); }
  .hc-side .nt { font: 400 30px/1.25 var(--sans); color: var(--fg2); margin: 30px 0 0; padding-top: 26px; border-top: 4px solid var(--acc); text-wrap: balance; }
  .hc-side .nt:first-child { margin-top: 0; }
  .hc-side .nt em { font-style: normal; font-weight: 600; color: var(--fg); }
  .hc-side .band { margin-top: auto; padding: 24px 30px 26px 40px; }
  .hc-side .band h3 { font-size: 29px; }

  /* the cluster stands in frame coordinates and rises beside the title; its cells reuse the faces of the honeycomb */
  .hc.hv { left: 0; top: 0; }
  .hv .hc-cell { width: 291px; height: 336px; }
  .hv .hc-face { padding: 0 36px; }
  .hv .hc-front b { font-size: 56px; margin-bottom: 10px; }
  .hv .hc-front span { font-size: 26px; }
  .hv .hc-front i { font-size: 16px; margin-top: 12px; }
  .hv .hc-cell.mark .hc-front { background: var(--teal); }
  .hv .hc-back b { font-size: 16px; margin-bottom: 12px; }
  .hv .hc-back span { font-size: 23px; line-height: 1.18; }
  .hv .hc-cell.mark .hc-back { box-shadow: inset 0 0 0 200px rgba(var(--teal-2-rgb), 0.2); }
  .hv-tl { right: auto; width: 740px; display: flex; flex-direction: column; }
  .hv-row { display: grid; grid-template-columns: 168px 1fr; gap: 0 26px; padding: 0 0 26px; }
  .hv-row .y { font: 600 78px/0.9 var(--sans); font-stretch: 86%; letter-spacing: -0.03em; color: var(--acc); font-variant-numeric: tabular-nums; }
  .hv-row h3 { font: 600 34px/1.1 var(--sans); letter-spacing: -0.014em; margin: 4px 0 8px; text-wrap: balance; }
  .hv-row p { font: 400 25px/1.3 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .hv-foot { margin-top: auto; display: flex; gap: 34px; align-items: center; }
  .hv-foot .k { display: flex; align-items: center; gap: 12px; }
  .hv-foot .k::before { content: ""; width: 22px; height: 25px; background: var(--teal); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }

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
      html: () => `${K.head(o, K, o.side ? 1696 : 1200)}
        ${o.side ? "" : `<div class="hc-note" data-at="1" data-fx="fade"><span class="cap">${K.esc(o.flipLabel || "")}</span></div>`}
        ${o.side ? `<div class="hc-side">
          ${o.side.cap ? `<div class="cap" data-at="0" data-fx="fade" style="--d:.5s">${K.esc(o.side.cap)}</div>` : ""}
          ${(o.side.items || []).length ? `<ul>${o.side.items.map((t, i) => `<li class="${i === o.side.mark ? "mk" : ""}" data-at="0" data-fx="left" style="--d:${(0.6 + i * 0.09).toFixed(2)}s">${K.md(t)}</li>`).join("")}</ul>` : ""}
          ${o.side.note ? `<p class="nt" data-at="0" data-fx="fade" style="--d:1.2s">${K.md(o.side.note)}</p>` : ""}
          ${o.side.close ? `<div class="band" data-at="1" data-fx="wipe" style="--d:.7s"><h3>${K.md(o.side.close)}</h3></div>` : ""}
        </div>` : ""}
        <div class="hc">${o.units.map((u, i) => {
          const row = Math.floor(i / per), col = i % per;
          const x = col * (w + gx) + row * (w + gx) / 2, y = row * (h * 0.75 + gx * 0.87);
          const d = (0.35 + col * 0.11 + row * 0.2).toFixed(2), f = (col * 0.09 + row * 0.14).toFixed(2);
          return `<div class="hc-cell${u.isNew ? " new" : ""}" data-at="0" style="left:${x}px;top:${y.toFixed(0)}px;--d:${d}s;--f:${f}s">
            <div class="hc-face hc-front"><b>${i + 1}</b><span>${K.md(u.name)}</span>${u.isNew ? `<i>${K.esc(u.isNew)}</i>` : ""}</div>
            <div class="hc-face hc-back"><b>${K.esc(o.backLabel || "UNIT")} ${i + 1}</b><span>${K.md(u.does)}</span></div></div>`;
        }).join("")}</div>`,
      onStep(k, ctx) { ctx.$(".hc").dataset.s = Math.max(0, k); },
    };
  });

  DAIR3.module("hive", (o, K) => {
    const w = 291, h = 336, g = 12, RIGHT = 1808, TOP = 112, dy = h * 0.75 + g * 0.87;
    // rows of 3, 2, 3, 2 ...: a row of two sits half a cell to the right, as cells of a honeycomb do
    const at = [];
    for (let i = 0, r = 0; i < o.units.length; r++) for (let c = 0, n = r % 2 ? 2 : 3; c < n && i < o.units.length; c++, i++) at.push({ r, c, x: RIGHT - (3 * w + 2 * g) + c * (w + g) + (r % 2 ? (w + g) / 2 : 0), y: TOP + r * dy });
    return {
      ...meta(o), steps: 2,
      html: () => `${K.head(o, K, 740)}
        <div class="area hv-tl">
          ${(o.years || []).map((y, i) => `<div class="hv-row" data-at="0" data-fx="rise" style="--d:${(0.3 + i * 0.12).toFixed(2)}s"><div class="y">${K.esc(y.year)}</div><div><h3>${K.md(y.head)}</h3><p>${K.md(y.text)}</p></div></div>`).join("")}
          <div class="hv-foot">${o.markLabel ? `<span class="cap k" data-at="0" data-fx="fade" style="--d:1.1s">${K.esc(o.markLabel)}</span>` : ""}${o.flipLabel ? `<span class="cap" data-at="1" data-fx="fade">${K.esc(o.flipLabel)}</span>` : ""}</div>
        </div>
        <div class="hc hv">${o.units.map((u, i) => {
          const p = at[i], d = (0.3 + p.c * 0.1 + p.r * 0.14).toFixed(2), f = (p.c * 0.08 + p.r * 0.1).toFixed(2);
          return `<div class="hc-cell${u.mark ? " mark" : ""}" data-at="0" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;--d:${d}s;--f:${f}s">
            <div class="hc-face hc-front"><b>${i + 1}</b><span>${K.md(u.name)}</span>${u.mark && o.markLabel ? `<i>${K.esc(o.markLabel)}</i>` : ""}</div>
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
