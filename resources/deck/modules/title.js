// Module "title": the opening slide. The long name spells the mark: its initials light up, and the three R's become the cube.
//
//   DAIR3.use("title", { id, kicker, by, award, photo, notes,
//     qr: "https://..." | { url, label },   // optional: a QR code at the bottom left, under the award line
//     slides: { url, text },                // optional: a card at the top right, under the eye, with a QR code to the deck
//                                           // itself and a legend; [eye] in the text is drawn as the icon of the eye
//     name: [["D","ata and "],["A","I "],["I","ntensive "],["R","esearch"], ...]  // optional; the DAIR3 name by default
//   })
//
// Module "section": a plain divider on the hexagon ground.
//   DAIR3.use("section", { id, section, kicker, title, lead, notes })
"use strict";
(() => {
  DAIR3.css(`
  .ttl { position: absolute; left: 112px; top: 150px; width: 900px; }
  .ttl .seq { opacity: 1; transform: none; }
  .ttl-mark { font: 600 250px/0.86 var(--sans); letter-spacing: -0.035em; margin: 36px 0 34px -10px; color: var(--light); white-space: nowrap; }
  .ttl-mark span { display: inline-block; opacity: 0; transform: translateY(40px); transition: opacity 0.6s var(--e), transform 0.8s var(--e); }
  .ttl-mark sup { display: inline-block; font-size: 0.5em; line-height: 0; vertical-align: 0.74em; margin-left: 0.04em; color: var(--maize); opacity: 0; transform: scale(0.2) rotate(-40deg); transition: opacity 0.4s var(--e), transform 0.9s var(--e-back); }
  .on > .ttl-mark span { opacity: 1; transform: none; }
  .on > .ttl-mark span:nth-child(1) { transition-delay: 0.9s; } .on > .ttl-mark span:nth-child(2) { transition-delay: 1.15s; }
  .on > .ttl-mark span:nth-child(3) { transition-delay: 1.4s; } .on > .ttl-mark span:nth-child(4) { transition-delay: 1.65s; }
  .on > .ttl-mark sup { opacity: 1; transform: none; transition-delay: 2.9s; }
  .ttl-name { font: 500 52px/1.14 var(--sans); letter-spacing: -0.012em; margin: 0; max-width: 860px; color: var(--light); opacity: 0; transform: translateY(24px); transition: opacity 0.7s var(--e) 0.25s, transform 0.8s var(--e) 0.25s; }
  .on > .ttl-name { opacity: 1; transform: none; }
  .ttl-name b { font-weight: 600; transition: color 0.45s ease; }
  .on > .ttl-name b { color: var(--maize); }
  .on > .ttl-name b:nth-of-type(1) { transition-delay: 0.9s; } .on > .ttl-name b:nth-of-type(2) { transition-delay: 1.15s; }
  .on > .ttl-name b:nth-of-type(3) { transition-delay: 1.4s; } .on > .ttl-name b:nth-of-type(4) { transition-delay: 1.65s; }
  .on > .ttl-name b:nth-of-type(5) { transition-delay: 2.2s; } .on > .ttl-name b:nth-of-type(6) { transition-delay: 2.42s; }
  .ttl .rule { width: 96px; margin: 54px 0 30px; background: var(--maize); transform: scaleX(0); transform-origin: 0 50%; transition: transform 0.8s var(--e) 3.1s; }
  .on > .rule { transform: none; }
  .ttl-by { font: 600 36px/1.2 var(--sans); margin: 0 0 10px; } .ttl-award { font: 400 22px/1.3 var(--mono); letter-spacing: 0.04em; color: var(--mist); margin: 0; }
  .ttl-by, .ttl-award { opacity: 0; transition: opacity 0.8s ease 3.3s; } .on > .ttl-by, .on > .ttl-award { opacity: 1; }
  .ttl-photo { position: absolute; top: 0; bottom: 0; right: 0; left: calc(var(--ox, 0px) + 1050px * var(--s, 1)); clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); transition: clip-path 1.5s var(--e-io) 0.2s; opacity: 1 !important; }
  .ttl-photo.on { clip-path: polygon(22% 0, 100% 0, 100% 100%, 0 100%); }
  .ttl-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; transform: scale(1.08); transition: transform 7s ease-out 0.2s; }
  .ttl-photo.on img { transform: none; }
  .ttl-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, rgba(10, 37, 64, 0.75) 0%, rgba(10, 37, 64, 0.12) 38%, rgba(10, 37, 64, 0) 60%), linear-gradient(0deg, rgba(10, 37, 64, 0.5), rgba(10, 37, 64, 0) 30%); }
  .ttl-edge { position: absolute; top: 0; bottom: 0; left: calc(var(--ox, 0px) + 1050px * var(--s, 1)); width: calc(100% - var(--ox, 0px) - 1050px * var(--s, 1)); pointer-events: none; opacity: 0; transition: opacity 1s ease 1.4s; }
  .ttl-edge.on { opacity: 1; }
  .ttl-qr { position: absolute; left: 112px; bottom: 84px; }
  .ttl-qr .qrc { position: static; --d: 3.6s !important; }
  .ttl-get { position: absolute; right: 26px; top: 84px; box-sizing: border-box; padding: 20px 20px 18px; background: rgba(10, 37, 64, 0.92); color: var(--light); border-top: 5px solid var(--maize); --d: 3.6s; }
  .ttl-get .qrc { position: static; display: block; opacity: 1; transition: none; }
  .ttl-get p { font: 400 20px/1.34 var(--sans); margin: 16px 0 0; color: var(--light); text-wrap: pretty; }
  .ttl-get p b { display: block; font-weight: 600; color: var(--maize); margin-bottom: 6px; }
  .ttl-eye { display: inline-block; box-sizing: border-box; width: 1.5em; height: 1.5em; padding: 0.24em; margin: 0 0.06em; vertical-align: -0.4em; border-radius: 50%; background: rgba(250, 248, 243, 0.18); color: var(--maize); }
  .ttl-eye svg { display: block; width: 100%; height: 100%; }
  .ttl-edge i { position: absolute; left: 0; top: 0; width: 22%; height: 100%; background: linear-gradient(to bottom right, transparent calc(50% - 2.5px), var(--maize) calc(50% - 2.5px), var(--maize) calc(50% + 2.5px), transparent calc(50% + 2.5px)); transform: scaleX(-1); }

  .sect { position: absolute; left: 112px; top: 330px; width: 1500px; }
  .sect h1 { font: 600 112px/1 var(--sans); letter-spacing: -0.03em; margin: 0; text-wrap: balance; }
  .sect h1 em { font-style: normal; color: var(--maize); }
  .sect .lead { color: var(--mist); }
  `);

  const NAME = [["D", "ata and "], ["A", "I "], ["I", "ntensive "], ["R", "esearch with "], ["R", "igor and "], ["R", "eproducibility"]];

  // the card of o.slides: the side of its QR code, and its legend, whose first sentence is set as a heading
  const GET = 240;
  const legend = (t) => { const K = DAIR3.kit, i = t.indexOf(". "); return (i > 0 ? `<b>${K.esc(t.slice(0, i + 1))}</b>${K.esc(t.slice(i + 2))}` : K.esc(t)).replace("[eye]", `<i class="ttl-eye">${K.icon.eye}</i>`); };

  DAIR3.module("title", (o, K) => ({
    id: o.id || "title", title: o.title || "Title", section: o.section || "Opening", ground: "navy", foot: false, rail: false, notes: o.notes,
    html: () => `
      ${o.photo ? `<!-- moved to the bleed layer in setup --><div class="ttl-photo" data-at="0"><img alt="" src="${K.asset(o.photo)}"></div><div class="ttl-edge" data-at="0"><i></i></div>` : ""}
      <div class="ttl"><div class="seq" data-at="0">
        <p class="kicker">${K.esc(o.kicker || "")}</p>
        <div class="ttl-mark" aria-label="DAIR 3"><span>D</span><span>A</span><span>I</span><span>R</span><sup>3</sup></div>
        <p class="ttl-name">${(o.name || NAME).map(([a, b]) => `<b>${K.esc(a)}</b>${K.esc(b)}`).join("")}</p>
        <hr class="rule">
        <p class="ttl-by">${K.md(o.by || "")}</p>
        <p class="ttl-award">${K.esc(o.award || "")}</p>
      </div></div>
      ${o.qr ? `<div class="ttl-qr">${K.qrTile(o.qr, 168)}</div>` : ""}
      ${o.slides ? `<div class="ttl-get" data-at="0" data-fx="fade" style="width:${GET + 40}px">${K.qrTile({ url: o.slides.url, label: "" }, GET)}<p>${legend(o.slides.text)}</p></div>` : ""}`,
    setup(ctx) {
      K.hexfield(ctx, { calm: "none", density: 0.8 });
      // the photograph bleeds to the edge of the window, so it lives in the layer behind the frame
      ctx.$$(".ttl-photo, .ttl-edge").forEach((e) => ctx.bg.appendChild(e));
    },
  }));

  DAIR3.module("section", (o, K) => ({
    id: o.id, title: o.title.replace(/\*/g, ""), section: o.section, ground: "navy", notes: o.notes, wipe: true,
    html: () => `<div class="sect">
      <p class="kicker" data-at="0" data-fx="rise">${K.esc(o.kicker || "")}</p>
      <h1 data-at="0" data-fx="rise" style="--d:.15s">${K.md(o.title)}</h1>
      ${o.lead ? `<p class="lead" data-at="0" data-fx="rise" style="--d:.4s">${K.md(o.lead)}</p>` : ""}
    </div>`,
    setup(ctx) { K.hexfield(ctx, { calm: "left" }); },
  }));
})();
