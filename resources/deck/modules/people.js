// Module "people": a honeycomb of portraits with names, and a count of people and institutions.
//
//   DAIR3.use("people", { id, section, kicker, title, noun: "instructors", notes,
//     people: [{ name, org, role, img }] })
//
// Module "stories": people in rows, each with what they did. One step for each row.
//   DAIR3.use("stories", { id, section, kicker, title, notes, rows: [{ names, org, imgs: [..], text }] })
"use strict";
(() => {
  DAIR3.css(`
  .ppl-area { left: 100px; right: 80px; display: flex; flex-direction: column; }
  .ppl-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px 20px; }
  .ppl { display: flex; align-items: center; gap: 20px; min-width: 0; }
  .ppl-pic { position: relative; flex: 0 0 122px; height: 137px; }
  .ppl-pic::before { content: ""; position: absolute; inset: 0; background: var(--acc); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .ppl-pic.lead::before { background: var(--maize); }
  .ppl-pic img, .ppl-pic .ini { position: absolute; inset: 5px; width: calc(100% - 10px); height: calc(100% - 10px); object-fit: cover; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); background: var(--navy-2); }
  .ppl-name { font: 600 30px/1.08 var(--sans); letter-spacing: -0.01em; }
  .ppl-org { font: 400 22px/1.2 var(--sans); color: var(--acc); margin-top: 6px; }
  .ppl-role { font: 500 16px/1 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 9px; color: var(--fg2); }
  .ppl-sum { position: absolute; right: 112px; top: 96px; text-align: right; display: flex; gap: 46px; }
  .ppl-sum div { font: 500 19px/1.2 var(--mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--fg2); }
  .ppl-sum b { display: block; font: 600 84px/0.95 var(--sans); font-stretch: 88%; letter-spacing: -0.03em; color: var(--fg); font-variant-numeric: tabular-nums; }
  .ppl-orgs { margin: auto 12px 0; padding-top: 18px; border-top: 2px solid var(--line); display: flex; gap: 14px 38px; flex-wrap: wrap; font: 400 23px/1.2 var(--sans); color: var(--fg2); }
  .ppl-orgs b { font: 600 23px/1.2 var(--sans); color: var(--acc); margin-right: 8px; font-variant-numeric: tabular-nums; }

  .sty { }
  .sty-row { display: grid; grid-template-columns: 250px 560px 1fr; gap: 40px; align-items: center; padding: 28px 0; border-top: 2px solid var(--line); }
  .sty-row:first-child { border-top: 0; padding-top: 0; }
  .sty-pics { display: flex; gap: 8px; height: 170px; }
  .sty-pics img { height: 100%; flex: 1 1 0; min-width: 0; object-fit: cover; object-position: 50% 20%; }
  .sty-name { font: 600 40px/1.08 var(--sans); letter-spacing: -0.012em; }
  .sty-org { font: 500 24px/1.2 var(--sans); color: var(--acc); margin-top: 10px; }
  .sty-text { font: 400 33px/1.28 var(--sans); text-wrap: pretty; }
  .sty-text em { font-style: normal; font-weight: 600; color: var(--acc); }
  `);

  DAIR3.module("people", (o, K) => {
    const orgs = new Map();
    o.people.forEach((p) => orgs.set(p.org, (orgs.get(p.org) || 0) + 1));
    const ranked = [...orgs].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const ini = (n) => n.split(/\s+/).map((w) => w[0]).filter((c) => /[A-Z]/.test(c)).slice(0, 2).join("");
    return {
      id: o.id, title: o.title.replace(/\*/g, ""), section: o.section, notes: o.notes,
      html: () => `<div class="pad">
        <p class="kicker" data-at="0" data-fx="rise">${K.esc(o.kicker || "")}</p>
        <h1 class="t" data-at="0" data-fx="rise" style="--d:.1s;max-width:1100px">${K.md(o.title)}</h1></div>
        <div class="ppl-sum" data-at="0" data-fx="fade" style="--d:1.3s"><div><b data-n="${o.people.length}">${o.people.length}</b>${K.esc(o.noun || "people")}</div><div><b data-n="${ranked.length}">${ranked.length}</b>institutions</div></div>
        <div class="area ppl-area"><div class="ppl-grid">${o.people.map((p, i) => `<div class="ppl" data-at="0" data-fx="pop" style="--d:${(0.3 + ((i % 4) + Math.floor(i / 4)) * 0.09).toFixed(2)}s">
          <div class="ppl-pic${p.role ? " lead" : ""}">${p.img && K.asset(p.img) ? `<img alt="" src="${K.asset(p.img)}">` : `<div class="ini">${ini(p.name)}</div>`}</div>
          <div><div class="ppl-name">${p.name.length > 15 ? K.esc(p.name).replace(/ ([^ ]+)$/, "<br>$1") : K.esc(p.name)}</div><div class="ppl-org">${K.esc(p.org)}</div>${p.role ? `<div class="ppl-role">${K.esc(p.role)}</div>` : ""}</div></div>`).join("")}</div>
        <div class="ppl-orgs" data-at="0" data-fx="fade" style="--d:1.6s">${ranked.map(([n, c]) => `<span><b>${c}</b>${K.esc(n)}</span>`).join("")}</div></div>`,
      onStep(k, ctx) { if (k >= 0) ctx.$$(".ppl-sum b").forEach((b) => K.count(b, +b.dataset.n, { dur: 1.1, delay: 1.3, instant: ctx.instant })); },
    };
  });

  DAIR3.module("stories", (o, K) => ({
    id: o.id, title: o.title.replace(/\*/g, ""), section: o.section, notes: o.notes,
    html: () => `<div class="pad">
      <p class="kicker" data-at="0" data-fx="rise">${K.esc(o.kicker || "")}</p>
      <h1 class="t" data-at="0" data-fx="rise" style="--d:.1s">${K.md(o.title)}</h1></div>
      <div class="area sty">${o.rows.map((r, i) => `<div class="sty-row" data-at="${i}" data-fx="rise" style="--d:${i ? 0 : 0.35}s">
        <div class="sty-pics">${r.imgs.map((n) => `<img alt="" src="${K.asset(n)}">`).join("")}</div>
        <div><div class="sty-name">${K.esc(r.names)}</div><div class="sty-org">${K.esc(r.org)}</div></div>
        <div class="sty-text">${K.md(r.text)}</div></div>`).join("")}</div>`,
  }));
})();
