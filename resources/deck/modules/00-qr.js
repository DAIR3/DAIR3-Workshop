// Kit extension: a QR code, drawn in the page with no outside service or library.
//
//   K.qr(text)            -> { n, rows }   n modules on a side; rows[y][x] is true for a dark module
//   K.qrTile(spec, size)  -> html          a white tile with the code and an upright label on its left
//
// Any module that draws its heading with K.head accepts the slide option
//
//   qr: "https://..."   or   qr: { url: "https://...", label: "short text" }
//
// and places the tile in the top right corner of the slide; the title is kept clear of it.
// Encoding: byte mode, error correction level M, versions 1 to 9 (up to 180 bytes of UTF-8).
"use strict";
(() => {
  const K = DAIR3.kit;
  // level M. Per version: error correction codewords in each block, then [blocks, data codewords in each] groups.
  const BLOCKS = [null, [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]], [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]]];
  const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];

  // arithmetic in GF(256) with the polynomial x^8 + x^4 + x^3 + x^2 + 1
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const divisor = (deg) => {
    const r = new Array(deg).fill(0); r[deg - 1] = 1;
    let root = 1;
    for (let i = 0; i < deg; i++) { for (let j = 0; j < deg; j++) { r[j] = mul(r[j], root); if (j + 1 < deg) r[j] ^= r[j + 1]; } root = mul(root, 2); }
    return r;
  };
  const remainder = (data, div) => { const r = div.map(() => 0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };

  const codewords = (bytes, v) => {
    const [ec, ...groups] = BLOCKS[v];
    const cap = groups.reduce((a, [c, d]) => a + c * d, 0);
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, 8); bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, cap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    for (let pad = 0xec; bits.length < cap * 8; pad ^= 0xec ^ 0x11) put(pad, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
    const div = divisor(ec), blocks = [];
    let at = 0;
    for (const [count, len] of groups) for (let c = 0; c < count; c++) { const d = data.slice(at, at + len); at += len; blocks.push({ d, e: remainder(d, div) }); }
    const out = [];
    const longest = Math.max(...blocks.map((b) => b.d.length));
    for (let i = 0; i < longest; i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
    for (let i = 0; i < ec; i++) for (const b of blocks) out.push(b.e[i]);
    return out;
  };

  const MASK = [
    (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
  ];

  const penalty = (m, n) => {
    let p = 0, dark = 0;
    const line = (get) => {
      for (let a = 0; a < n; a++) {
        let run = 1, hist = 0;
        for (let b = 0; b < n; b++) {
          if (b && get(a, b) === get(a, b - 1)) run++; else { if (b && run >= 5) p += run - 2; run = 1; }
          hist = ((hist << 1) | (get(a, b) ? 1 : 0)) & 0x7ff;
          if (b >= 10 && (hist === 0x5d0 || hist === 0x05d)) p += 40; // a finder-like run with four light modules on one side
        }
        if (run >= 5) p += run - 2;
      }
    };
    line((a, b) => m[a][b]); line((a, b) => m[b][a]);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (m[y][x]) dark++;
      if (x < n - 1 && y < n - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    }
    return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
  };

  // mask: 0..7 forces a pattern (used to compare with other encoders); by default the pattern with the lowest penalty is chosen
  K.qr = (text, mask = -1) => {
    const bytes = [...new TextEncoder().encode(String(text))];
    let v = 1;
    while (v < BLOCKS.length && 12 + 8 * bytes.length > 8 * BLOCKS[v].slice(1).reduce((a, [c, d]) => a + c * d, 0)) v++;
    if (v >= BLOCKS.length) throw new Error("K.qr: text too long (" + bytes.length + " bytes; the limit is 180)");
    const n = 17 + 4 * v;
    const m = Array.from({ length: n }, () => new Array(n).fill(false));
    const fn = Array.from({ length: n }, () => new Array(n).fill(false));
    const set = (x, y, on) => { m[y][x] = !!on; fn[y][x] = true; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
      if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
    }
    const al = ALIGN[v], last = al.length - 1;
    al.forEach((cy, i) => al.forEach((cx, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
    const format = (k) => {
      const data = k; // level M is 00, followed by the three bits of the mask
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const bits = ((data << 10) | rem) ^ 0x5412, bit = (i) => (bits >>> i) & 1;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
      set(8, n - 8, true);
    };
    format(0);
    if (v >= 7) {
      let rem = v;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const bits = (v << 12) | rem;
      for (let i = 0; i < 18; i++) { const a = n - 11 + (i % 3), b = Math.floor(i / 3), on = (bits >>> i) & 1; set(a, b, on); set(b, a, on); }
    }
    const cw = codewords(bytes, v);
    let i = 0;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - vert : vert;
        if (!fn[y][x] && i < cw.length * 8) { m[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    const flip = (k) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y][x] && MASK[k](x, y)) m[y][x] = !m[y][x]; };
    let best = mask;
    if (best < 0) {
      let low = Infinity;
      for (let k = 0; k < 8; k++) { flip(k); format(k); const p = penalty(m, n); if (p < low) { low = p; best = k; } flip(k); }
    }
    flip(best); format(best);
    return { n, version: v, mask: best, rows: m };
  };

  DAIR3.css(`
  .qrc { position: absolute; right: 0; top: -36px; display: flex; align-items: flex-end; gap: 10px; }
  /* in a heading, the code is drawn 20 px below its box, clear of the eye and the arrow at the top right of the screen.
     translate moves the drawing only: the heading is measured from the box, so nothing under it moves */
  .pad > .qrc { translate: 0 20px; }
  .qrc svg { display: block; background: #fff; }
  .qrc span { writing-mode: vertical-rl; transform: rotate(180deg); font: 500 15px/1 var(--mono); letter-spacing: 0.12em; color: var(--fg2); white-space: nowrap; }
  .g-navy .qrc span { color: var(--mist); }
  /* several codes side by side at the top right (the heading takes a list for its option qr); their labels are set larger */
  .qrc.qrs { gap: 30px; }
  .qrs .qrc { position: static; }
  .qrs .qrc span { font-size: 18px; letter-spacing: 0.1em; }
  .g-navy .qrs .qrc span { color: var(--light); }
  `);

  // the tile is at most `size` frame pixels on a side; each module is a whole number of pixels, and the quiet zone is four modules
  K.qrTile = (spec, size = 222) => {
    const q = typeof spec === "string" ? { url: spec } : spec;
    const { n, rows } = K.qr(q.url);
    const px = Math.max(3, Math.floor(size / (n + 8))), side = px * (n + 8);
    let d = "";
    rows.forEach((row, y) => { for (let x = 0; x < n; x++) if (row[x]) { let w = 1; while (x + w < n && row[x + w]) w++; d += `M${x} ${y}h${w}v1h-${w}z`; x += w; } });
    const label = q.label == null ? q.url.replace(/^https?:\/\//, "") : q.label;
    return `<div class="qrc" data-at="0" data-fx="fade" style="--d:.9s">${label ? `<span>${K.esc(label)}</span>` : ""}<svg width="${side}" height="${side}" viewBox="-4 -4 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR code: ${K.esc(q.url)}"><path d="${d}" fill="#0a2540"/></svg></div>`;
  };
})();
