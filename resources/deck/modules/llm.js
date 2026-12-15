// Modules for lessons on large language models. Adapted from the slides "floor" and "foo" of the talk
// "The Flaws of Others" (Gutiérrez, UT Health San Antonio, December 2026), redrawn in the DAIR3 look.
//
//   "theorem"  an inequality read term by term, then what follows from it: a question, an instruction and the kinds
//              of failure it names, each with one example
//              { id, section, kicker, title,
//                premises: [{ math, gloss }], result: { math, gloss },
//                askLabel, ask, doLabel, doThis, notLabel, notThis,
//                types: [{ name, text, from }], source, notes }
//              Step 0: the inequality and its glosses. Step 1: the inequality steps up, and the rest arrives.
//   "loop"     several models answer one request, their outputs are assembled, and disagreement goes around again
//              { id, section, kicker, title,
//                labels: { request, distribute, model, assemble, differ, yes, no, verify, respond, again, rounds },
//                caption, head, noteLabel, note, doLabel, doThis, notLabel, notThis, notes }
//              Step 0: the loop, with work moving through it. Step 1: the models take three colors (three vendors),
//              and the statement and the instruction arrive.
//
// K.math(text) sets a short formula without a mathematics font: a single letter is a variable, a longer word is
// upright, _x or _{..} is a subscript, and || θ ∞ => are drawn, so that they look the same in every browser.
"use strict";
(() => {
  const K = DAIR3.kit;

  const GLYPH = {
    "θ": '<svg class="mx" viewBox="0 0 14 22" style="width:.47em;height:.74em;vertical-align:-.03em"><g transform="translate(7 11) skewX(-12) translate(-7 -11)"><ellipse cx="7" cy="11" rx="4.5" ry="9.3"/><path d="M2.6 11H11.4"/></g></svg>',
    "∞": '<svg class="mx" viewBox="0 0 28 14" style="width:.92em;height:.46em;vertical-align:.07em"><path d="M14 7C11 2.6 8.6 1.5 6.5 1.5 3.6 1.5 1.5 4 1.5 7s2.1 5.5 5 5.5c2.1 0 4.5-1.1 7.5-5.5 3-4.4 5.400-5.500 7.500-5.500 2.900 0 5 2.500 5 5.500s-2.100 5.500-5 5.500c-2.100 0-4.500-1.100-7.500-5.500z"/></svg>',
    "||": '<svg class="mx" viewBox="0 0 8 22" style="width:.29em;height:.8em;vertical-align:-.13em;margin:0 .14em"><path d="M2 1V21M6 1V21"/></svg>',
    "=>": '<svg class="mx" viewBox="0 0 60 24" style="width:1.5em;height:.6em;vertical-align:-.02em;stroke-linecap:butt;stroke-linejoin:miter"><path d="M2 8.500H51M2 15.500H51M44 2L57 12 44 22"/></svg>',
  };
  K.math = (str) => {
    const re = /_\{([^}]*)\}|_(\S)|(\|\||=>|θ|∞)|([A-Za-z]+)|([<>=])|\s+|(.)/g;
    let out = "", m;
    while ((m = re.exec(str))) {
      if (m[1] != null || m[2] != null) out += `<sub>${K.math(m[1] != null ? m[1] : m[2])}</sub>`;
      else if (m[3]) out += GLYPH[m[3]];
      else if (m[4]) out += m[4].length === 1 ? `<i>${m[4]}</i>` : `<b>${m[4]}</b>`;
      else if (m[5]) out += `<u>${K.esc(m[5])}</u>`;
      else if (m[6]) out += K.esc(m[6]);
    }
    return out;
  };

  DAIR3.css(`
  /* the line is tall enough for a drawn subscript, so that every formula has the same line box */
  .mth { font-family: var(--sans); font-weight: 400; line-height: 1.3; white-space: nowrap; font-variant-numeric: lining-nums; }
  .mth i { font: italic 400 1.04em/0 var(--serif); }
  .mth b { font-weight: 500; }
  .mth u { text-decoration: none; margin: 0 0.26em; }
  .mth sub { font-size: 0.56em; line-height: 0; vertical-align: -0.3em; margin-left: 0.05em; }
  .mth sub b { letter-spacing: 0.01em; }
  .mth svg.mx { display: inline-block; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; overflow: visible; }

  /* the two rows of an instruction: what to do, and what to stop doing */
  .dn { display: grid; grid-template-columns: auto 1fr; gap: 14px 26px; align-items: center; }
  .dn .tag { font-size: 20px; padding: 11px 15px 10px; text-align: center; }
  .dn .tag.no { background: none; color: var(--coral-2); box-shadow: inset 0 0 0 2px var(--coral); }
  .dn b { font: 600 42px/1.14 var(--sans); letter-spacing: -0.016em; }
  .dn span.n { font: 400 32px/1.2 var(--sans); color: var(--mist); }

  .th-f { position: absolute; left: 0; right: 0; top: 150px; display: flex; justify-content: center; transform-origin: 50% 0; transition: transform 0.9s var(--e-io), opacity 0.6s ease; }
  .th[data-s="1"] .th-f { transform: translateY(-150px) scale(0.5); opacity: 0.7; }
  .th-row { display: flex; align-items: baseline; font-size: 84px; line-height: 1; }
  .th-t { position: relative; }
  .th-c { margin: 0 0.5em 0 0.04em; }
  .th-imp { margin: 0 0.42em; }
  .th-t.res.on .mth { color: var(--maize); transition: color 0.7s ease 3.2s; }
  .slide.instant .th-t.res.on .mth { transition: none; }
  .th-g { position: absolute; left: 50%; top: 100%; width: 400px; margin: 84px 0 0 -200px; text-align: center; font: 400 31px/1.26 var(--sans); color: var(--mist); text-wrap: balance; transition: opacity 0.3s ease; }
  .th-g::before { content: ""; position: absolute; left: 50%; top: -72px; width: 2px; height: 54px; margin-left: -1px; background: var(--line); }
  .th[data-s="1"] .th-g { opacity: 0; }
  .th-rest { position: absolute; left: 0; right: 0; top: 78px; bottom: 16px; display: flex; flex-direction: column; justify-content: space-between; }
  .th-ask { text-align: center; }
  .th-ask .cap { margin: 0 0 10px; }
  .th-ask p { font: 600 50px/1.16 var(--sans); letter-spacing: -0.018em; margin: 0; }
  .th-ask p em { font-style: normal; color: var(--maize); }
  .th-types { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 26px; }
  .th-type { box-sizing: border-box; padding: 18px 26px 20px; background: var(--navy-2); border-top: 5px solid var(--acc); }
  .th-type h3 { display: flex; align-items: center; justify-content: space-between; font: 600 36px/1.1 var(--sans); letter-spacing: -0.012em; margin: 0 0 10px; }
  .th-type h3 svg { width: 34px; height: 34px; color: var(--maize); }
  .th-type p { font: 400 25px/1.28 var(--sans); color: var(--light); margin: 0; }
  .th-type .cap { display: block; font-size: 16px; color: var(--maize); margin-top: 12px; }

  .lp { display: flex; flex-direction: column; }
  .lp-svg { display: block; width: 1696px; height: 356px; flex: none; overflow: visible; }
  .lp-svg .bx { fill: var(--navy-2); stroke: var(--mist); stroke-width: 2.5; }
  .lp-svg .md { fill: var(--teal-2); }
  .lp-svg .md.on { transition: opacity 0.7s var(--e) var(--d, 0s), fill 0.7s ease; }
  .lp[data-s="1"] .lp-svg .md.m1 { fill: var(--maize); } .lp[data-s="1"] .lp-svg .md.m2 { fill: var(--sky); }
  .lp-svg .dc { fill: none; stroke: var(--maize); stroke-width: 2.5; }
  .lp-svg .go { fill: var(--maize); stroke: none; }
  .lp-svg .ar { fill: none; stroke: var(--mist); stroke-width: 2.5; stroke-linejoin: round; }
  .lp-svg .ah { fill: var(--mist); }
  .lp-svg .el { fill: var(--mist); }
  .lp-svg text { font: 500 27px/1 var(--sans); fill: var(--light); text-anchor: middle; }
  .lp-svg text.on-md { fill: var(--navy); font-weight: 600; font-size: 24px; }
  .lp-svg text.on-go { fill: var(--navy); font-weight: 600; }
  .lp-svg text.o { font: italic 400 30px/1 var(--serif); }
  .lp-svg text.q { font-size: 23px; }
  .lp-svg text.yn { font: 500 20px/1 var(--mono); fill: var(--mist); letter-spacing: 0.08em; }
  .lp-svg text.rd { font: 400 21px/1 var(--sans); fill: var(--mist); }
  .lp-svg tspan.sb { font-size: 0.68em; }
  .lp-svg .tk { fill: var(--maize); }
  body.calm .lp-svg .tk { display: none; }
  .lp-cap { font: 400 27px/1.25 var(--sans); color: var(--mist); margin: 12px 0 0; }
  .lp-cap em { font-style: italic; font-family: var(--serif); color: var(--light); }
  .lp-low { margin-top: auto; display: grid; grid-template-columns: 600px 1fr; gap: 0 70px; align-items: center; }
  .lp-low h3 { font: 600 42px/1.12 var(--sans); letter-spacing: -0.016em; margin: 0; text-wrap: balance; }
  .lp-note { display: grid; grid-template-columns: auto 1fr; gap: 0 16px; align-items: baseline; margin-top: 16px; font: 400 25px/1.28 var(--sans); color: var(--mist); }
  .lp-note .cap { color: var(--maize); white-space: nowrap; }
  .lp-low .dn b { font-size: 40px; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, "").replace(/\n/g, " "), section: o.section, notes: o.notes, ground: "navy" });
  const dn = (o, at, d) => `<div class="dn" data-at="${at}" data-fx="rise" style="--d:${d}s"><span class="tag maize">${K.esc(o.doLabel || "Do this")}</span><b>${K.md(o.doThis)}</b>${o.notThis ? `<span class="tag no">${K.esc(o.notLabel || "Not this")}</span><span class="n">${K.md(o.notThis)}</span>` : ""}</div>`;

  DAIR3.module("theorem", (o) => {
    const P = o.premises, term = (t, d, cls = "") => `<span class="th-t${cls}" data-at="0" data-fx="rise" style="--d:${d.toFixed(2)}s"><span class="mth">${K.math(t.math)}</span>${t.gloss ? `<span class="th-g">${K.md(t.gloss)}</span>` : ""}</span>`;
    const tRes = 0.4 + P.length * 0.8 + 0.3;
    return {
      ...meta(o), steps: 2,
      html: () => `${K.head(o, K, 1696)}
        <div class="area th" data-s="0">
          <div class="th-f"><div class="th-row">
            ${P.map((p, i) => term(p, 0.4 + i * 0.8) + (i < P.length - 1 ? `<span class="th-c mth" data-at="0" data-fx="fade" style="--d:${(0.9 + i * 0.8).toFixed(2)}s">,</span>` : "")).join("")}
            <span class="th-imp mth" data-at="0" data-fx="left" style="--d:${(tRes - 0.3).toFixed(2)}s">${K.math("=>")}</span>
            ${term(o.result, tRes, " res")}
          </div></div>
          <div class="th-rest">
            <div class="th-ask" data-at="1" data-fx="rise" style="--d:.35s"><div class="cap">${K.esc(o.askLabel || "")}</div><p>${K.md(o.ask)}</p></div>
            ${dn(o, 1, 0.55)}
            <div class="th-types">${o.types.map((t, i) => `<div class="th-type" data-at="1" data-fx="rise" style="--d:${(0.75 + i * 0.1).toFixed(2)}s"><h3>${K.esc(t.name)}${K.icon.check}</h3><p>${K.md(t.text)}</p>${t.from ? `<span class="cap">${K.esc(t.from)}</span>` : ""}</div>`).join("")}</div>
          </div>
        </div>
        ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:1.5s">${K.esc(o.source)}</div>` : ""}`,
      setup(ctx) { K.hexfield(ctx, { calm: "none", density: 0.25, seed: 17 }); },
      onStep(k, ctx) { ctx.$(".th").dataset.s = Math.max(0, k); },
    };
  });

  DAIR3.module("loop", (o) => {
    const L = o.labels || {};
    const CY = 140, YS = [50, 140, 230], LOW = 318, RESP = 250, SUB = ["1", "j", "n"];
    const XD = 358, XM = 658, XO = 888, XA = 1128, XQ = 1368, XV = 1598; // distribute, models, outputs, assemble, the decision, verify
    let t = 0;
    const at = (d = 0.5) => { const s = `data-at="0" data-fx="fade" style="--d:${t.toFixed(2)}s"`; t += d; return s; };
    const box = (cx, cy, w, label, cls = "bx") => { const a = at(0.14); return `<rect class="${cls}" ${a} x="${cx - w / 2}" y="${cy - 32}" width="${w}" height="64" rx="8"/><text ${a} class="${cls === "go" ? "on-go" : ""}" x="${cx}" y="${cy + 9}">${K.esc(label)}</text>`; };
    // a line through the points, with a head at its end
    const arrow = (pts) => {
      const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1], a = Math.atan2(y2 - y1, x2 - x1), h = 15, w = 6.5;
      const bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), nx = -Math.sin(a) * w, ny = Math.cos(a) * w, s = at(0.1);
      return `<path class="ar" ${s} d="M${pts.slice(0, -1).map((p) => p.join(" ")).join("L")}L${bx.toFixed(1)} ${by.toFixed(1)}"/><path class="ah" ${s} d="M${x2} ${y2}L${(bx + nx).toFixed(1)} ${(by + ny).toFixed(1)}L${(bx - nx).toFixed(1)} ${(by - ny).toFixed(1)}Z"/>`;
    };
    const hex = (cx, cy) => `M${cx - 62} ${cy}L${cx - 31} ${cy - 36}H${cx + 31}L${cx + 62} ${cy}L${cx + 31} ${cy + 36}H${cx - 31}Z`;
    const draw = () => {
      t = 0.2;
      let s = box(103, CY, 170, L.request || "Request") + arrow([[188, CY], [254, CY]]) + box(XD, CY, 200, L.distribute || "Distribute");
      const t1 = t;
      YS.forEach((y, i) => {
        t = t1 + i * 0.04;
        s += arrow([[XD + 100, CY], [XM - 66, y]]);
        const a = at(0.12);
        s += `<path class="md m${i}" ${a} d="${hex(XM, y)}"/><text class="on-md" ${a} x="${XM}" y="${y + 8}">${K.esc(L.model || "LLM")}<tspan class="sb" dy="7">${SUB[i]}</tspan></text>`;
        s += arrow([[XM + 66, y], [XO - 36, y]]);
        const b = at(0.12);
        s += `<circle class="bx" ${b} cx="${XO}" cy="${y}" r="32"/><text class="o" ${b} x="${XO}" y="${y + 9}">o<tspan class="sb" dy="7">${SUB[i]}</tspan></text>`;
        s += arrow([[XO + 36, y], [XA - 94, CY + (i - 1) * 14]]);
      });
      // the models and the outputs that are not drawn
      const e = at(0);
      for (const cx of [XM, XO]) for (const my of [(YS[0] + YS[1]) / 2, (YS[1] + YS[2]) / 2]) for (const dx of [-9, 0, 9]) s += `<circle class="el" ${e} cx="${cx + dx}" cy="${my}" r="2.4"/>`;
      s += box(XA, CY, 180, L.assemble || "Assemble") + arrow([[XA + 90, CY], [XQ - 66, CY]]);
      const q = at(0.14);
      s += `<path class="dc" ${q} d="M${XQ - 62} ${CY}L${XQ} ${CY - 62}L${XQ + 62} ${CY}L${XQ} ${CY + 62}Z"/><text class="q" ${q} x="${XQ}" y="${CY + 8}">${K.esc(L.differ || "Differ?")}</text>`;
      const t2 = t;
      // agreement is checked against the evidence before anything goes out
      s += arrow([[XQ + 62, CY], [XV - 84, CY]]) + `<text class="yn" ${at(0)} x="${(XQ + XV) / 2 - 10}" y="${CY - 16}">${K.esc(L.no || "No")}</text>`;
      s += box(XV, CY, 160, L.verify || "Verify") + arrow([[XV, CY + 32], [XV, RESP - 36]]) + box(XV, RESP, 160, L.respond || "Respond", "go");
      t = t2;
      s += arrow([[XQ, CY + 62], [XQ, LOW - 36]]) + `<text class="yn" ${at(0)} x="${XQ + 34}" y="${CY + 92}">${K.esc(L.yes || "Yes")}</text>`;
      s += box(XQ, LOW, 450, L.again || "Add consensus instructions");
      s += arrow([[XQ - 225, LOW], [XD, LOW], [XD, CY + 36]]);
      // the loop has a fixed number of rounds and an exit
      s += `<text class="rd" ${at(0)} x="${(XD + XQ - 225) / 2}" y="${LOW - 16}">${K.esc(L.rounds || "")}</text>`;
      return s;
    };
    // work moving through the loop: three tokens fan out, merge, and go around again; every third round ends in a response
    const route = (Q) => {
      const cum = [0];
      for (let i = 1; i < Q.length; i++) cum.push(cum[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      return { L: cum[cum.length - 1], at(d) { let i = 1; while (i < Q.length - 1 && cum[i] < d) i++; const u = K.clamp((d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1)); return [K.lerp(Q[i - 1][0], Q[i][0], u), K.lerp(Q[i - 1][1], Q[i][1], u)]; } };
    };
    const head = (y) => [[XD, CY], [XD + 100, CY], [XM - 62, y], [XM + 62, y], [XO - 32, y], [XO + 32, y], [XA - 90, CY], [XA + 90, CY], [XQ, CY]];
    const again = YS.map((y) => route([...head(y), [XQ, LOW], [XQ - 225, LOW], [XD, LOW], [XD, CY]]));
    const done = YS.map((y) => route([...head(y), [XV, CY], [XV, RESP]]));
    const SPEED = 520, T = again[0].L / SPEED + 0.5;
    let t0 = 0; // when the drawing is complete, in seconds since the slide was entered
    return {
      ...meta(o), steps: 2,
      html: () => { const svg = draw(); t0 = t + 0.5; return `${K.head(o, K, 1696)}
        <div class="area lp" data-s="0">
          <svg class="lp-svg" viewBox="0 0 1696 356">${svg}<circle class="tk" r="7"/><circle class="tk" r="7"/><circle class="tk" r="7"/></svg>
          ${o.caption ? `<p class="lp-cap" data-at="0" data-fx="fade" style="--d:${(t + 0.1).toFixed(2)}s">${K.md(o.caption)}</p>` : ""}
          <div class="lp-low">
            <div data-at="1" data-fx="rise" style="--d:.15s"><h3>${K.md(o.head)}</h3>${o.note ? `<div class="lp-note"><span class="cap">${K.esc(o.noteLabel || "")}</span><span>${K.md(o.note)}</span></div>` : ""}</div>
            ${dn(o, 1, 0.4)}
          </div>
        </div>`; },
      setup(ctx) {
        K.hexfield(ctx, { calm: "none", density: 0.22, seed: 23 });
        const tk = ctx.$$(".lp-svg .tk");
        ctx.loop((now) => {
          const s = Math.max(0, now - t0), cycle = Math.floor(s / T), d = (s - cycle * T) * SPEED, last = cycle % 3 === 2;
          tk.forEach((c, i) => {
            const R = last ? done[i] : again[i], p = R.at(Math.min(d, R.L));
            c.setAttribute("cx", p[0].toFixed(1)); c.setAttribute("cy", p[1].toFixed(1));
            c.setAttribute("opacity", (now < t0 ? 0 : K.clamp(d / 40) * K.clamp((R.L + 60 - d) / 60)).toFixed(2));
          });
        });
      },
      onStep(k, ctx) { ctx.$(".lp").dataset.s = Math.max(0, k); },
    };
  });
})();
