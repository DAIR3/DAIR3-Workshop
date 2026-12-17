// Showcase modules.
//
//   "tour"     a list of capabilities on the left, one step each, with a drawing for the one in focus
//              { id, section, kicker, title, items: [{ name, text, art, note }], notes }
//              art is the name of a drawing in DAIR3.kit.art (below) or an HTML string
//   "feature"  a lead sentence, cards, and optionally sources on an axis of years
//              { id, section, kicker, title, lead, cards: [{ cap, head, text }], axis: { from, to, bars: [{ label, sub, a, b }], mark: { year, label } }, source, notes }
//              or, in place of the axis, path: { cap, steps: [{ head, text }], foot }: numbered steps on a navy strip
//              under the cards, shown at the last step; foot is a short line at the right of its label
//              with together: true the cards arrive with the lead, so the slide has one step fewer
//              with each: true (and no axis) every card takes its own click after the lead, and then every step of the path takes its own
//   "screens"  a walk through screenshots: the list of screens on the left, one step each, and the screenshot
//              in focus on the right, at nearly the full height of the slide
//              { id, section, kicker, title, items: [{ name, text, img | art, note }], col, kickerWide, notes }
//              img is the name of a file in the deck's assets/; a screenshot is fitted into 1070 x 884 px and keeps
//              its proportions; the title is set smaller, for a column 590px wide; room for nine screens under a title of one line
//              art, in place of img, is a drawing of DAIR3.kit.art (as in "tour"), on a navy panel as wide as the stage
//              col is the width of the left column (590 by default; the stage takes the rest); with kickerWide the
//              line above the title runs the full width and the stage starts under it
//              The classes sc-list, sc-item, sc-stage and sc-shot are also used by the module "answers" (its option shots).
//   "demo"     the slide that stands while a live demonstration runs
//              { id, section, n, of, title, lead, points: [..], links: [{ label, url }], notes }
//              In a point, *word* is set in maize, for a term and its gloss.
"use strict";
(() => {
  DAIR3.css(`
  .tr-list { position: absolute; left: 112px; top: calc(var(--hy) + 50px); width: 700px; }
  .tr-item { display: grid; grid-template-columns: 62px 1fr; gap: 0 22px; padding: 17px 0; border-top: 2px solid var(--line); opacity: 0.34; transition: opacity 0.5s ease; }
  .tr-item:first-child { border-top: 0; }
  .tr-item i { width: 54px; height: 62px; background: var(--slate); color: #fff; display: grid; place-items: center; font: 600 26px/1 var(--sans); font-style: normal; transition: background 0.5s ease, color 0.5s ease; }
  .tr-item h3 { font: 600 36px/1.12 var(--sans); letter-spacing: -0.012em; margin: 8px 0 0; }
  .tr-item p { grid-column: 2; font: 400 26px/1.3 var(--sans); color: var(--fg2); margin: 0; max-height: 0; overflow: hidden; opacity: 0; transition: max-height 0.6s var(--e-io), opacity 0.5s ease, margin 0.6s var(--e-io); text-wrap: pretty; }
  .tr-item.seen { opacity: 0.62; }
  .tr-item.cur { opacity: 1; }
  .tr-item.cur i { background: var(--maize); color: var(--navy); }
  .tr-item.cur p { max-height: 190px; opacity: 1; margin-top: 10px; }
  .tr-panel { position: absolute; left: 870px; top: calc(var(--hy) + 46px); width: 938px; height: 668px; background: var(--navy); color: var(--light); overflow: hidden; }
  .tr-art { position: absolute; inset: 0; }
  .tr-art svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .tr-note { position: absolute; left: 40px; bottom: 28px; right: 40px; font: 400 18px/1.3 var(--mono); letter-spacing: 0.03em; color: var(--mist); }
  .tr-art text { font-family: var(--sans); }
  .tr-art .m { font: 500 17px var(--mono); letter-spacing: 0.1em; fill: var(--mist); text-transform: uppercase; }
  .tr-art .h { font: 600 26px var(--sans); fill: var(--light); }
  .tr-art .s { font: 400 21px var(--sans); fill: var(--mist); }
  .tr-art .ln { stroke: var(--mist); stroke-width: 3; fill: none; stroke-dasharray: var(--len, 600); stroke-dashoffset: var(--len, 600); transition: stroke-dashoffset 1s var(--e-io) var(--d, 0.4s); }
  .tr-art.on .ln { stroke-dashoffset: 0; }
  .tr-art .pp { opacity: 0; transform: scale(0.5); transform-box: fill-box; transform-origin: center; transition: opacity 0.45s ease var(--d, 0.2s), transform 0.6s var(--e-back) var(--d, 0.2s); }
  .tr-art.on .pp { opacity: 1; transform: none; }
  .tr-art .fd { opacity: 0; transition: opacity 0.6s ease var(--d, 0.5s); }
  .tr-art.on .fd { opacity: 1; }

  .ft { display: flex; flex-direction: column; top: calc(var(--hy) + 56px); }
  .ft-cards { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 28px; }
  .ft.tall { justify-content: center; padding-bottom: 30px; }
  .ft-card { padding: 30px 34px 34px; border-top: 6px solid var(--acc); background: var(--card); box-shadow: 0 18px 40px -30px rgba(10, 37, 64, 0.4); }
  .ft-card:nth-child(2) { border-top-color: var(--maize); } .ft-card:nth-child(3) { border-top-color: var(--navy); }
  .ft-card h3 { font: 600 37px/1.1 var(--sans); letter-spacing: -0.012em; margin: 16px 0 12px; }
  .ft-card p { font: 400 27px/1.32 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .ft.tall .ft-card { padding: 40px 42px 46px; }
  .ft.tall .ft-card h3 { font-size: 50px; margin: 26px 0 18px; }
  .ft.tall .ft-card p { font-size: 32px; }
  .ft.path { justify-content: space-between; top: calc(var(--hy) + 40px); }
  .ft.path .ft-card { padding: 24px 30px 26px; }
  .ft.path .ft-card h3 { font-size: 32px; margin: 12px 0 8px; }
  .ft.path .ft-card p { font-size: 24px; }
  .ft-path { box-sizing: border-box; padding: 24px 40px 26px; background: var(--navy); color: var(--light); }
  .ft-path .ft-ph { display: flex; justify-content: space-between; align-items: baseline; gap: 30px; margin: 0 0 18px; }
  .ft-path .cap { color: var(--maize); white-space: nowrap; }
  .ft-path ol { list-style: none; margin: 0; padding: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 0 34px; }
  .ft-path li { position: relative; padding-left: 62px; }
  .ft-path li i { position: absolute; left: 0; top: 0; width: 44px; height: 50px; background: var(--maize); color: var(--navy); display: grid; place-items: center; font: 600 24px/1 var(--sans); font-style: normal; }
  .ft-path li b { display: block; font: 600 30px/1.12 var(--sans); letter-spacing: -0.012em; margin: 0 0 8px; }
  .ft-path li span { display: block; font: 400 22px/1.3 var(--sans); color: var(--mist); text-wrap: pretty; }
  .ft-path .ft-pf { margin: 0; font: 400 22px/1.2 var(--sans); color: var(--mist); white-space: nowrap; }
  .ft-path .ft-pf em { font-style: normal; font-weight: 600; color: var(--light); }
  .ft-axis { position: relative; height: 262px; margin: 44px 0 40px; flex: none; }
  .ft-axis .ax { position: absolute; left: 0; right: 0; bottom: 34px; height: 3px; background: var(--ink); }
  .ft-axis .tk { position: absolute; bottom: 0; transform: translateX(-50%); font: 500 19px/1 var(--mono); color: var(--fg2); letter-spacing: 0.04em; }
  .ft-axis .tk::before { content: ""; position: absolute; left: 50%; bottom: 26px; width: 2px; height: 14px; background: var(--ink); }
  .ft-bar { position: absolute; height: 54px; background: var(--acc); color: #fff; display: flex; align-items: center; padding: 0 18px; box-sizing: border-box; font: 600 24px/1 var(--sans); white-space: nowrap; clip-path: inset(0 100% 0 0); opacity: 1; transition: clip-path 1.1s var(--e-io) var(--d); }
  .ft-bar.on { clip-path: inset(0 0 0 0); }
  .ft-bar span { font: 400 20px/1 var(--mono); margin-left: 16px; opacity: 0.9; letter-spacing: 0.02em; }
  .ft-bl { position: absolute; height: 54px; display: flex; align-items: center; font: 600 24px/1 var(--sans); white-space: nowrap; color: var(--ink); }
  .ft-bl span { font: 400 20px/1 var(--mono); margin-left: 16px; color: var(--fg2); letter-spacing: 0.02em; }
  .ft-bar.c1 { background: var(--navy); } .ft-bar.c2 { background: var(--slate); }
  .ft-bar.fadeend { -webkit-mask-image: linear-gradient(90deg, #000 70%, transparent); mask-image: linear-gradient(90deg, #000 70%, transparent); }
  .ft-mark { position: absolute; top: -44px; bottom: 34px; width: 4px; margin-left: -2px; background: var(--maize); transform-origin: 50% 100%; }
  .ft-mark b { position: absolute; left: 4px; top: 0; white-space: nowrap; font: 600 24px/1.1 var(--sans); color: var(--ink); background: var(--maize); padding: 6px 12px; }

  h1.t.sc-t { font-size: 56px; max-width: 590px; }
  .sc-list { position: absolute; left: 112px; top: calc(var(--hy) + 34px); width: 590px; }
  .sc-item { display: grid; grid-template-columns: 44px 1fr; gap: 0 18px; padding: 7px 0; border-top: 2px solid var(--line); opacity: 0.36; transition: opacity 0.5s ease; }
  .sc-item:first-child { border-top: 0; }
  .sc-item i { width: 44px; height: 50px; background: var(--slate); color: #fff; display: grid; place-items: center; font: 600 21px/1 var(--sans); font-style: normal; transition: background 0.5s ease, color 0.5s ease; }
  .sc-item h3 { font: 600 30px/1.1 var(--sans); letter-spacing: -0.012em; margin: 9px 0 0; }
  .sc-item p { grid-column: 2; font: 400 24px/1.3 var(--sans); color: var(--fg2); margin: 0; max-height: 0; overflow: hidden; opacity: 0; transition: max-height 0.6s var(--e-io), opacity 0.5s ease, margin 0.6s var(--e-io); }
  .sc-item.seen { opacity: 0.66; }
  .sc-item.cur { opacity: 1; }
  .sc-item.cur i { background: var(--maize); color: var(--navy); }
  .sc-item.cur p { max-height: 130px; opacity: 1; margin: 2px 0 8px; }
  .sc-stage { position: absolute; right: 112px; top: 92px; bottom: 104px; width: 1070px; }
  .sc-shot { position: absolute; inset: 0; }
  .sc-panel { position: absolute; right: 0; top: 0; width: 100%; background: var(--navy); color: var(--light); overflow: hidden; box-shadow: 0 34px 60px -34px rgba(10, 37, 64, 0.55); }
  .sc-shot img { position: absolute; right: 0; top: 0; display: block; width: auto; height: auto; max-width: 100%; max-height: 100%; box-sizing: border-box; border: 2px solid var(--navy); background: #fff; box-shadow: 0 34px 60px -34px rgba(10, 37, 64, 0.55); }

  .dm { position: absolute; left: 112px; top: 250px; width: 1150px; }
  .dm .tag { margin-bottom: 34px; }
  .dm h1 { font: 600 118px/0.98 var(--sans); letter-spacing: -0.03em; margin: 0; text-wrap: balance; }
  .dm .lead { color: var(--mist); }
  .dm h1 em { font-style: normal; color: var(--maize); }
  .dm li em { font-style: normal; font-weight: 600; color: var(--maize); }
  .dm ul { list-style: none; padding: 0; margin: 44px 0 0; display: grid; gap: 14px; }
  .dm li { font: 400 32px/1.25 var(--sans); padding-left: 44px; position: relative; }
  .dm li::before { content: ""; position: absolute; left: 0; top: 7px; width: 24px; height: 28px; background: var(--teal-2); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .dm-links { position: absolute; left: 112px; bottom: 96px; font: 400 23px/1.5 var(--mono); color: var(--mist); }
  .dm-links a { color: var(--light); }
  .dm-live { position: absolute; right: 150px; top: 330px; width: 380px; height: 438px; display: grid; place-items: center; }
  .dm-live i { position: absolute; inset: 0; background: var(--teal-2); opacity: 0.16; animation: dm-pulse 2.6s ease-out infinite; }
  .dm-live i:nth-child(2) { animation-delay: 0.9s; } .dm-live i:nth-child(3) { animation-delay: 1.8s; }
  .dm-live b { position: relative; width: 230px; height: 265px; background: var(--maize); color: var(--navy); display: grid; place-items: center; font: 600 34px/1.05 var(--sans); text-align: center; letter-spacing: 0.02em; }
  .dm-live b small { display: block; font: 500 18px/1 var(--mono); letter-spacing: 0.16em; margin-bottom: 8px; }
  @keyframes dm-pulse { 0% { transform: scale(0.55); opacity: 0.34; } 100% { transform: scale(1.1); opacity: 0; } }
  `);

  const K = DAIR3.kit;
  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });
  // small SVG builders for the drawings. d is the delay of the entrance in seconds.
  const hx = (x, y, r, fill, d = 0.2) => `<path class="pp" style="--d:${d}s;fill:${fill}" d="${K.hexPath(x, y, r)}"/>`;
  const box = (x, y, w, h, fill, d = 0.2) => `<rect class="pp" style="--d:${d}s;fill:${fill}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  // cls: h (heading), s (small), m (mono label); tone: "" (light), "nv" (navy, on a bright shape), "lt" (light, on a dark shape)
  const tx = (x, y, str, cls = "h", d = 0.5, tone = "") => `<text class="fd ${cls}${tone ? " " + tone : ""}" style="--d:${d}s" x="${x}" y="${y}" text-anchor="middle">${K.esc(str)}</text>`;
  // a line that draws itself; len is its length when it is longer than 600 (a custom property, so that the rule which
  // draws the line can still set the offset to 0), w its width, dur the seconds it takes
  const ln = (dpath, d = 0.4, { col, len, w, dur } = {}) => `<path class="ln" style="--d:${d}s${col ? ";stroke:" + col : ""}${len ? `;--len:${len}` : ""}${w ? ";stroke-width:" + w : ""}${dur ? ";transition-duration:" + dur + "s" : ""}" d="${dpath}"/>`;
  // colors are tokens of the theme (written in a style, where var() is read), so the palettes for color vision reach the drawings
  const NV = "var(--navy)", MZ = "var(--maize)", T2 = "var(--teal-2)", SK = "var(--sky)", N3 = "var(--navy-3)", RO = "var(--rose)", B2 = "var(--band-2)";

  // drawings for the tour of ALICE; each is an SVG in a 938 x 668 panel
  K.art = {
    // one lesson, its outcomes (a lesson may state several), the items attached to each outcome, and the banded rubric of each item
    coherence: () => {
      const OUT = [[120, [84, 156]], [290, [290]], [460, [424, 496]]]; // [y of the outcome, y of each of its items]
      let item = 0;
      return `<svg viewBox="0 0 938 668">
      ${hx(92, 290, 70, T2, 0.2)}${tx(92, 299, "Lesson", "h", 0.4, "nv")}
      ${OUT.map(([y, items], i) => `${ln(`M153 290 C 200 290 200 ${y} 246 ${y}`, 0.5 + i * 0.15)}
        ${hx(300, y, 62, MZ, 0.8 + i * 0.15)}${tx(300, y - 4, "Outcome", "s", 1 + i * 0.15, "nv")}${tx(300, y + 26, String(i + 1), "h", 1 + i * 0.15, "nv")}
        ${items.map((yi) => { const d = 1.3 + item * 0.12; item++; return `${ln(`M354 ${y} C 405 ${y} 405 ${yi} 456 ${yi}`, d)}
          ${box(456, yi - 28, 176, 56, N3, d + 0.25)}${tx(544, yi + 7, "Item " + item, "s", d + 0.4, "lt")}
          ${ln(`M632 ${yi} H 668`, d + 0.5)}
          ${[0, 1, 2, 3].map((k) => box(668 + k * 46, yi - 20, 42, 40, [N3, B2, T2, MZ][k], d + 0.65 + k * 0.07)).join("")}`; }).join("")}`).join("")}
      ${tx(92, 596, "LESSON", "m", 2.4)}${tx(300, 596, "OUTCOMES", "m", 2.4)}${tx(544, 596, "ITEMS", "m", 2.4)}${tx(758, 596, "RUBRIC BANDS", "m", 2.4)}
    </svg>`; },
    // a draft, the critics that examine it, the harmonizer that reconciles them
    agents: () => `<svg viewBox="0 0 938 668">
      ${box(60, 236, 170, 96, N3, 0.2)}${tx(145, 294, "Draft", "h", 0.4)}
      ${[130, 284, 438].map((y, i) => `${ln(`M230 284 C 290 284 290 ${y} 350 ${y}`, 0.5 + i * 0.15)}${hx(410, y, 62, [T2, SK, RO][i], 0.8 + i * 0.15)}${tx(410, y + 8, "Critic " + (i + 1), "s", 1 + i * 0.15, "nv")}${ln(`M470 ${y} C 530 ${y} 530 284 590 284`, 1.1 + i * 0.15)}`).join("")}
      ${hx(660, 284, 80, MZ, 1.6)}${tx(660, 280, "Harmo-", "s", 1.8, "nv")}${tx(660, 306, "nizer", "s", 1.8, "nv")}
      ${ln("M740 284 H 800", 2)}${box(800, 236, 100, 96, T2, 2.2)}${tx(850, 294, "Reply", "s", 2.4, "nv")}
      ${ln("M660 364 V 530", 2.5, { col: MZ })}${box(250, 530, 560, 70, N3, 2.7)}${tx(530, 574, "Every critique is kept on record", "s", 2.9, "lt")}
      ${tx(410, 44, "INDEPENDENT CRITICS", "m", 1.2)}${tx(145, 210, "ONE AGENT WRITES", "m", 0.4)}
    </svg>`,
    // a written assignment: submitted, sealed, evaluated by AI, confirmed by the instructor
    grading: () => `<svg viewBox="0 0 938 668">
      ${["Trainee submits", "Work is sealed", "Engine proposes", "Instructor decides"].map((str, i) => `${box(50 + i * 214, 150, 190, 170, [N3, N3, T2, MZ][i], 0.2 + i * 0.35)}
        ${tx(145 + i * 214, 132, "0" + (i + 1), "m", 0.3 + i * 0.35)}
        ${str.split(" ").map((w, j, a) => tx(145 + i * 214, 244 + (j - (a.length - 1) / 2) * 31, w, "h", 0.4 + i * 0.35, i > 1 ? "nv" : "")).join("")}
        ${i < 3 ? ln(`M${240 + i * 214} 235 H ${264 + i * 214}`, 0.5 + i * 0.35) : ""}`).join("")}
      ${tx(573, 366, "score · rubric band", "s", 1.4)}${tx(573, 394, "feedback", "s", 1.4)}${tx(787, 366, "confirms", "s", 1.8)}${tx(787, 394, "or amends", "s", 1.8)}
      ${ln("M787 416 C 787 530 145 530 145 330", 2.1, { col: T2, len: 1100 })}${tx(466, 560, "A RESUBMISSION OPENS A NEW ROUND", "m", 2.5)}
    </svg>`,
    // one trainee against the cohort, for a lesson or for the course (a schematic; it shows no data)
    meta: () => {
      const curve = Array.from({ length: 41 }, (_, i) => { const u = i / 40, x = 90 + u * 760, y = 430 - 250 * Math.exp(-Math.pow((u - 0.52) / 0.19, 2)); return (i ? "L" : "M") + x.toFixed(0) + " " + y.toFixed(0); }).join("");
      return `<svg viewBox="0 0 938 668">
      ${box(90, 60, 190, 50, MZ, 0.2)}${tx(185, 93, "THIS LESSON", "m", 0.3, "nv")}${box(290, 60, 220, 50, N3, 0.3)}${tx(400, 93, "WHOLE COURSE", "m", 0.4)}
      <path class="fd" style="--d:.5s;fill:rgba(var(--teal-2-rgb),.22)" d="${curve}L850 430L90 430Z"/>${ln(curve, 0.5, { col: T2, len: 1400 })}
      ${ln("M90 430 H 850", 0.4, { len: 800 })}${tx(470, 476, "THE COHORT", "m", 1.2)}
      ${ln("M640 440 V 190", 1.4, { col: MZ })}${hx(640, 168, 26, MZ, 1.8)}${tx(640, 128, "One trainee", "s", 2, "lt")}
    </svg>`; },
    // a map of lessons with a route through it
    map: () => {
      const P = [[110, 330], [250, 200], [250, 460], [410, 330], [560, 180], [560, 470], [720, 330], [850, 210], [850, 450]];
      const E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7], [6, 8], [1, 4], [2, 5]];
      const route = [0, 1, 3, 5];
      return `<svg viewBox="0 0 938 668">
      ${E.map(([a, b], i) => ln(`M${P[a]} L${P[b]}`, 0.2 + i * 0.05, { col: "rgba(169,189,204,.45)" })).join("")}
      ${ln("M" + route.map((i) => P[i].join(" ")).join(" L"), 1.2, { col: MZ, w: 7, len: 1500, dur: 2 })}
      ${P.map((p, i) => hx(p[0], p[1], route.includes(i) ? 40 : 32, route.includes(i) ? (i === 5 ? MZ : T2) : N3, 0.5 + i * 0.07)).join("")}
      ${tx(P[5][0], P[5][1] + 84, "YOU ARE HERE", "m", 2.4)}${tx(P[0][0], P[0][1] + 76, "START", "m", 1)}
    </svg>`; },
  };
  DAIR3.css(`.tr-art .nv { fill: #0a2540; } .tr-art .lt { fill: var(--light); } .tr-art .xs { font-size: 12px; }`);

  DAIR3.module("tour", (o) => ({
    ...meta(o), steps: o.items.length,
    html: () => `${K.head(o, K, 1650)}
      <div class="tr-list" data-at="0" data-fx="fade" style="--d:.3s">${o.items.map((it, i) => `<div class="tr-item"><i class="hex">${i + 1}</i><h3>${K.md(it.name)}</h3><p>${K.md(it.text)}</p></div>`).join("")}</div>
      <div class="tr-panel" data-at="0" data-fx="wipe" style="--d:.4s">${o.items.map((it, i) => `<div class="tr-art" data-at="${i}" ${i < o.items.length - 1 ? `data-until="${i + 1}"` : ""} data-fx="fade">${K.art[it.art] ? K.art[it.art]() : it.art || ""}${it.note ? `<div class="tr-note">${K.esc(it.note)}</div>` : ""}</div>`).join("")}</div>`,
    onStep(k, ctx) { ctx.$$(".tr-item").forEach((e, i) => { e.classList.toggle("cur", i === k); e.classList.toggle("seen", i < k); }); },
  }));

  DAIR3.module("screens", (o) => {
    const col = o.col || 590, sw = 1696 - col - 36, n = o.items.length;
    const until = (i) => (i < n - 1 ? `data-until="${i + 1}"` : "");
    // a drawing of the kit keeps the proportions of the panel it was made for (938 x 668)
    const shot = (it, i) => (it.art
      ? `<div class="sc-panel" style="height:${Math.round((sw * 668) / 938)}px"><div class="tr-art" data-at="${i}" ${until(i)} data-fx="fade">${K.art[it.art] ? K.art[it.art]() : it.art}${it.note ? `<div class="tr-note">${K.esc(it.note)}</div>` : ""}</div></div>`
      : `<img alt="${K.esc(it.name.replace(/[*^]/g, ""))}" src="${K.asset(it.img)}">`);
    return {
      ...meta(o), steps: n,
      html: () => `<div class="pad"><p class="kicker" data-at="0" data-fx="rise">${K.esc(o.kicker || "")}</p><h1 class="t sc-t" data-at="0" data-fx="rise" style="--d:.1s;max-width:${col}px">${K.md(o.title)}</h1></div>
      <div class="sc-list" data-at="0" data-fx="fade" style="--d:.3s;width:${col}px">${o.items.map((it, i) => `<div class="sc-item"><i class="hex">${i + 1}</i><h3>${K.md(it.name)}</h3><p>${K.md(it.text)}</p></div>`).join("")}</div>
      <div class="sc-stage" style="width:${sw}px${o.kickerWide ? ";top:140px" : ""}">${o.items.map((it, i) => `<div class="sc-shot" data-at="${i}" ${until(i)} data-fx="rise" style="--d:${i ? 0.1 : 0.4}s">${shot(it, i)}</div>`).join("")}</div>`,
      onStep(k, ctx) { ctx.$$(".sc-item").forEach((e, i) => { e.classList.toggle("cur", i === k); e.classList.toggle("seen", i < k); }); },
    };
  });

  DAIR3.module("feature", (o) => {
    const ax = o.axis, pa = o.path, each = o.each && !ax;
    const cardAt = (i) => (ax ? 2 : each ? 1 + i : o.together ? 0 : 1), pathAt = each ? 1 + o.cards.length : o.together ? 1 : 2;
    const pos = (y) => ((y - ax.from) / (ax.to - ax.from)) * 100;
    return {
      ...meta(o), steps: each ? 1 + o.cards.length + (pa ? pa.steps.length : 0) : (ax || pa ? 3 : 2) - (o.together && !ax ? 1 : 0),
      html: () => `${K.head(o, K, 1696)}
        <div class="area ft${ax ? "" : pa ? " path" : " tall"}">
        ${ax ? `<div class="ft-axis" data-at="1" data-fx="fade">
          ${ax.bars.map((b, i) => { const wide = pos(b.b) - pos(b.a) > 35, lab = `${K.esc(b.label)}<span>${K.esc(b.sub)}</span>`; return `<div class="ft-bar c${i}${b.fade ? " fadeend" : ""}" data-at="1" style="left:${pos(b.a)}%;width:${pos(b.b) - pos(b.a)}%;top:${i * 68}px;--d:${0.2 + i * 0.5}s">${wide ? lab : ""}</div>${wide ? "" : `<div class="ft-bl" data-at="1" data-fx="fade" style="left:calc(${pos(b.b)}% + 18px);top:${i * 68}px;--d:${0.9 + i * 0.5}s">${lab}</div>`}`; }).join("")}
          <div class="ax"></div>${ax.ticks.map((t) => `<div class="tk" style="left:${pos(t)}%">${t}</div>`).join("")}
          <div class="ft-mark" data-at="2" data-fx="grow-y" style="left:${pos(ax.mark.year)}%"><b>${K.esc(ax.mark.label)}</b></div></div>` : ""}
        <div class="ft-cards">${o.cards.map((c, i) => `<div class="ft-card" data-at="${cardAt(i)}" data-fx="rise" style="--d:${each ? "0.00" : ((ax ? 0.3 : o.together ? 0.55 : 0) + i * 0.18).toFixed(2)}s"><span class="cap">${K.esc(c.cap)}</span><h3>${K.md(c.head)}</h3><p>${K.md(c.text)}</p></div>`).join("")}</div>
        ${pa ? `<div class="ft-path" data-at="${pathAt}" data-fx="wipe"><div class="ft-ph"><div class="cap">${K.esc(pa.cap || "")}</div>${pa.foot ? `<p class="ft-pf">${K.md(pa.foot)}</p>` : ""}</div>
          <ol>${pa.steps.map((p, i) => `<li data-at="${each ? pathAt + i : pathAt}" data-fx="rise" style="--d:${each ? (i ? "0.00" : "0.35") : (0.35 + i * 0.14).toFixed(2)}s"><i class="hex">${i + 1}</i><b>${K.md(p.head)}</b><span>${K.md(p.text)}</span></li>`).join("")}</ol></div>` : ""}
        </div>
        ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:1s;bottom:74px">${K.esc(o.source)}</div>` : ""}`,
    };
  });

  DAIR3.module("demo", (o) => ({
    ...meta(o), ground: "navy", title: "Demo: " + o.title.replace(/[*^]/g, ""),
    html: () => `<div class="dm">
        <span class="tag maize" data-at="0" data-fx="rise">Demo ${o.n} of ${o.of}</span>
        <h1 data-at="0" data-fx="rise" style="--d:.15s">${K.md(o.title)}</h1>
        ${o.lead ? `<p class="lead" data-at="0" data-fx="rise" style="--d:.35s">${K.md(o.lead)}</p>` : ""}
        ${o.points ? `<ul>${o.points.map((p, i) => `<li data-at="0" data-fx="rise" style="--d:${0.55 + i * 0.12}s">${K.md(p)}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="dm-live" data-at="0" data-fx="pop" style="--d:.5s"><i class="hex"></i><i class="hex"></i><i class="hex"></i><b class="hex"><span><small>LIVE</small>DEMO</span></b></div>
      ${o.links ? `<div class="dm-links" data-at="0" data-fx="fade" style="--d:1s">${o.links.map((l) => `${K.esc(l.label)} <a href="${K.esc(l.url)}" target="_blank" rel="noopener">${K.esc(l.url.replace(/^https?:\/\//, ""))}</a>`).join("<br>")}</div>` : ""}`,
    setup(ctx) { K.hexfield(ctx, { calm: "left", density: 0.7, seed: 30 + o.n }); },
  }));
})();
