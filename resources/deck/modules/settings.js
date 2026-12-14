// Module "settings": the choices a viewer can make while the deck runs, on one slide. Put it last.
//
//   DAIR3.use("settings", { id, section, kicker, title, notes,
//     vision: { head, text },     // the palettes for color vision (the same choice as the eye at the top right)
//     motion: { head, text, on: [name, gloss], off: [name, gloss] },
//     foot })                     // a line at the bottom, for the address options
//
// The slide reads and writes DAIR3.settings, so it always shows what is in force, however it was set.
"use strict";
(() => {
  DAIR3.css(`
  .cfg { display: grid; grid-template-columns: 1fr; gap: 54px; align-content: start; }
  .cfg-h { display: flex; align-items: baseline; gap: 28px; margin: 0 0 24px; }
  .cfg-h b { font: 500 22px/1 var(--mono); letter-spacing: 0.14em; text-transform: uppercase; color: var(--acc); white-space: nowrap; }
  .cfg-h span { font: 400 29px/1.25 var(--sans); color: var(--fg2); }
  .cfg-row { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 22px; }
  .cfg-row.two { grid-auto-columns: 413px; justify-content: start; }
  .cfg-opt { all: unset; cursor: pointer; position: relative; box-sizing: border-box; display: block; padding: 32px 32px 34px; background: var(--card); box-shadow: inset 0 0 0 2px var(--line); transition: box-shadow 0.25s ease, background 0.25s ease; }
  .cfg-opt:hover { box-shadow: inset 0 0 0 2px var(--slate); }
  .cfg-opt:focus-visible { outline: 3px solid var(--maize); outline-offset: 3px; }
  .cfg-opt[aria-checked="true"] { box-shadow: inset 0 0 0 5px var(--navy); }
  .cfg-opt b { display: block; font: 600 42px/1.1 var(--sans); letter-spacing: -0.012em; color: var(--ink); }
  .cfg-opt small { display: block; margin-top: 8px; padding-right: 62px; font: 400 27px/1.25 var(--sans); color: var(--slate); }
  .cfg-sw { display: flex; gap: 8px; margin: 0 0 26px; }
  .cfg-sw i { width: 50px; height: 58px; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  /* the mark of the choice in force: a navy hexagon with a check */
  .cfg-opt u { position: absolute; right: 26px; bottom: 28px; width: 44px; height: 51px; background: var(--navy); color: var(--maize); display: grid; place-items: center; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); opacity: 0; transform: scale(0.4); transition: opacity 0.25s ease, transform 0.4s var(--e-back); }
  .cfg-opt u svg { width: 22px; height: 22px; }
  .cfg-opt[aria-checked="true"] u { opacity: 1; transform: none; }
  `);

  DAIR3.module("settings", (o, K) => {
    const V = K.settings.visions, M = o.motion || {};
    const on = M.on || ["Full motion", "Steps animate, the same on every device."], off = M.off || ["Still", "Every step appears complete, at once."];
    return {
      id: o.id || "settings", title: (o.title || "Settings").replace(/[*^]/g, ""), section: o.section || "Settings", notes: o.notes, steps: 1, wipe: false,
      html: () => `${K.head({ kicker: o.kicker || "This deck", title: o.title || "Settings" }, K)}
        <div class="area cfg">
          <div data-at="0" data-fx="rise" style="--d:.3s">
            <p class="cfg-h"><b>${K.esc((o.vision && o.vision.head) || "Color vision")}</b><span>${K.md((o.vision && o.vision.text) || "")}</span></p>
            <div class="cfg-row" role="radiogroup" aria-label="Palette for color vision">${V.map((v) => `<button class="cfg-opt" role="radio" data-set="vision" data-v="${v.id}" data-cv="${v.id}"><div class="cfg-sw">${K.settings.swatches()}</div><b>${K.esc(v.name)}</b><small>${K.esc(v.gloss)}</small><u>${K.icon.check}</u></button>`).join("")}</div>
          </div>
          <div data-at="0" data-fx="rise" style="--d:.55s">
            <p class="cfg-h"><b>${K.esc(M.head || "Motion")}</b><span>${K.md(M.text || "")}</span></p>
            <div class="cfg-row two" role="radiogroup" aria-label="Motion">${[["0", on], ["1", off]].map(([v, [name, gloss]]) => `<button class="cfg-opt" role="radio" data-set="calm" data-v="${v}"><b>${K.esc(name)}</b><small>${K.esc(gloss)}</small><u>${K.icon.check}</u></button>`).join("")}</div>
          </div>
        </div>
        ${o.foot ? `<div class="src" data-at="0" data-fx="fade" style="--d:.9s">${K.esc(o.foot)}</div>` : ""}`,
      setup(ctx) {
        const S = K.settings;
        const draw = () => ctx.$$(".cfg-opt").forEach((b) => b.setAttribute("aria-checked", b.dataset.set === "vision" ? b.dataset.v === S.vision : (b.dataset.v === "1") === S.calm));
        ctx.$$(".cfg-opt").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); if (b.dataset.set === "vision") S.setVision(b.dataset.v); else S.setCalm(b.dataset.v === "1"); }));
        S.onChange(draw);
        draw();
      },
    };
  });
})();
