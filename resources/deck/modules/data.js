// Data modules. In all of them one mark is one person or one project, so a count can be seen as well as read.
//
//   "towers"    one tower of dots for each group, counted up; then a callout
//               { id, section, kicker, title, groups: [{ label, n }], callout: { num, text, sub }, notes }
//   "regroup"   the same dots sorted into groups; each step is another way of sorting them
//               { id, section, kicker, title, n, views: [{ name, groups: [{ label, pct, n }] }], foot, source, notes }
//   "tally"     a total in a box and its parts as rows of squares
//               { id, section, kicker, title, total: { n, text }, parts: [{ n, label }], notes }
//   "followup"  response dots, ring gauges and a callout
//               { id, section, kicker, title, asked, answered, lead, rings: [{ pct, label }], callout: { num, text, sub }, notes }
//               callout.num is [a, b] for "a of b", or a string such as "87.5%" 
//   "case"      one person, one measure before and after
//               { id, section, kicker, title, img, name, org, measure, before: { v, label }, after: { v, label }, unit, also, notes }
//   "mosaic"    numbers in hexagons, counted up: { id, section, kicker, title, cells: [{ n, label }], notes }
//   "snapshot"  a program on one slide: towers of dots by year, bars of shares, one share as the main number, projects
//               by kind. One step; every mark starts at the same moment, so the slide is complete in about a second.
//               { id, section, kicker, title, notes,
//                 cohorts: { cap, unit, groups: [{ label, n }] }, stat: { num, text },
//                 roles: { cap, rows: [{ label, pct }] }, areas: { cap, rows: [{ label, pct, quiet }] },
//                 hero: { num, suf, text, parts: [{ pct, label }] },      parts[0] is the share of the main number
//                 projects: { cap, total, parts: [{ n, label }] },        every block is optional
//                 note: "a sentence under the bars of areas" }           in place of the projects
//   "outcomes"  what came after, on one slide and in one step: a total with its parts as rows of squares on the left;
//               on the right a survey: who answered, ring gauges and one share as the main number
//               { id, section, kicker, title, notes,
//                 projects: { cap, total: { n, text }, parts: [{ n, label }] },
//                 survey: { cap, asked, answered, lead, rings: [{ pct, label }], callout: { n, dec, suf, text, sub } } }
//   "change"    what was reported and what is still open, in one step: one share as the main number and ring gauges on
//               the left; on the right what is documented, and what data are still needed
//               { id, section, kicker, title, source, notes,
//                 left: { cap, hero: { n, dec, suf, text }, rings: [{ pct, label }] },
//                 right: { cap, done, needHead, needs: [..] } }
"use strict";
(() => {
  DAIR3.css(`
  .dot { position: absolute; left: 0; top: 0; width: var(--z, 22px); height: var(--z, 22px); border-radius: 50%; background: var(--teal); opacity: 0; transition: transform 1.1s var(--e) var(--d, 0s), opacity 0.5s ease var(--d, 0s), background 0.6s ease var(--d, 0s); will-change: transform; }
  .tw-lab { position: absolute; top: 926px; width: 264px; text-align: center; font: 500 30px/1 var(--mono); letter-spacing: 0.08em; color: var(--fg2); }
  .tw-num { position: absolute; width: 264px; text-align: center; font: 600 104px/1 var(--sans); font-stretch: 88%; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .tw-base { position: absolute; left: 112px; top: 904px; width: 1040px; height: 4px; background: var(--ink); opacity: 1; }
  .tw-box { left: 1240px; bottom: 124px; box-sizing: border-box; padding: 50px 54px 46px; background: var(--navy); color: var(--light); display: flex; flex-direction: column; }
  .tw-box .num { color: var(--maize); font-size: 220px; margin-left: -8px; }
  .tw-box h3 { font: 600 46px/1.12 var(--sans); letter-spacing: -0.014em; margin: 24px 0 0; text-wrap: balance; }
  .tw-box p { font: 400 27px/1.3 var(--sans); color: var(--mist); margin: auto 0 0; padding-top: 20px; text-wrap: pretty; }
  .tw-sum { position: absolute; left: 112px; top: calc(var(--hy) + 50px); font: 500 20px/1.2 var(--mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--fg2); }

  .rg-view { position: absolute; left: 112px; top: calc(var(--hy) + 50px); font: 500 22px/1 var(--mono); letter-spacing: 0.14em; text-transform: uppercase; color: var(--acc); }
  .rg-row { position: absolute; left: 112px; height: 60px; display: flex; align-items: center; }
  .rg-row .l { width: 500px; font: 500 32px/1.1 var(--sans); letter-spacing: -0.008em; text-wrap: balance; }
  .rg-row .p { position: absolute; font: 600 46px/1 var(--sans); font-stretch: 88%; font-variant-numeric: tabular-nums; color: var(--fg); }
  .rg-foot { position: absolute; left: 112px; right: 112px; top: 884px; font: 400 29px/1.3 var(--sans); color: var(--fg2); }

  .ty { display: grid; grid-template-columns: 640px 1fr; gap: 98px; bottom: 130px; }
  .ty-box { box-sizing: border-box; padding: 56px; background: var(--navy); color: var(--light); }
  .ty-box .num { font-size: 270px; color: var(--maize); margin-left: -10px; }
  .ty-box p { font: 600 44px/1.16 var(--sans); letter-spacing: -0.012em; margin: 34px 0 0; text-wrap: balance; }
  .ty-rows { display: grid; align-content: space-between; }
  .ty-row { display: grid; grid-template-columns: 190px 1fr; gap: 0 30px; align-items: center; padding: 30px 0 0; border-top: 2px solid var(--line); }
  .ty-row:first-child { border-top: 0; padding-top: 0; }
  .ty-row .num { font-size: 128px; color: var(--acc); }
  .ty-row h3 { font: 600 46px/1.1 var(--sans); letter-spacing: -0.012em; margin: 0 0 18px; }
  .ty-sq { display: flex; flex-wrap: wrap; gap: 6px; }
  .ty-sq i { width: 20px; height: 20px; background: var(--acc); transform: scale(0); transition: transform 0.4s var(--e-back) var(--d); }
  .on .ty-sq i { transform: none; }

  .fu-dots { position: absolute; left: 112px; top: calc(var(--hy) + 30px); width: 1100px; display: flex; flex-wrap: wrap; gap: 7px; }
  .fu-dots i { width: 18px; height: 18px; border-radius: 50%; background: var(--rule); transition: background 0.5s ease var(--d); }
  .on.fu-dots i.y { background: var(--teal); }
  .fu-rings { position: absolute; left: 112px; top: calc(var(--hy) + 150px); width: 1060px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
  .fu-ring { position: relative; }
  .fu-ring svg { width: 250px; height: 250px; transform: rotate(-90deg); display: block; }
  .fu-ring circle { fill: none; stroke-width: 22; }
  .fu-ring .bgc { stroke: var(--rule); }
  .fu-ring .fgc { stroke: var(--teal); stroke-linecap: butt; stroke-dasharray: 628.3; stroke-dashoffset: 628.3; transition: stroke-dashoffset 1.6s var(--e-io) var(--d); }
  .fu-ring.on .fgc { stroke-dashoffset: var(--off); }
  .fu-ring .num { position: absolute; left: 0; top: 78px; width: 250px; text-align: center; font-size: 86px; }
  .fu-ring p { font: 500 30px/1.22 var(--sans); margin: 24px 0 0; max-width: 310px; text-wrap: balance; }
  .fu-box { position: absolute; left: 1270px; top: calc(var(--hy) + 30px); width: 538px; bottom: 130px; box-sizing: border-box; padding: 50px 52px; background: var(--navy); color: var(--light); display: flex; flex-direction: column; justify-content: center; }
  .fu-box .num { font-size: 136px; color: var(--maize); white-space: nowrap; margin-left: -6px; }
  .fu-box .num small { font: 500 50px/1 var(--sans); margin: 0 10px; color: var(--light); }
  .fu-box p { font: 600 44px/1.16 var(--sans); letter-spacing: -0.012em; margin: 30px 0 0; text-wrap: balance; }
  .fu-box .sub { font: 400 21px/1.35 var(--mono); letter-spacing: 0.02em; color: var(--mist); margin: 26px 0 0; }

  .cs-pic { position: absolute; left: 112px; top: calc(var(--hy) + 52px); width: 430px; height: 560px; }
  .cs-pic img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; display: block; }
  .cs-who { position: absolute; left: 112px; top: calc(var(--hy) + 632px); }
  .cs-who b { display: block; font: 600 36px/1.1 var(--sans); } .cs-who span { font: 400 26px/1.3 var(--sans); color: var(--fg2); }
  .cs-m { position: absolute; left: 640px; top: calc(var(--hy) + 58px); font: 600 40px/1.15 var(--sans); letter-spacing: -0.012em; }
  .cs-bars { position: absolute; left: 640px; top: calc(var(--hy) + 154px); width: 1168px; height: 360px; }
  .cs-bar { position: absolute; bottom: 0; width: 200px; }
  .cs-bar i { display: block; width: 100%; background: var(--slate); transform-origin: 50% 100%; }
  .cs-bar.b i { background: var(--teal); }
  .cs-val { position: absolute; bottom: 12px; font: 600 172px/0.8 var(--sans); font-stretch: 86%; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; color: var(--slate); }
  .cs-val.b { color: var(--teal); }
  .cs-cap { position: absolute; top: 0; font: 500 28px/1.2 var(--sans); color: var(--fg2); }
  .cs-also { position: absolute; left: 640px; right: 112px; top: calc(var(--hy) + 572px); padding: 30px 38px; background: var(--wash); font: 600 36px/1.2 var(--sans); letter-spacing: -0.01em; }

  .sn { display: grid; grid-template-columns: 500px 540px 536px; gap: 0 60px; }
  .sn-col { display: flex; flex-direction: column; min-width: 0; }
  .sn .cap { margin: 0 0 20px; white-space: nowrap; }
  .sn .cap small { float: right; font: 400 21px/1.15 var(--sans); letter-spacing: 0; text-transform: none; }
  .sn-tw { display: flex; justify-content: space-between; align-items: flex-end; }
  .sn-t { width: 138px; }
  .sn-t b { display: block; font: 600 62px/1 var(--sans); font-stretch: 88%; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; margin: 0 0 12px -2px; }
  .sn-t .dd { display: flex; flex-wrap: wrap-reverse; gap: 6px; clip-path: inset(100% 0 0 0); transition: clip-path 0.3s ease; }
  .sn-t.on .dd { clip-path: inset(0 0 0 0); transition: clip-path 1s var(--e-io); }
  .sn-t .dd i { width: 18px; height: 18px; border-radius: 50%; background: var(--slate); }
  .sn-t.hot .dd i { background: var(--teal); }
  .sn-t span { display: block; border-top: 3px solid var(--ink); margin-top: 9px; padding-top: 12px; font: 500 24px/1 var(--mono); letter-spacing: 0.08em; color: var(--fg2); }
  .sn-stat { margin-top: auto; display: flex; align-items: center; gap: 28px; border-top: 4px solid var(--acc); padding-top: 24px; }
  .sn-stat .num { font-size: 136px; color: var(--acc); margin-left: -4px; }
  .sn-stat p { font: 600 38px/1.1 var(--sans); letter-spacing: -0.014em; margin: 0; max-width: 260px; }
  .sn-bars { display: grid; gap: 6px; }
  .sn-bar .l { font: 500 25px/1.15 var(--sans); letter-spacing: -0.006em; margin: 0 0 6px; white-space: nowrap; }
  .sn-bar .r { display: flex; align-items: center; gap: 14px; height: 30px; }
  .sn-bar .r i { display: block; height: 22px; background: var(--teal); }
  .sn-bar.quiet .r i { background: var(--slate); }
  .sn-bar .r b { font: 600 30px/1 var(--sans); font-stretch: 88%; font-variant-numeric: tabular-nums; }
  .sn-hero { margin-top: auto; box-sizing: border-box; padding: 30px 40px 32px; background: var(--navy); color: var(--light); }
  .sn-hero .num { font-size: 168px; color: var(--maize); margin-left: -8px; }
  .sn-hero h3 { font: 600 36px/1.12 var(--sans); letter-spacing: -0.014em; margin: 12px 0 24px; text-wrap: balance; }
  .sn-hero h3 em { font-style: normal; color: var(--maize); }
  .sn-split { display: flex; gap: 4px; height: 22px; }
  .sn-split i { display: block; background: var(--maize); }
  .sn-split i:nth-child(2) { background: var(--teal-2); } .sn-split i:nth-child(3) { background: var(--sky); }
  .sn-leg { display: grid; gap: 4px; margin-top: 16px; font: 400 23px/1.3 var(--sans); color: var(--mist); }
  .sn-leg span::before { content: ""; display: inline-block; width: 14px; height: 14px; margin-right: 12px; background: var(--teal-2); }
  .sn-leg span:nth-child(2)::before { background: var(--sky); }
  .sn-leg b { font-weight: 600; color: var(--light); }
  .sn-pj { margin-top: auto; }
  .sn-note { margin: auto 0 0; padding-top: 24px; border-top: 4px solid var(--acc); font: 600 34px/1.16 var(--sans); letter-spacing: -0.014em; }
  .sn-note em { font-style: normal; color: var(--acc); }
  .sn-pjg { display: grid; grid-template-columns: auto 1fr; gap: 0 28px; align-items: center; }
  .sn-pjg > .num { font-size: 128px; color: var(--acc); margin-left: -4px; }
  .sn-pjr { display: grid; gap: 8px; }
  .sn-pjr .l { font: 500 25px/1.15 var(--sans); margin: 0 0 6px; white-space: nowrap; }
  .sn-pjr .l b { font: 600 27px/1 var(--sans); font-stretch: 88%; font-variant-numeric: tabular-nums; margin-right: 10px; }
  .sn-pjr i { display: block; height: 12px; background: repeating-linear-gradient(90deg, var(--teal) 0 5px, transparent 5px 7px); }

  .oc { display: grid; grid-template-columns: 610px 1fr; gap: 0 80px; }
  .oc-col { display: flex; flex-direction: column; min-width: 0; }
  .oc .cap { margin: 0 0 18px; }
  .oc-box { box-sizing: border-box; padding: 30px 40px 32px; background: var(--navy); color: var(--light); display: grid; grid-template-columns: auto 1fr; gap: 0 30px; align-items: center; }
  .oc-box .num { font-size: 176px; color: var(--maize); margin-left: -6px; }
  .oc-box p { font: 600 34px/1.14 var(--sans); letter-spacing: -0.012em; margin: 0; }
  .oc-parts { flex: 1; display: grid; grid-auto-rows: 1fr; margin-top: 8px; }
  .oc-part { display: grid; grid-template-columns: 124px 1fr; gap: 0 24px; align-items: center; border-top: 2px solid var(--line); }
  .oc-part:first-child { border-top: 0; }
  .oc-part .num { font-size: 92px; color: var(--acc); }
  .oc-part h3 { font: 600 33px/1.1 var(--sans); letter-spacing: -0.012em; margin: 0 0 12px; }
  .oc-sq { display: flex; flex-wrap: wrap; gap: 4px; }
  .oc-sq i { width: 13px; height: 13px; background: var(--acc); }
  .oc-lead { font: 400 31px/1.25 var(--sans); color: var(--fg2); margin: 0 0 16px; }
  .oc-lead em { font-style: normal; font-weight: 600; color: var(--fg); }
  .oc-dots { display: flex; justify-content: space-between; }
  .oc-dots i { width: 11px; height: 11px; border-radius: 50%; background: var(--rule); }
  .oc-dots i.y { background: var(--teal); }
  .oc-rings { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 36px; align-content: center; padding: 16px 0; }
  .oc-ring { position: relative; }
  .oc-ring svg { display: block; width: 196px; height: 196px; transform: rotate(-90deg); }
  .oc-ring circle { fill: none; stroke-width: 19; }
  .oc-ring .bgc { stroke: var(--rule); }
  .oc-ring .fgc { stroke: var(--teal); stroke-dasharray: 527.8; stroke-dashoffset: 527.8; transition: stroke-dashoffset 0.3s ease; }
  .oc-ring.on .fgc { stroke-dashoffset: var(--off); transition: stroke-dashoffset 1s var(--e-io); }
  .oc-ring .num { position: absolute; left: 0; top: 0; width: 196px; height: 196px; display: grid; place-items: center; font-size: 66px; }
  .oc-ring p { font: 500 26px/1.2 var(--sans); margin: 16px 0 0; text-wrap: balance; }
  .oc-call { box-sizing: border-box; padding: 24px 40px 26px; background: var(--navy); color: var(--light); display: grid; grid-template-columns: auto 1fr; gap: 0 34px; align-items: center; }
  .oc-call .num { font-size: 124px; color: var(--maize); white-space: nowrap; margin-left: -4px; }
  .oc-call h3 { font: 600 40px/1.12 var(--sans); letter-spacing: -0.014em; margin: 0; }
  .oc-call p { font: 400 20px/1.3 var(--mono); letter-spacing: 0.02em; color: var(--mist); margin: 10px 0 0; }
  .cg { display: grid; grid-template-columns: 1fr 640px; gap: 0 76px; bottom: 132px; }
  .cg-col { display: flex; flex-direction: column; min-width: 0; }
  .cg .cap { margin: 0 0 20px; }
  .cg-box { box-sizing: border-box; padding: 34px 48px 40px; background: var(--navy); color: var(--light); display: grid; grid-template-columns: auto 1fr; gap: 0 44px; align-items: center; }
  .cg-box .num { font-size: 196px; color: var(--maize); white-space: nowrap; margin-left: -8px; }
  .cg-box h3 { font: 600 46px/1.1 var(--sans); letter-spacing: -0.018em; margin: 0; }
  .cg-rings { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 0 44px; align-items: center; }
  .cg-ring { display: grid; grid-template-columns: 196px 1fr; gap: 0 28px; align-items: center; }
  .cg-ring p { font: 500 32px/1.16 var(--sans); letter-spacing: -0.01em; margin: 0; }
  .cg-done { box-sizing: border-box; padding: 26px 34px 28px 30px; background: var(--card); box-shadow: inset 6px 0 0 var(--teal), 0 16px 34px -30px rgba(10, 37, 64, 0.5); display: grid; grid-template-columns: 40px 1fr; gap: 0 20px; }
  .cg-done svg { width: 40px; height: 40px; color: var(--teal); margin-top: 2px; }
  .cg-done p { font: 400 29px/1.3 var(--sans); margin: 0; }
  .cg-need { flex: 1; margin-top: 18px; box-sizing: border-box; padding: 28px 34px 30px 40px; background: var(--navy); color: var(--light); box-shadow: inset 10px 0 0 var(--maize); display: flex; flex-direction: column; justify-content: center; }
  .cg-need h3 { font: 600 38px/1.1 var(--sans); letter-spacing: -0.014em; margin: 0 0 18px; color: var(--maize); }
  .cg-need ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
  .cg-need li { position: relative; padding-left: 40px; font: 500 31px/1.22 var(--sans); letter-spacing: -0.008em; }
  .cg-need li::before { content: ""; position: absolute; left: 0; top: 7px; width: 22px; height: 26px; background: var(--maize); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }

  .mz { position: absolute; left: 0; top: calc(var(--hy) + 30px); }
  .mz-cell { position: absolute; width: 340px; height: 392px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 54px; box-sizing: border-box; background: var(--navy-2); }
  .mz-cell:nth-child(3n + 1) { background: var(--teal); } .mz-cell:nth-child(4n + 3) { background: var(--navy-3); }
  .mz-cell b { font: 600 116px/0.9 var(--sans); font-stretch: 86%; letter-spacing: -0.03em; color: var(--maize); font-variant-numeric: tabular-nums; }
  .mz-cell span { font: 500 26px/1.18 var(--sans); margin-top: 16px; text-wrap: balance; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });
  const mkDots = (host, n, z) => Array.from({ length: n }, () => { const d = document.createElement("i"); d.className = "dot"; if (z) d.style.setProperty("--z", z + "px"); host.appendChild(d); return d; });
  const put = (d, x, y, { delay = 0, color, show = true } = {}) => { d.style.setProperty("--d", delay + "s"); d.style.transform = `translate(${x}px,${y}px)`; d.style.opacity = show ? 1 : 0; if (color) d.style.background = color; };

  DAIR3.module("towers", (o, K) => {
    const PER = 8, Z = 26, P = 33, X0 = 136, GAP = 370, BASE = 898;
    const total = o.groups.reduce((a, g) => a + g.n, 0);
    return {
      ...meta(o), steps: 2,
      html: () => `${K.head(o, K)}
        <div class="tw-sum" data-at="0" data-fx="fade" style="--d:2.2s">${K.esc(o.unit || "")}</div>
        <div class="tw-base" data-at="0" data-fx="grow-x" style="--d:.3s"></div>
        ${o.groups.map((g, i) => `<div class="tw-lab" data-at="0" data-fx="fade" style="left:${X0 + i * GAP}px;--d:${0.5 + i * 0.2}s">${K.esc(g.label)}</div>
          <div class="tw-num" data-at="0" data-fx="rise" data-n="${g.n}" style="left:${X0 + i * GAP}px;top:${BASE - Math.ceil(g.n / PER) * P - 124}px;--d:${1.1 + i * 0.35}s">${g.n}</div>`).join("")}
        <div class="tw-dots"></div>
        <div class="area tw-box" data-at="1" data-fx="wipe"><div class="num" data-n="${o.callout.num}">${o.callout.num}</div><h3>${K.md(o.callout.text)}</h3>${o.callout.sub ? `<p>${K.md(o.callout.sub)}</p>` : ""}</div>`,
      setup(ctx) { this.dots = mkDots(ctx.$(".tw-dots"), total, Z); },
      onStep(k, ctx) {
        const rnd = K.rng(19);
        let idx = 0;
        o.groups.forEach((g, gi) => {
          for (let j = 0; j < g.n; j++, idx++) {
            const d = this.dots[idx];
            const x = X0 + gi * GAP + (j % PER) * P, y = BASE - (Math.floor(j / PER) + 1) * P;
            const sx = 200 + rnd() * 1500, sy = -80 - rnd() * 300;
            if (k < 0) put(d, sx, sy, { show: false }); else put(d, x, y, { delay: ctx.prev < 0 ? 0.5 + gi * 0.35 + j * 0.012 : 0, color: gi === o.groups.length - 1 ? "var(--teal)" : "var(--slate)" });
          }
        });
        if (k >= 0 && ctx.prev < 0) ctx.$$(".tw-num").forEach((e, i) => K.count(e, +e.dataset.n, { dur: 1.2, delay: 1.1 + i * 0.35, instant: ctx.instant }));
        if (k === 1) K.count(ctx.$(".tw-box .num"), o.callout.num, { dur: 1.2, delay: 0.4, instant: ctx.instant });
      },
    };
  });

  DAIR3.module("regroup", (o, K) => {
    const PAL = ["var(--teal)", "var(--navy)", "var(--maize)", "var(--sky)", "var(--coral)", "var(--slate)"];
    // the pitch of the dots: 28 px, or less when the longest row would not leave room for its percentage
    const most = Math.max(...o.views.flatMap((v) => v.groups.map((g) => g.n)));
    const P = Math.min(28, Math.floor(1040 / most)), Z = P - 6, X = 650, TOP = 326, H = 540;
    return {
      ...meta(o), steps: o.views.length,
      html: () => `${K.head(o, K)}
        ${o.views.map((v, vi) => `<div class="rg-view" data-at="${vi}" ${vi < o.views.length - 1 ? `data-until="${vi + 1}"` : ""} data-fx="fade">${K.esc(v.name)}</div>
          ${v.groups.map((g, gi) => { const rh = H / v.groups.length; return `<div class="rg-row" data-at="${vi}" ${vi < o.views.length - 1 ? `data-until="${vi + 1}"` : ""} data-fx="fade" style="top:${TOP + gi * rh + (rh - 60) / 2}px;--d:${0.2 + gi * 0.08}s"><span class="l">${K.esc(g.label)}</span><span class="p" style="left:${X - 112 + g.n * P + 24}px">${g.pct}%</span></div>`; }).join("")}`).join("")}
        <div class="rg-dots"></div>
        ${o.foot ? `<div class="rg-foot" data-at="0" data-fx="fade" style="--d:1.2s">${K.md(o.foot)}</div>` : ""}
        ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:1.4s;bottom:74px">${K.esc(o.source)}</div>` : ""}`,
      setup(ctx) { this.dots = mkDots(ctx.$(".rg-dots"), o.n, Z); },
      onStep(k, ctx) {
        const v = o.views[Math.max(0, k)], rh = H / v.groups.length, rnd = K.rng(5);
        let idx = 0;
        v.groups.forEach((g, gi) => {
          for (let j = 0; j < g.n; j++, idx++) {
            const d = this.dots[idx];
            if (!d) continue;
            const x = X + j * P, y = TOP + gi * rh + (rh - Z) / 2;
            if (k < 0) put(d, 900 + (rnd() - 0.5) * 900, 1150, { show: false });
            else put(d, x, y, { delay: ctx.instant ? 0 : 0.25 + rnd() * 0.5, color: PAL[gi % PAL.length] });
          }
        });
        // a view may account for fewer marks than there are: the rest stay out of sight
        for (; idx < this.dots.length; idx++) this.dots[idx].style.opacity = 0;
      },
    };
  });

  DAIR3.module("tally", (o, K) => ({
    ...meta(o),
    html: () => `${K.head(o, K)}
      <div class="area ty"><div class="ty-box" data-at="0" data-fx="wipe" style="--d:.3s"><div class="num" data-n="${o.total.n}">${o.total.n}</div><p>${K.md(o.total.text)}</p></div>
      <div class="ty-rows">${o.parts.map((p, i) => `<div class="ty-row" data-at="${i + 1}" data-fx="right"><div class="num" data-n="${p.n}">${p.n}</div><div><h3>${K.md(p.label)}</h3><div class="ty-sq">${Array.from({ length: p.n }, (_, j) => `<i style="--d:${(0.25 + j * 0.018).toFixed(3)}s"></i>`).join("")}</div></div></div>`).join("")}</div></div>`,
    onStep(k, ctx) {
      if (k === 0 && ctx.prev < 0) K.count(ctx.$(".ty-box .num"), o.total.n, { dur: 1.4, delay: 0.5, instant: ctx.instant });
      ctx.$$(".ty-row .num").forEach((e, i) => { if (k === i + 1 && ctx.dir > 0) K.count(e, +e.dataset.n, { dur: 0.9, delay: 0.15, instant: ctx.instant }); else e.textContent = e.dataset.n; });
    },
  }));

  DAIR3.module("followup", (o, K) => ({
    ...meta(o),
    html: () => `${K.head(o, K)}
      <div class="fu-dots" data-at="0" data-fx="fade" style="--d:.4s">${Array.from({ length: o.asked }, (_, j) => `<i class="${j < o.answered ? "y" : ""}" style="--d:${(0.8 + j * 0.02).toFixed(2)}s"></i>`).join("")}</div>
      <div class="fu-rings">${o.rings.map((r, i) => `<div class="fu-ring" data-at="1" data-fx="rise" style="--d:${i * 0.2}s;--off:${(628.3 * (1 - r.pct / 100)).toFixed(1)}">
        <svg viewBox="0 0 250 250"><circle class="bgc" cx="125" cy="125" r="100"/><circle class="fgc" cx="125" cy="125" r="100" style="--d:${0.2 + i * 0.2}s"/></svg>
        <div class="num" data-n="${r.pct}">${r.pct}%</div><p>${K.md(r.label)}</p></div>`).join("")}</div>
      <div class="fu-box" data-at="2" data-fx="wipe"><div class="num">${Array.isArray(o.callout.num) ? `${o.callout.num[0]}<small>of</small>${o.callout.num[1]}` : K.esc(o.callout.num)}</div><p>${K.md(o.callout.text)}</p>${o.callout.sub ? `<div class="sub">${K.md(o.callout.sub)}</div>` : ""}</div>`,
    onStep(k, ctx) { ctx.$$(".fu-ring .num").forEach((e, i) => { if (k === 1 && ctx.dir > 0) K.count(e, +e.dataset.n, { dur: 1.5, delay: 0.2 + i * 0.2, suf: "%", instant: ctx.instant }); else e.textContent = e.dataset.n + "%"; }); },
  }));

  DAIR3.module("case", (o, K) => {
    const hi = 330, hB = hi, hA = (hi * o.after.v) / o.before.v;
    return {
      ...meta(o),
      html: () => `${K.head(o, K)}
        <div class="cs-pic" data-at="0" data-fx="wipe" style="--d:.3s"><img alt="" src="${K.asset(o.img)}"></div>
        <div class="cs-who" data-at="0" data-fx="fade" style="--d:.9s"><b>${K.esc(o.name)}</b><span>${K.esc(o.org)}</span></div>
        <div class="cs-m" data-at="0" data-fx="rise" style="--d:.5s">${K.md(o.measure)}</div>
        <div class="cs-bars">
          <div class="cs-bar a" style="left:0"><i data-at="0" data-fx="grow-y" style="height:${hB}px;--d:.8s"></i></div>
          <div class="cs-val a" data-at="0" data-fx="fade" style="left:226px;--d:1s">${o.before.v}${o.unit}</div>
          <div class="cs-bar b" style="left:620px"><i data-at="1" data-fx="grow-y" style="height:${hA.toFixed(0)}px"></i></div>
          <div class="cs-val b" data-at="1" data-fx="fade" style="left:846px;--d:.3s">${o.after.v}${o.unit}</div>
          <div class="cs-cap" data-at="0" data-fx="fade" style="left:232px;--d:1s">${K.esc(o.before.label)}</div>
          <div class="cs-cap" data-at="1" data-fx="fade" style="left:852px;--d:.3s;color:var(--teal)">${K.esc(o.after.label)}</div>
        </div>
        <div class="cs-also" data-at="2" data-fx="wipe">${K.md(o.also)}</div>`,
    };
  });

  // Everything on this slide belongs to step 0 and has no delay: the towers, the bars and the numbers start together.
  DAIR3.module("snapshot", (o, K) => {
    const PX = 10.5; // the width of one percent, the same in every block of bars, so that bars compare across blocks
    const bars = (b) => !b ? "" : `<div class="cap" data-at="0" data-fx="fade">${K.esc(b.cap || "")}</div>
      <div class="sn-bars">${b.rows.map((r) => `<div class="sn-bar${r.quiet ? " quiet" : ""}"><p class="l" data-at="0" data-fx="fade">${K.md(r.label)}</p><div class="r"><i data-at="0" data-fx="grow-x" style="width:${(r.pct * PX).toFixed(0)}px"></i><b data-at="0" data-fx="fade" data-n="${r.pct}" data-suf="%">${r.pct}%</b></div></div>`).join("")}</div>`;
    const c = o.cohorts, h = o.hero, pj = o.projects;
    return {
      ...meta(o), steps: 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area sn">
          <div class="sn-col">
            ${c ? `<div class="cap" data-at="0" data-fx="fade">${K.esc(c.cap || "")}${c.unit ? `<small>${K.esc(c.unit)}</small>` : ""}</div>
            <div class="sn-tw">${c.groups.map((g, i) => `<div class="sn-t${i === c.groups.length - 1 ? " hot" : ""}" data-at="0"><b data-n="${g.n}">${g.n}</b><div class="dd">${"<i></i>".repeat(g.n)}</div><span>${K.esc(g.label)}</span></div>`).join("")}</div>` : ""}
            ${o.stat ? `<div class="sn-stat" data-at="0" data-fx="fade"><div class="num" data-n="${o.stat.num}">${o.stat.num}</div><p>${K.md(o.stat.text)}</p></div>` : ""}
          </div>
          <div class="sn-col">
            ${bars(o.roles)}
            ${h ? `<div class="sn-hero" data-at="0" data-fx="wipe"><div class="num" data-n="${h.num}" data-suf="${K.esc(h.suf || "")}">${h.num}${K.esc(h.suf || "")}</div><h3>${K.md(h.text)}</h3>
              <div class="sn-split">${h.parts.map((p) => `<i style="flex:${p.pct} 0 0"></i>`).join("")}</div>
              <div class="sn-leg">${h.parts.slice(1).map((p) => `<span><b>${p.pct}%</b> ${K.md(p.label)}</span>`).join("")}</div></div>` : ""}
          </div>
          <div class="sn-col">
            ${bars(o.areas)}
            ${pj ? `<div class="sn-pj"><div class="cap" data-at="0" data-fx="fade">${K.md(pj.cap || "")}</div>
              <div class="sn-pjg"><div class="num" data-at="0" data-fx="fade" data-n="${pj.total}">${pj.total}</div>
              <div class="sn-pjr">${pj.parts.map((p) => `<div><p class="l" data-at="0" data-fx="fade"><b>${p.n}</b>${K.md(p.label)}</p><i data-at="0" data-fx="grow-x" style="width:${p.n * 7 - 2}px"></i></div>`).join("")}</div></div></div>` : ""}
            ${o.note ? `<p class="sn-note" data-at="0" data-fx="fade">${K.md(o.note)}</p>` : ""}
          </div>
        </div>`,
      onStep(k, ctx) {
        ctx.$$(".sn [data-n]").forEach((e) => K.count(e, +e.dataset.n, { dur: 1, suf: e.dataset.suf || "", instant: ctx.instant || k < 0 || ctx.prev >= 0 }));
      },
    };
  });

  // One step, and no delays: the squares, the rings and the numbers start together, as in "snapshot".
  DAIR3.module("outcomes", (o, K) => {
    const pj = o.projects, sv = o.survey, C = 527.8; // the circumference of a ring of radius 84
    return {
      ...meta(o), steps: 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area oc">
          <div class="oc-col">
            <div class="cap" data-at="0" data-fx="fade">${K.esc(pj.cap || "")}</div>
            <div class="oc-box" data-at="0" data-fx="wipe"><div class="num" data-n="${pj.total.n}">${pj.total.n}</div><p>${K.md(pj.total.text)}</p></div>
            <div class="oc-parts">${pj.parts.map((p) => `<div class="oc-part" data-at="0" data-fx="fade"><div class="num" data-n="${p.n}">${p.n}</div><div><h3>${K.md(p.label)}</h3><div class="oc-sq" data-at="0" data-fx="wipe">${"<i></i>".repeat(p.n)}</div></div></div>`).join("")}</div>
          </div>
          <div class="oc-col">
            <div class="cap" data-at="0" data-fx="fade">${K.esc(sv.cap || "")}</div>
            <p class="oc-lead" data-at="0" data-fx="fade">${K.md(sv.lead)}</p>
            <div class="oc-dots" data-at="0" data-fx="wipe">${Array.from({ length: sv.asked }, (_, j) => `<i${j < sv.answered ? ' class="y"' : ""}></i>`).join("")}</div>
            <div class="oc-rings">${sv.rings.map((r) => `<div class="oc-ring" data-at="0" style="--off:${(C * (1 - r.pct / 100)).toFixed(1)}">
              <svg viewBox="0 0 196 196"><circle class="bgc" cx="98" cy="98" r="84"/><circle class="fgc" cx="98" cy="98" r="84"/></svg>
              <div class="num" data-n="${r.pct}" data-suf="%">${r.pct}%</div><p>${K.md(r.label)}</p></div>`).join("")}</div>
            <div class="oc-call" data-at="0" data-fx="wipe"><div class="num" data-n="${sv.callout.n}" data-dec="${sv.callout.dec || 0}" data-suf="${K.esc(sv.callout.suf || "")}">${sv.callout.n}${K.esc(sv.callout.suf || "")}</div><div><h3>${K.md(sv.callout.text)}</h3>${sv.callout.sub ? `<p>${K.md(sv.callout.sub)}</p>` : ""}</div></div>
          </div>
        </div>`,
      onStep(k, ctx) {
        ctx.$$(".oc [data-n]").forEach((e) => K.count(e, +e.dataset.n, { dur: 1, dec: +(e.dataset.dec || 0), suf: e.dataset.suf || "", instant: ctx.instant || k < 0 || ctx.prev >= 0 }));
      },
    };
  });

  // One step, as in "outcomes", and the same rings.
  DAIR3.module("change", (o, K) => {
    const L = o.left, R = o.right, h = L.hero, C = 527.8;
    return {
      ...meta(o), steps: 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area cg">
          <div class="cg-col">
            <div class="cap" data-at="0" data-fx="fade">${K.esc(L.cap || "")}</div>
            <div class="cg-box" data-at="0" data-fx="wipe"><div class="num" data-n="${h.n}" data-dec="${h.dec || 0}" data-suf="${K.esc(h.suf || "")}">${h.n}${K.esc(h.suf || "")}</div><h3>${K.md(h.text)}</h3></div>
            <div class="cg-rings">${L.rings.map((r) => `<div class="cg-ring"><div class="oc-ring" data-at="0" style="--off:${(C * (1 - r.pct / 100)).toFixed(1)}">
              <svg viewBox="0 0 196 196"><circle class="bgc" cx="98" cy="98" r="84"/><circle class="fgc" cx="98" cy="98" r="84"/></svg>
              <div class="num" data-n="${r.pct}" data-suf="%">${r.pct}%</div></div><p data-at="0" data-fx="fade">${K.md(r.label)}</p></div>`).join("")}</div>
          </div>
          <div class="cg-col">
            <div class="cap" data-at="0" data-fx="fade">${K.esc(R.cap || "")}</div>
            <div class="cg-done" data-at="0" data-fx="fade">${K.icon.check}<p>${K.md(R.done)}</p></div>
            <div class="cg-need" data-at="0" data-fx="wipe"><h3>${K.md(R.needHead)}</h3><ul>${R.needs.map((t) => `<li>${K.md(t)}</li>`).join("")}</ul></div>
          </div>
        </div>
        ${o.source ? `<div class="src" data-at="0" data-fx="fade">${K.esc(o.source)}</div>` : ""}`,
      onStep(k, ctx) {
        ctx.$$(".cg [data-n]").forEach((e) => K.count(e, +e.dataset.n, { dur: 1, dec: +(e.dataset.dec || 0), suf: e.dataset.suf || "", instant: ctx.instant || k < 0 || ctx.prev >= 0 }));
      },
    };
  });

  DAIR3.module("mosaic", (o, K) => {
    const w = 340, h = 392, gx = 16, per = Math.ceil(o.cells.length / 2);
    const X0 = (1920 - (per * (w + gx) + (w + gx) / 2 - gx)) / 2;
    return {
      ...meta(o), ground: "navy",
      html: () => `${K.head(o, K)}
        <div class="mz">${o.cells.map((c, i) => { const row = Math.floor(i / per), col = i % per; return `<div class="mz-cell hex" data-at="0" data-fx="pop" style="left:${X0 + col * (w + gx) + row * (w + gx) / 2}px;top:${row * (h * 0.75 + gx * 0.87)}px;--d:${(0.4 + i * 0.16).toFixed(2)}s"><b data-n="${c.n}">${c.n}</b><span>${K.md(c.label)}</span></div>`; }).join("")}</div>`,
      setup(ctx) { K.hexfield(ctx, { calm: "none", density: 0.4, seed: 21 }); },
      onStep(k, ctx) { if (k === 0) ctx.$$(".mz-cell b").forEach((e, i) => K.count(e, +e.dataset.n, { dur: 1.3, delay: 0.5 + i * 0.16, instant: ctx.instant || ctx.prev >= 0 })); },
    };
  });
})();
