// Text modules.
//
//   "plan"        one sentence, then the route of the talk as stations on a line
//                 { id, section, kicker, title, parts: [{ name, tag }], notes }
//   "statements"  statements that arrive one step at a time; the earlier ones dim. Optional picture "guidelines".
//                 { id, section, kicker, title, lines: [..], picture: { docs: [..], gap, practice, reach: [..] }, notes }
//   "split"       statements on the left, a photograph on the right. A line with close: true is drawn as the closing band.
//                 { id, section, kicker, title, lines: [{ head, text, close }], photo, notes }
//   "quotes"      one quotation with its author, and a second, shorter one
//                 { id, section, kicker, title, main: { text, name, role, img }, side: { text, by }, once, notes }
//                 long quotations are set smaller, so that both fit; with once: true both arrive in one step
//   "pairs"       rows that set two things side by side (what is asked, what is checked), one step for each side, then a band
//                 { id, section, kicker, title, cols: [label of the rows, label of side a, label of side b],
//                   rows: [{ name, a, b }], close: { head, text }, notes }
//   "discuss"     a statement with a short list on the left, then questions for the room on a navy panel
//                 { id, section, kicker, title, head, text, listCap, list: [..], panelCap, questions: [..], notes }
//   "roadmap"     columns of what comes next, a question for the room, and contact lines
//                 { id, section, kicker, title, cols: [{ tag, head, text }], ask, contact: [..], notes }
"use strict";
(() => {
  DAIR3.css(`
  .plan-head h1.t { font-size: 92px; letter-spacing: -0.026em; }
  .plan { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 70px; align-content: center; }
  .plan-st { position: relative; }
  .plan-st .ln { position: absolute; left: 150px; right: -70px; top: 73px; height: 4px; background: repeating-linear-gradient(90deg, var(--line) 0 10px, transparent 10px 22px); }
  .plan-st:last-child .ln { right: 0; }
  .plan-st .hx { width: 132px; height: 150px; background: var(--acc); display: grid; place-items: center; font: 600 64px/1 var(--sans); font-stretch: 88%; color: var(--paper); }
  .plan-st:nth-child(odd) .hx { background: var(--ink); }
  .plan-st h3 { font: 600 58px/1.05 var(--sans); letter-spacing: -0.018em; margin: 38px 0 16px; }
  .plan-st p { font: 400 31px/1.3 var(--sans); color: var(--fg2); margin: 0; max-width: 480px; text-wrap: pretty; }

  .stm { right: auto; width: 1000px; display: grid; gap: 44px; align-content: start; }
  .stm p { margin: 0; font: 600 52px/1.14 var(--sans); letter-spacing: -0.016em; color: var(--acc); text-wrap: balance; }
  .stm p.big { font-size: 45px; }
  .gl { position: absolute; left: 1210px; top: 190px; width: 600px; height: 790px; }
  .gl-doc { position: absolute; left: calc(50% - 160px); width: 320px; height: 58px; box-sizing: border-box; background: #fff; border-left: 8px solid var(--teal); box-shadow: 0 10px 24px -14px rgba(10, 37, 64, 0.5); display: flex; align-items: center; padding: 0 18px; font: 500 22px/1 var(--mono); letter-spacing: 0.1em; color: var(--ink); opacity: 0; transform: translateY(-260px) rotate(0deg); transition: opacity 0.4s ease var(--d), transform 0.75s var(--e-back) var(--d), filter 0.8s ease, border-color 0.8s ease; }
  .gl-doc.on { opacity: 1; transform: translateY(0) rotate(var(--r)); }
  .gl[data-s="1"] .gl-doc { filter: grayscale(1) opacity(0.6); }
  .gl-gap { position: absolute; left: calc(50% - 2px); top: 420px; width: 4px; height: 120px; background: repeating-linear-gradient(0deg, var(--coral) 0 9px, transparent 9px 20px); }
  .gl-gap b { position: absolute; left: 26px; top: 46px; white-space: nowrap; font: 500 20px/1 var(--mono); letter-spacing: 0.14em; text-transform: uppercase; color: var(--coral); }
  .gl-bridge { position: absolute; left: calc(50% - 5px); top: 410px; width: 10px; height: 140px; background: var(--teal); transform: scaleY(0); transform-origin: 50% 0; opacity: 1; }
  .gl-bridge b { position: absolute; left: 30px; top: 52px; white-space: nowrap; font: 500 20px/1 var(--mono); letter-spacing: 0.14em; text-transform: uppercase; color: var(--teal); }
  .gl-hex { position: absolute; left: calc(50% - 115px); top: 530px; width: 230px; height: 260px; display: grid; place-items: center; text-align: center; font: 600 29px/1.1 var(--sans); background: var(--rule); color: var(--slate); transition: background 0.7s ease 0.5s, color 0.7s ease 0.5s; opacity: 1; }
  .gl[data-s="2"] .gl-hex { background: var(--navy); color: var(--maize); }
  .gl-sat { position: absolute; top: 606px; width: 160px; height: 110px; display: grid; place-items: center; text-align: center; font: 500 20px/1.15 var(--sans); background: var(--wash); color: var(--teal); }

  .spl { right: auto; width: 840px; display: grid; gap: 38px; align-content: start; }
  .spl h3 { margin: 0 0 8px; font: 600 46px/1.1 var(--sans); letter-spacing: -0.014em; color: var(--acc); }
  .spl p { margin: 0; font: 400 33px/1.28 var(--sans); color: var(--fg); text-wrap: pretty; }
  .spl .row { display: grid; grid-template-columns: 64px 1fr; gap: 22px; align-items: start; }
  .spl .row > i { width: 56px; height: 64px; margin-top: 2px; background: var(--acc); display: grid; place-items: center; font: 600 26px/1 var(--sans); font-style: normal; color: #fff; }
  .spl .row:last-child > i { background: var(--maize); color: var(--navy); }
  .spl.many { gap: 22px; }
  .spl.many h3 { font-size: 38px; line-height: 1.12; margin: 0; }
  .spl.many .row { grid-template-columns: 50px 1fr; gap: 20px; }
  .spl.many .row > i { width: 46px; height: 53px; margin-top: -3px; font-size: 22px; }
  .spl.many .row:last-child > i { background: var(--acc); color: #fff; }
  .spl .band { margin-top: 8px; padding: 22px 34px 24px 44px; }
  .spl .band h3 { color: var(--light); font-size: 38px; }
  .spl-photo { position: absolute; top: 0; bottom: 0; right: 0; left: calc(var(--ox, 0px) + 1050px * var(--s, 1)); clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); transition: clip-path 1.3s var(--e-io) 0.15s; opacity: 1 !important; }
  .spl-photo.on { clip-path: polygon(18% 0, 100% 0, 100% 100%, 0 100%); }
  .spl-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 50%; }

  .pr { display: flex; flex-direction: column; }
  .pr-head, .pr-row { display: grid; grid-template-columns: 350px 1fr 1fr; gap: 0 40px; }
  .pr-head { padding: 0 0 14px; }
  .pr-head .cap.b { color: var(--acc); padding-left: 26px; }
  .pr-row { padding: 18px 0 20px; border-top: 2px solid var(--line); align-items: start; }
  .pr-row h3 { display: grid; grid-template-columns: 46px 1fr; gap: 0 16px; align-items: start; font: 600 31px/1.14 var(--sans); letter-spacing: -0.012em; margin: 0; }
  .pr-row h3 i { width: 46px; height: 52px; background: var(--ink); color: var(--paper); display: grid; place-items: center; font: 600 22px/1 var(--sans); font-style: normal; }
  .pr-row h3 span { padding-top: 8px; text-wrap: balance; }
  .pr-row p { font: 400 26px/1.3 var(--sans); color: var(--fg2); margin: 6px 0 0; }
  .pr-row p.b { color: var(--fg); font-weight: 500; padding-left: 20px; border-left: 6px solid var(--maize); }
  .pr .pr-close { margin-top: auto; }

  .dq { display: grid; grid-template-columns: 640px 1fr; gap: 0 76px; }
  .dq-left h3 { font: 600 52px/1.1 var(--sans); letter-spacing: -0.02em; margin: 6px 0 20px; text-wrap: balance; }
  .dq-left h3 em { font-style: normal; color: var(--acc); }
  .dq-left p { font: 400 30px/1.3 var(--sans); color: var(--fg2); margin: 0; text-wrap: pretty; }
  .dq-left .cap { margin: 44px 0 16px; padding-top: 26px; border-top: 4px solid var(--acc); }
  .dq-left ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .dq-left li { position: relative; padding-left: 34px; font: 500 31px/1.2 var(--sans); }
  .dq-left li::before { content: ""; position: absolute; left: 0; top: 8px; width: 18px; height: 21px; background: var(--slate); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .dq-panel { box-sizing: border-box; padding: 40px 48px 44px; background: var(--navy); color: var(--light); display: flex; flex-direction: column; }
  .dq-panel .cap { color: var(--maize); margin: 0 0 8px; }
  .dq-panel ol { list-style: none; margin: 0; padding: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
  .dq-panel li { display: grid; grid-template-columns: 50px 1fr; gap: 0 24px; align-items: center; font: 500 33px/1.2 var(--sans); letter-spacing: -0.008em; }
  .dq-panel li i { width: 50px; height: 57px; background: var(--maize); color: var(--navy); display: grid; place-items: center; font: 600 24px/1 var(--sans); font-style: normal; }
  .dq-panel li span { text-wrap: balance; }

  .qt { display: grid; grid-template-columns: 1090px 1fr; gap: 70px; }
  .qt-main { position: relative; box-sizing: border-box; padding: 58px 64px; background: var(--navy); color: var(--light); }
  .qt-main q { display: block; quotes: none; font: 400 italic 58px/1.2 var(--serif); letter-spacing: -0.008em; text-wrap: balance; }
  .qt-main .mk, .qt-side .mk { font: 600 150px/0.6 var(--sans); color: var(--maize); height: 62px; display: block; }
  .qt-who { position: absolute; left: 64px; bottom: 54px; display: flex; gap: 24px; align-items: center; }
  .qt-who img { width: 124px; height: 140px; object-fit: cover; object-position: 50% 18%; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
  .qt-who b { display: block; font: 600 34px/1.1 var(--sans); color: var(--maize); margin-bottom: 8px; }
  .qt-who span { font: 400 25px/1.25 var(--sans); color: var(--mist); }
  .qt-side { padding-top: 30px; }
  .qt-side .mk { color: var(--teal); }
  .qt-side q { display: block; quotes: none; font: 400 italic 42px/1.26 var(--serif); color: var(--ink); }
  .qt.long .qt-main { padding: 46px 56px; }
  .qt.long .qt-main q { font-size: 36px; line-height: 1.3; text-wrap: wrap; }
  .qt.long .qt-main .mk { height: 50px; }
  .qt.long .qt-side q { font-size: 32px; line-height: 1.32; }
  .qt-side p { margin: 34px 0 0; font: 500 20px/1.3 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--teal); }

  .rd { display: flex; flex-direction: column; top: calc(var(--hy) + 70px); bottom: 90px; }
  .rd-cols { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 70px; }
  .rd-col { border-top: 4px solid var(--maize); padding-top: 26px; }
  .rd-col .cap { color: var(--maize); }
  .rd-col h3 { font: 600 52px/1.08 var(--sans); letter-spacing: -0.016em; margin: 20px 0 18px; }
  .rd-col p { font: 400 31px/1.32 var(--sans); color: var(--mist); margin: 0; text-wrap: pretty; }
  .rd-ask { margin-top: auto; padding: 34px 44px; background: var(--wash); color: var(--ink); font: 600 41px/1.2 var(--sans); letter-spacing: -0.012em; text-wrap: balance; display: grid; grid-template-columns: auto 1fr; gap: 30px; align-items: center; }
  .rd-ask i { width: 76px; height: 86px; background: var(--navy); color: var(--maize); display: grid; place-items: center; font: 600 50px/1 var(--sans); font-style: normal; }
  .rd-contact { margin-top: 40px; display: flex; gap: 44px; font: 400 22px/1 var(--mono); color: var(--mist); letter-spacing: 0.03em; }
  .rd-contact b { color: var(--light); font-weight: 500; }
  `);

  // the heading of a slide: kicker, title and an optional lead. w limits the width of the title.
  // with a qr option on the slide, the code sits in the top right corner and the title stays clear of it
  const head = (o, K, w) => (o.qr && (w = Math.min(w || 1560, 1650 - 250 * [].concat(o.qr).length)), `<div class="pad">${!o.qr ? "" : Array.isArray(o.qr) ? `<div class="qrc qrs">${o.qr.map((q) => K.qrTile(q)).join("")}</div>` : K.qrTile(o.qr)}<p class="kicker" data-at="0" data-fx="rise">${K.esc(o.kicker || "")}</p><h1 class="t" data-at="0" data-fx="rise" style="--d:.1s${w ? ";max-width:" + w + "px" : ""}">${K.md(o.title)}</h1>${o.lead ? `<p class="lead" data-at="0" data-fx="rise" style="--d:.3s">${K.md(o.lead)}</p>` : ""}</div>`);
  DAIR3.kit.head = head;
  const meta = (o) => ({ id: o.id, title: o.title.replace(/[*^]/g, ""), section: o.section, notes: o.notes });

  DAIR3.module("plan", (o, K) => ({
    ...meta(o),
    html: () => `${head(o, K, 1696).replace('class="pad"', 'class="pad plan-head"')}
      <div class="area plan">${o.parts.map((p, i) => `<div class="plan-st">
        <div class="ln" data-at="1" data-fx="grow-x" style="--d:${0.5 + i * 0.45}s"></div>
        <div class="hx hex" data-at="1" data-fx="pop" style="--d:${0.25 + i * 0.45}s">${i + 1}</div>
        <h3 data-at="1" data-fx="rise" style="--d:${0.4 + i * 0.45}s">${K.md(p.name)}</h3>
        <p data-at="1" data-fx="rise" style="--d:${0.5 + i * 0.45}s">${K.md(p.tag)}</p></div>`).join("")}</div>`,
  }));

  DAIR3.module("statements", (o, K) => {
    const pic = o.picture;
    return {
      ...meta(o), steps: o.lines.length,
      html: () => `${head(o, K, 1000)}
        <div class="area stm">${o.lines.map((l, i) => `<p${l.length > 90 ? ' class="big"' : ""} data-at="${i}" ${i < o.lines.length - 1 ? `data-dim="${i + 1}"` : ""} data-fx="rise" style="--d:${i ? 0 : 0.35}s">${K.md(l)}</p>`).join("")}</div>
        ${pic ? `<div class="gl">
          ${pic.docs.map((d, i) => { const r = K.rng(i * 7 + 2); return `<div class="gl-doc" data-at="0" style="top:${348 - i * 50}px;margin-left:${((r() - 0.5) * 34).toFixed(0)}px;--r:${((r() - 0.5) * 5).toFixed(1)}deg;--d:${(0.5 + i * 0.12).toFixed(2)}s">${K.esc(d)}</div>`; }).join("")}
          <div class="gl-hex hex" data-at="1" data-fx="fade">${K.md(pic.practice)}</div>
          <div class="gl-gap" data-at="1" data-until="2" data-fx="fade" style="--d:.3s"><b>${K.esc(pic.gap)}</b></div>
          <div class="gl-bridge" data-at="2" data-fx="none" style="transition:transform .8s var(--e-io)"><b>${K.esc(pic.bridge)}</b></div>
          ${pic.reach.map((t, i) => `<div class="gl-sat hexf" data-at="2" data-fx="pop" style="${i ? "right:0" : "left:0"};--d:${0.9 + i * 0.15}s">${K.esc(t)}</div>`).join("")}
        </div>` : ""}`,
      onStep(k, ctx) {
        const gl = ctx.$(".gl");
        if (!gl) return;
        gl.dataset.s = k;
        const b = ctx.$(".gl-bridge");
        b.style.transform = k >= 2 ? "scaleY(1)" : "scaleY(0)";
      },
    };
  });

  DAIR3.module("split", (o, K) => ({
    ...meta(o),
    html: () => `<div class="spl-photo" data-at="0"><img alt="" src="${K.asset(o.photo)}"></div>
      ${head(o, K, 900)}
      <div class="area spl${o.lines.length > 3 ? " many" : ""}">${o.lines.map((l, i) => l.close
        ? `<div class="band" data-at="${i}" data-fx="wipe"><h3>${K.md(l.head)}</h3></div>`
        : `<div class="row" data-at="${i}" data-fx="rise" style="--d:${i ? 0 : 0.4}s"><i class="hex">${i === o.lines.length - 1 && o.lines.length <= 3 ? "+" : i + 1}</i><div><h3>${K.md(l.head)}</h3>${l.text ? `<p>${K.md(l.text)}</p>` : ""}</div></div>`).join("")}</div>`,
    setup(ctx) { ctx.bg.appendChild(ctx.$(".spl-photo")); },
  }));

  DAIR3.module("quotes", (o, K) => ({
    ...meta(o),
    html: () => `${head(o, K)}
      <div class="area qt${(o.main.text + o.side.text).length > 330 ? " long" : ""}"><div class="qt-main" data-at="0" data-fx="wipe" style="--d:.3s"><span class="mk">“</span><q data-at="0" data-fx="rise" style="--d:.9s">${K.md(o.main.text)}</q>
        <div class="qt-who" data-at="0" data-fx="rise" style="--d:1.4s">${o.main.img ? `<img alt="" src="${K.asset(o.main.img)}">` : ""}<div><b>${K.esc(o.main.name)}</b><span>${K.md(o.main.role)}</span></div></div></div>
      <div class="qt-side" data-at="${o.once ? 0 : 1}" data-fx="rise"${o.once ? ' style="--d:.9s"' : ""}><span class="mk">“</span><q>${K.md(o.side.text)}</q><p>${K.esc(o.side.by)}</p></div></div>`,
  }));

  DAIR3.module("pairs", (o, K) => ({
    ...meta(o), steps: o.close ? 3 : 2,
    html: () => `${head(o, K, 1696)}
      <div class="area pr">
        <div class="pr-head"><span class="cap" data-at="0" data-fx="fade" style="--d:.3s">${K.esc(o.cols[0])}</span><span class="cap" data-at="0" data-fx="fade" style="--d:.3s">${K.esc(o.cols[1])}</span><span class="cap b" data-at="1" data-fx="fade">${K.esc(o.cols[2])}</span></div>
        ${o.rows.map((r, i) => `<div class="pr-row" data-at="0" data-fx="rise" style="--d:${(0.35 + i * 0.12).toFixed(2)}s"><h3><i class="hex">${i + 1}</i><span>${K.md(r.name)}</span></h3><p>${K.md(r.a)}</p><p class="b" data-at="1" data-fx="left" style="--d:${(i * 0.12).toFixed(2)}s">${K.md(r.b)}</p></div>`).join("")}
        ${o.close ? `<div class="band pr-close" data-at="2" data-fx="wipe"><h3>${K.md(o.close.head)}</h3>${o.close.text ? `<p>${K.md(o.close.text)}</p>` : ""}</div>` : ""}
      </div>`,
  }));

  DAIR3.module("discuss", (o, K) => ({
    ...meta(o), steps: 2,
    html: () => `${head(o, K, 1696)}
      <div class="area dq">
        <div class="dq-left">
          <h3 data-at="0" data-fx="rise" style="--d:.3s">${K.md(o.head)}</h3>
          ${o.text ? `<p data-at="0" data-fx="rise" style="--d:.45s">${K.md(o.text)}</p>` : ""}
          <div class="cap" data-at="0" data-fx="fade" style="--d:.8s">${K.esc(o.listCap || "")}</div>
          <ul>${(o.list || []).map((t, i) => `<li data-at="0" data-fx="left" style="--d:${(0.9 + i * 0.1).toFixed(2)}s">${K.md(t)}</li>`).join("")}</ul>
        </div>
        <div class="dq-panel" data-at="1" data-fx="wipe"><div class="cap">${K.esc(o.panelCap || "")}</div>
          <ol>${o.questions.map((q, i) => `<li data-at="1" data-fx="rise" style="--d:${(0.4 + i * 0.13).toFixed(2)}s"><i class="hex">${i + 1}</i><span>${K.md(q)}</span></li>`).join("")}</ol></div>
      </div>`,
  }));

  DAIR3.module("roadmap", (o, K) => ({
    ...meta(o), ground: "navy",
    html: () => `${head(o, K)}
      <div class="area rd"><div class="rd-cols">${o.cols.map((c, i) => `<div class="rd-col" data-at="${i}" data-fx="rise" style="--d:${i ? 0 : 0.4}s"><div class="cap">${K.esc(c.tag)}</div><h3>${K.md(c.head)}</h3><p>${K.md(c.text)}</p></div>`).join("")}</div>
      <div class="rd-ask" data-at="${o.cols.length}" data-fx="wipe"><i class="hex">?</i><span>${K.md(o.ask)}</span></div>
      <div class="rd-contact" data-at="0" data-fx="fade" style="--d:1s">${o.contact.map(([a, b]) => `<span>${K.esc(a)} <b>${K.esc(b)}</b></span>`).join("")}</div></div>`,
    setup(ctx) { K.hexfield(ctx, { calm: "center", density: 0.7, seed: 11 }); },
  }));
})();
