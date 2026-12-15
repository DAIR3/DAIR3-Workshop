// Tables and tiles.
//
//   "matrix"  rows of a table: an optional label on a navy block, then one or more cells
//             { id, section, kicker, title, qr, heads: [..] (one for the label column if the rows have labels, then one for each cell),
//               size: 29 (the type size of the cells), labelWidth: 480, cols: "1fr 1fr" (the widths of the cells), tones: ["quiet", "strong"] (one for each column of cells),
//               link: true (two cells with an arrow between them),
//               rows: [{ over, label, sub, tag, mark, at, grow,
//                        cells: [ "text" | { tag, text, items: [[name, text]], chips: [..] } | null ] }],
//               close: "a closing band", closeAt, source, notes }
//             A row arrives at step `at` (default 0). `mark: true` sets a row apart in maize. `grow` is its share of the height.
//   "tiles"   numbered tiles in a grid, for a list of invitations or of questions
//             { id, section, kicker, title, ground, qr, cols: 2,
//               items: [{ head, text, link }], foot: { cap, words: [..] }, contact: [[label, value]], notes }
"use strict";
(() => {
  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes, ground: o.ground });

  DAIR3.css(`
  .mx { display: flex; flex-direction: column; }
  .mx-head, .mx-row { display: grid; grid-template-columns: var(--mxc); gap: 0 16px; }
  .mx-head { margin: 0 0 14px; }
  .mx-head .cap { padding-left: 34px; white-space: nowrap; }
  .mx-rows { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 14px; }
  .mx-row { flex: 1 1 0; min-height: 0; }
  .mx-l { position: relative; box-sizing: border-box; padding: 14px 30px 16px 34px; background: var(--navy); color: var(--light); display: flex; flex-direction: column; justify-content: center; }
  .mx-l .cap { color: var(--maize); margin: 0 0 10px; }
  .mx-l h3 { font: 600 36px/1.1 var(--sans); letter-spacing: -0.014em; margin: 0; }
  .mx-l p { font: 400 24px/1.25 var(--sans); color: var(--mist); margin: 8px 0 0; }
  .mx-l .tag { position: absolute; right: 0; top: 0; font-size: 16px; padding: 7px 10px 6px; }
  .mx-c { position: relative; box-sizing: border-box; padding: 14px 34px 16px; background: var(--card); box-shadow: inset 6px 0 0 var(--teal), 0 16px 34px -30px rgba(10, 37, 64, 0.5); display: flex; flex-direction: column; justify-content: center; min-width: 0; }
  .mx-c p { font: 400 var(--mxf, 29px)/1.3 var(--sans); letter-spacing: -0.004em; margin: 0; }
  .mx-c p em { font-style: normal; font-weight: 600; color: var(--acc); }
  .mx-c.quiet { background: none; box-shadow: inset 0 0 0 2px var(--line); }
  .mx-c.quiet p { color: var(--fg2); }
  .mx-c.strong { background: var(--navy); color: var(--light); box-shadow: inset 8px 0 0 var(--teal-2); }
  .mx-c.strong p { font-weight: 500; }
  .mx-c.strong p em { color: var(--maize); }
  .mx-c .tag { align-self: flex-start; margin: 0 0 12px; }
  .mx-c dl { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 0 34px; margin: 12px 0 0; }
  .mx-c dt { font: 600 29px/1.15 var(--sans); letter-spacing: -0.01em; color: var(--ink); padding-top: 12px; border-top: 4px solid var(--maize); }
  .mx-c dd { font: 400 23px/1.3 var(--sans); color: var(--fg2); margin: 6px 0 0; }
  .mx-c ul { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 30px; }
  .mx-c li { position: relative; padding-left: 40px; font: 600 36px/1.1 var(--sans); letter-spacing: -0.014em; }
  .mx-c li::before { content: ""; position: absolute; left: 0; top: 6px; width: 24px; height: 28px; background: var(--maize); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .mx-row.mark .mx-c.quiet { background: var(--card); box-shadow: inset 0 0 0 3px var(--maize), 0 16px 34px -30px rgba(10, 37, 64, 0.5); padding-top: 28px; }
  .mx-row.mark .mx-c > .tag { position: absolute; left: 31px; top: -13px; margin: 0; }
  .mx-row.mark .mx-c.quiet p { color: var(--ink); font-weight: 500; }
  .mx-row.mark .mx-c.strong { box-shadow: inset 8px 0 0 var(--maize); }
  .mx-ar { display: grid; place-items: center; color: var(--teal); }
  .mx-row.mark .mx-ar { color: var(--coral); }
  .mx-ar svg { display: block; width: 44px; height: 24px; }
  .mx-close { margin-top: 18px; }

  .tl { display: flex; flex-direction: column; }
  .tl-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(var(--tlc, 2), 1fr); grid-auto-rows: 1fr; gap: 22px 28px; }
  .tl-i { box-sizing: border-box; padding: 22px 38px 26px 34px; display: grid; grid-template-columns: 64px 1fr; gap: 0 28px; align-items: center; background: var(--card); border-top: 5px solid var(--acc); box-shadow: 0 16px 34px -30px rgba(10, 37, 64, 0.5); }
  .g-navy .tl-i { border-top-color: var(--maize); box-shadow: none; }
  .tl-i > i { width: 64px; height: 73px; background: var(--navy); color: var(--maize); display: grid; place-items: center; font: 600 30px/1 var(--sans); font-style: normal; }
  .g-navy .tl-i > i { background: var(--maize); color: var(--navy); }
  .tl-i h3 { font: 600 40px/1.1 var(--sans); letter-spacing: -0.016em; margin: 0; }
  .tl-i p { font: 400 28px/1.3 var(--sans); color: var(--fg2); margin: 10px 0 0; }
  .tl-i .lk { display: block; font: 500 24px/1.2 var(--mono); color: var(--acc); margin-top: 12px; letter-spacing: 0.01em; text-decoration: none; }
  .g-navy .tl-i .lk { color: var(--maize); }
  .tl-foot { margin-top: 22px; box-sizing: border-box; padding: 22px 40px 26px; background: var(--navy); color: var(--light); display: flex; align-items: center; gap: 44px; }
  .tl-foot .cap { color: var(--maize); flex: none; max-width: 300px; line-height: 1.35; }
  .tl-foot ul { list-style: none; margin: 0; padding: 0; flex: 1; display: flex; justify-content: space-between; }
  .tl-foot li { position: relative; padding-left: 40px; font: 600 42px/1.1 var(--sans); letter-spacing: -0.016em; }
  .tl-foot li::before { content: ""; position: absolute; left: 0; top: 9px; width: 24px; height: 28px; background: var(--maize); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .tl-contact { margin-top: 30px; display: flex; gap: 44px; font: 400 24px/1 var(--mono); color: var(--fg2); letter-spacing: 0.03em; }
  .tl-contact b { color: var(--fg); font-weight: 500; }
  `);

  DAIR3.module("matrix", (o, K) => {
    const hasL = o.rows.some((r) => r.label), link = !!o.link, tones = o.tones || [];
    const n = Math.max(...o.rows.map((r) => r.cells.length));
    const tpl = (hasL ? (o.labelWidth || 480) + "px " : "") + (o.cols || (link ? "1fr 70px 1fr" : Array(n).fill("1fr").join(" ")));
    const last = Math.max(0, ...o.rows.map((r) => r.at || 0)), closeAt = o.close ? (o.closeAt ?? last) : 0;
    const seen = {};
    const cell = (c, j, at, d) => {
      if (c == null || c === "") return "<div></div>";
      const t = typeof c === "string" ? { text: c } : c;
      return `<div class="mx-c ${tones[j] || ""}" data-at="${at}" data-fx="${link && j ? "wipe" : "rise"}" style="--d:${d.toFixed(2)}s">
        ${t.tag ? `<span class="tag maize">${K.esc(t.tag)}</span>` : ""}${t.text ? `<p>${K.md(t.text)}</p>` : ""}
        ${t.items ? `<dl>${t.items.map(([a, b]) => `<div><dt>${K.md(a)}</dt><dd>${K.md(b)}</dd></div>`).join("")}</dl>` : ""}
        ${t.chips ? `<ul>${t.chips.map((x) => `<li>${K.md(x)}</li>`).join("")}</ul>` : ""}</div>`;
    };
    const row = (r) => {
      const at = r.at || 0, i = (seen[at] = (seen[at] || 0) + 1) - 1, d = (at ? 0 : 0.3) + i * 0.16;
      return `<div class="mx-row${r.mark ? " mark" : ""}" style="flex-grow:${r.grow || 1}">
        ${hasL ? `<div class="mx-l" data-at="${at}" data-fx="left" style="--d:${d.toFixed(2)}s">${r.tag ? `<span class="tag maize">${K.esc(r.tag)}</span>` : ""}${r.over ? `<div class="cap">${K.esc(r.over)}</div>` : ""}<h3>${K.md(r.label || "")}</h3>${r.sub ? `<p>${K.md(r.sub)}</p>` : ""}</div>` : ""}
        ${r.cells.map((c, j) => (link && j === 1 ? `<i class="mx-ar" data-at="${at}" data-fx="left" style="--d:${(d + 0.25).toFixed(2)}s">${K.icon.arrow}</i>` : "") + cell(c, j, at, d + (link ? j * 0.4 : 0.1 + j * 0.1))).join("")}</div>`;
    };
    return {
      ...meta(o), steps: Math.max(last, closeAt) + 1,
      html: () => `${K.head(o, K, 1696)}
        <div class="area mx" style="--mxc:${tpl}${o.size ? ";--mxf:" + o.size + "px" : ""}">
          ${o.heads ? `<div class="mx-head">${o.heads.map((h, j) => (link && j === 1 ? "<span></span>" : "") + `<div class="cap" data-at="0" data-fx="fade" style="--d:.2s">${K.esc(h || "")}</div>`).join("")}</div>` : ""}
          <div class="mx-rows">${o.rows.map(row).join("")}</div>
          ${o.close ? `<div class="band mx-close" data-at="${closeAt}" data-fx="wipe" style="--d:${closeAt ? 0 : (0.5 + o.rows.length * 0.16).toFixed(2)}s"><h3>${K.md(o.close)}</h3></div>` : ""}
        </div>
        ${o.source ? `<div class="src" data-at="0" data-fx="fade" style="--d:1s">${K.esc(o.source)}</div>` : ""}`,
    };
  });

  DAIR3.module("tiles", (o, K) => ({
    ...meta(o), steps: 1,
    html: () => `${K.head(o, K, 1696)}
      <div class="area tl" style="--tlc:${o.cols || 2}">
        <div class="tl-grid">${o.items.map((t, i) => `<div class="tl-i" data-at="0" data-fx="rise" style="--d:${(0.3 + i * 0.12).toFixed(2)}s"><i class="hex">${i + 1}</i><div><h3>${K.md(t.head)}</h3>${t.text ? `<p>${K.md(t.text)}</p>` : ""}${t.link ? `<a class="lk" href="${K.esc(t.link)}" target="_blank" rel="noopener">${K.esc(t.link.replace(/^https?:\/\//, ""))}</a>` : ""}</div></div>`).join("")}</div>
        ${o.foot ? `<div class="tl-foot" data-at="0" data-fx="wipe" style="--d:${(0.5 + o.items.length * 0.12).toFixed(2)}s"><div class="cap">${K.md(o.foot.cap || "")}</div><ul>${o.foot.words.map((w) => `<li>${K.md(w)}</li>`).join("")}</ul></div>` : ""}
        ${o.contact ? `<div class="tl-contact" data-at="0" data-fx="fade" style="--d:1s">${o.contact.map(([a, b]) => `<span>${K.esc(a)} <b>${K.esc(b)}</b></span>`).join("")}</div>` : ""}
      </div>`,
    setup(ctx) { if (o.ground === "navy") K.hexfield(ctx, { calm: "center", density: 0.6, seed: o.seed || 17 }); },
  }));
})();
