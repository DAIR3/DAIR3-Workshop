// Modules for the work of trainees.
//
//   "highlight"  one project: who, the question, what the training changed, and a count that narrows in stages.
//                One square is one item of the first count; at each later stage the squares that remain stay lit.
//                { id, section, kicker, title, people: [{ name, img }], org, questionLabel, question,
//                  helpHead, help: [..], funnel: [{ n, label }, ...], close, notes }
//                Steps: 0 who and the question, 1 the help, then one for each stage of the funnel, then the closing band.
//                With once: true the slide has one step: everything arrives together and the count runs to its last stage.
//   "samples"    projects side by side, one step each
//                { id, section, kicker, title, cols: [{ cap, num, head, text, name, org, img }], close, once, notes }
//                num is a count for the column, drawn large beside its cap; close is a band under the columns;
//                with once: true the columns arrive together, in one step
"use strict";
(() => {
  DAIR3.css(`
  .hl { display: grid; grid-template-columns: 470px 1fr; grid-template-rows: 1fr auto; gap: 22px 80px; }
  .hl-pics { display: flex; gap: 16px; }
  .hl-pic { flex: 1 1 0; min-width: 0; }
  .hl-pic img { display: block; width: 100%; height: 226px; object-fit: cover; object-position: 50% 22%; }
  .hl-pic b { display: block; font: 600 28px/1.1 var(--sans); letter-spacing: -0.008em; margin-top: 12px; }
  .hl-org { font: 400 24px/1.2 var(--sans); color: var(--acc); margin: 6px 0 0; }
  .hl-ql { margin: 26px 0 8px; }
  .hl-q { font: 400 italic 29px/1.24 var(--serif); margin: 0; text-wrap: pretty; }
  .hl-r { display: flex; flex-direction: column; min-width: 0; }
  .hl-r h3 { font: 600 40px/1.1 var(--sans); letter-spacing: -0.014em; color: var(--acc); margin: 0 0 16px; }
  .hl-help { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
  .hl-help li { position: relative; padding-left: 38px; font: 400 30px/1.28 var(--sans); text-wrap: pretty; }
  .hl-help li::before { content: ""; position: absolute; left: 0; top: 9px; width: 19px; height: 22px; background: var(--acc); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .hl-sieve { margin-top: auto; height: 112px; }
  .hl-nums { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; margin-top: 14px; }
  .hl-num { position: relative; }
  .hl-num b { display: block; font: 600 96px/0.9 var(--sans); font-stretch: 88%; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; color: var(--acc); }
  .hl-num:last-child b { color: var(--ink); }
  .hl-num span { display: block; font: 600 24px/1.15 var(--sans); color: var(--fg2); margin-top: 8px; }
  .hl-num > i { position: absolute; right: 44px; top: 26px; width: 64px; height: 32px; color: var(--fg2); font-style: normal; }
  .hl-num > i svg { display: block; width: 100%; height: 100%; }
  .hl .band { grid-column: 1 / -1; }
  .hl .band h3 { font-size: 34px; }

  .smp { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 36px; }
  .smp-col { display: flex; flex-direction: column; box-sizing: border-box; padding: 34px 40px 38px; border-top: 6px solid var(--acc); background: var(--card); box-shadow: 0 18px 40px -30px rgba(10, 37, 64, 0.4); }
  .smp-col:nth-child(2) { border-top-color: var(--maize); } .smp-col:nth-child(3) { border-top-color: var(--navy); }
  .smp-col h3 { font: 600 60px/1.04 var(--sans); letter-spacing: -0.02em; margin: 26px 0 26px; text-wrap: balance; }
  .smp-col p { font: 400 36px/1.3 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .smp-col p em { font-style: normal; font-weight: 600; color: var(--fg); }
  .smp-who { margin-top: auto; padding-top: 26px; display: flex; align-items: center; gap: 22px; }
  .smp-who img { flex: none; width: 124px; height: 140px; object-fit: cover; object-position: 50% 20%; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .smp-who b { display: block; font: 600 32px/1.1 var(--sans); letter-spacing: -0.008em; }
  .smp-who span { display: block; font: 400 24px/1.2 var(--sans); color: var(--acc); margin-top: 6px; }
  .smp-a { display: flex; flex-direction: column; }
  .smp-a .smp { flex: 1; min-height: 0; }
  .smp-a .band { margin-top: 22px; padding-top: 20px; padding-bottom: 22px; }
  .smp-n { display: flex; align-items: flex-end; gap: 22px; margin: -4px 0 22px; }
  .smp-n .num { font-size: 132px; color: var(--acc); margin-left: -4px; }
  .smp-n .cap { padding-bottom: 12px; font-size: 22px; color: var(--fg); }
  .smp-col.n:nth-child(2) { border-top-color: var(--coral); }
  .smp-col:nth-child(2) .smp-n .num { color: var(--coral); } .smp-col:nth-child(3) .smp-n .num { color: var(--navy); }
  .smp-col.n p { font-size: 31px; line-height: 1.28; color: var(--fg); }
  .smp-col.n .smp-who img { width: 106px; height: 120px; }
  `);

  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });

  DAIR3.module("highlight", (o, K) => {
    const once = !!o.once;
    const F = o.funnel, N = F[0].n, first = once ? 0 : 2, last = once ? 0 : first + F.length; // the funnel takes steps first .. last - 1; the band is at step last
    const at = (k) => (once ? 0 : k);
    const SW = 1146, SH = 112, ROWS = 15, COLS = Math.ceil(N / ROWS), PX = SW / COLS, PY = SH / ROWS, Q = Math.min(PX, PY) - 2.2;
    // colors of a square: not counted yet, counted, left behind, faintly lit, kept at the last stage. Read from the palette in use.
    const OFF = "OFF", LIT = "LIT", OUT = "OUT", DIM = "DIM", KEPT = "KEPT";
    const shades = () => ({ OFF: [...K.rgb("paper"), 0], LIT: [...K.rgb("teal"), 1], OUT: [...K.rgb("rule"), 1], DIM: [...K.rgb("teal"), 0.4], KEPT: [...K.rgb("navy"), 1] });
    // the look of square i at stage s. Stage 0 is before the funnel; stage j shows the j-th count.
    // At the last stage the squares that remain turn dark, and those that reached the stage before it stay faintly lit.
    const look = (i, s) => {
      if (s <= 0) return OFF;
      const end = s === F.length && s > 1;
      if (i < F[s - 1].n) return end ? KEPT : LIT;
      return end && i < F[s - 2].n ? DIM : OUT;
    };
    let from = 0, to = 0, t0 = 0, settled = false, sv = null;
    const stageOf = (k) => (once ? (k >= 0 ? F.length : 0) : K.clamp(k - first + 1, 0, F.length));
    const draw = (ctx) => {
      if (!sv || !sv.cv.width || (settled && !sv.dirty)) return;
      sv.dirty = false;
      const g = sv.g, tau = ctx.instant ? 99 : (performance.now() - t0) / 1000, SH_ = shades();
      g.clearRect(0, 0, SW, SH);
      // a wave: the first count fills from the left; each later stage empties from the right, down to what remains
      const keep = to > 0 ? F[to - 1].n : 0, cut = Math.floor(keep / ROWS), span = Math.max(1, (from > 0 ? Math.ceil(F[from - 1].n / ROWS) : COLS) - cut);
      let moving = false;
      for (let i = 0; i < N; i++) {
        const col = Math.floor(i / ROWS), row = i % ROWS;
        const ka = look(i, from), kb = look(i, to), a = SH_[ka], b = SH_[kb];
        const delay = to >= from ? (from === 0 ? (col / COLS) * 0.9 : K.clamp(1 - (col - cut) / span) * 0.8) : 0;
        const p = ka === kb ? 1 : K.ease.io3(K.clamp((tau - delay) / 0.45));
        if (p < 1) moving = true;
        const al = K.lerp(a[3], b[3], p);
        if (al < 0.01) continue;
        g.fillStyle = `rgba(${Math.round(K.lerp(a[0], b[0], p))},${Math.round(K.lerp(a[1], b[1], p))},${Math.round(K.lerp(a[2], b[2], p))},${al.toFixed(3)})`;
        g.fillRect(col * PX, row * PY, Q, Q);
      }
      settled = !moving;
    };
    return {
      ...meta(o), steps: once ? 1 : last + (o.close ? 1 : 0),
      html: () => `${K.head(o, K)}
        <div class="area hl">
          <div><div class="hl-pics">${o.people.map((p, i) => `<div class="hl-pic" data-at="0" data-fx="rise" style="--d:${0.35 + i * 0.15}s"><img alt="" src="${K.asset(p.img)}"><b>${K.esc(p.name)}</b></div>`).join("")}</div>
            <p class="hl-org" data-at="0" data-fx="fade" style="--d:.8s">${K.esc(o.org || "")}</p>
            <div class="cap hl-ql" data-at="0" data-fx="fade" style="--d:1s">${K.esc(o.questionLabel || "")}</div>
            <p class="hl-q" data-at="0" data-fx="rise" style="--d:1s">${K.md(o.question)}</p></div>
          <div class="hl-r">
            <h3 data-at="${at(1)}" data-fx="rise"${once ? ' style="--d:.4s"' : ""}>${K.md(o.helpHead)}</h3>
            <ul class="hl-help">${o.help.map((h, i) => `<li data-at="${at(1)}" data-fx="rise" style="--d:${(once ? 0.5 + i * 0.15 : 0.25 + i * 0.5).toFixed(2)}s">${K.md(h)}</li>`).join("")}</ul>
            <div class="hl-sieve"></div>
            <div class="hl-nums">${F.map((f, i) => `<div class="hl-num" data-at="${at(first + i)}" data-fx="rise"${once ? ` style="--d:${(0.6 + i * 0.12).toFixed(2)}s"` : ""}><b data-n="${f.n}">${f.n.toLocaleString("en-US")}</b><span>${K.md(f.label)}</span>${i < F.length - 1 ? `<i data-at="${at(first + i + 1)}" data-fx="left"${once ? ` style="--d:${(0.7 + i * 0.12).toFixed(2)}s"` : ""}>${K.icon.arrow}</i>` : ""}</div>`).join("")}</div>
          </div>
          ${o.close ? `<div class="band" data-at="${last}" data-fx="wipe"${once ? ' style="--d:.9s"' : ""}><h3>${K.md(o.close)}</h3></div>` : ""}
        </div>`,
      setup(ctx) {
        sv = K.boxCanvas(ctx.$(".hl-sieve"), SW, SH);
        ctx.loop((t, c) => draw(c));
      },
      onStep(k, ctx) {
        to = stageOf(k);
        from = ctx.instant ? to : stageOf(Math.max(ctx.prev, 0));
        if (ctx.prev < 0) from = ctx.instant ? to : 0;
        t0 = performance.now();
        settled = false;
        ctx.$$(".hl-num b").forEach((e, i) => K.count(e, +e.dataset.n, { dur: 1.1, delay: 0.1, instant: ctx.instant || !(once ? k === 0 && ctx.prev < 0 : k === first + i && ctx.prev < k) }));
        if (ctx.instant) draw(ctx);
      },
    };
  });

  DAIR3.module("samples", (o, K) => {
    const col = (c, i) => `<div class="smp-col${c.num != null ? " n" : ""}" data-at="${o.once ? 0 : i}" data-fx="rise" style="--d:${o.once ? (0.3 + i * 0.14).toFixed(2) : i ? 0 : 0.35}s">
        ${c.num != null ? `<div class="smp-n"><div class="num" data-n="${c.num}">${c.num}</div><span class="cap">${K.esc(c.cap)}</span></div>` : `<span class="cap" style="color:var(--acc)">${K.esc(c.cap)}</span>`}
        ${c.head ? `<h3>${K.md(c.head)}</h3>` : ""}<p>${K.md(c.text)}</p>
        <div class="smp-who">${c.img && K.asset(c.img) ? `<img alt="" src="${K.asset(c.img)}">` : ""}<div><b>${K.esc(c.name)}</b><span>${K.md(c.org)}</span></div></div></div>`;
    const closeAt = o.once ? 0 : o.cols.length - 1;
    return {
      ...meta(o), steps: o.once ? 1 : o.cols.length,
      html: () => `${K.head(o, K)}
      ${o.close ? `<div class="area smp-a"><div class="smp">${o.cols.map(col).join("")}</div><div class="band" data-at="${closeAt}" data-fx="wipe" style="--d:${o.once ? 0.8 : 0.3}s"><h3>${K.md(o.close)}</h3></div></div>` : `<div class="area smp">${o.cols.map(col).join("")}</div>`}`,
      onStep(k, ctx) {
        ctx.$$(".smp-n [data-n]").forEach((e) => { const at = +e.closest("[data-at]").dataset.at; if (k >= at) K.count(e, +e.dataset.n, { dur: 1, delay: o.once ? 0.3 : 0, instant: ctx.instant || ctx.prev >= at }); });
      },
    };
  });
})();
