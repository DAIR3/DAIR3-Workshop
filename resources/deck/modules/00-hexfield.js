// Kit extension: the hexagon ground. A faint lattice in which cells light up and neighbors link,
// after the DAIR3 mark (networks inside hexagons). Use it behind any navy slide:
//
//   setup(ctx) { K.hexfield(ctx, { calm: "left" }); }
//
// calm: "left" | "right" | "center" | "none"   keeps that part of the window quiet, for text
// The drawing is seeded: it is the same on every run.
"use strict";
(() => {
  const K = DAIR3.kit;
  K.hexfield = (ctx, { calm = "left", seed = 3, density = 1, ink: ink0, glow: glow0, spark: spark0 } = {}) => {
    // "r,g,b" of the lattice, of a lit cell and of a rare bright one: by default mist, teal-2 and maize of the palette in use
    let ink, glow, spark;
    const tones = () => { ink = ink0 || K.rgb("mist").join(","); glow = glow0 || K.rgb("teal-2").join(","); spark = spark0 || K.rgb("maize").join(","); };
    const c = K.bgCanvas(ctx.bg);
    let cells = [], links = [], lattice = null, R = 50;
    const prep = () => {
      const rnd = K.rng(seed);
      tones();
      R = Math.max(26, 52 * c.s);
      const dx = Math.sqrt(3) * R, dy = 1.5 * R;
      const cols = Math.ceil(c.w / dx) + 2, rows = Math.ceil(c.h / dy) + 2;
      const at = (i, j) => [(i + (j % 2) * 0.5 - 0.5) * dx, (j - 0.5) * dy];
      // how quiet a place is: 0 in the calm zone, 1 away from it
      const live = (x, y) => {
        const u = x / c.w, v = y / c.h;
        if (calm === "left") return K.clamp((u - 0.38) / 0.34);
        if (calm === "right") return K.clamp((0.62 - u) / 0.34);
        if (calm === "center") return K.clamp((Math.hypot(u - 0.5, (v - 0.5) * 0.8) - 0.24) / 0.22);
        return 1;
      };
      if (lattice) lattice.width = lattice.height = 0;
      lattice = document.createElement("canvas");
      lattice.width = c.cv.width; lattice.height = c.cv.height;
      const g = lattice.getContext("2d");
      g.setTransform(c.cv.width / c.w, 0, 0, c.cv.height / c.h, 0, 0);
      g.lineWidth = 1;
      cells = []; links = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const [x, y] = at(i, j), l = live(x, y);
        g.strokeStyle = `rgba(${ink},${0.035 + 0.075 * l})`;
        g.stroke(new Path2D(K.hexPath(x, y, R - 1)));
        if (rnd() < 0.13 * density * l) cells.push({ x, y, ph: rnd() * 6.28, sp: 0.25 + rnd() * 0.5, hot: rnd() < 0.1, l });
        if (rnd() < 0.085 * density * l) {
          // a link to a neighbor: two nodes and the line between them
          const n = [[1, 0], [0, 1], [-1, 1], [1, 1]][(rnd() * 4) | 0];
          const [x2, y2] = at(i + n[0], j + n[1]);
          links.push({ x, y, x2, y2, ph: rnd() * 6.28, sp: 0.3 + rnd() * 0.5, l });
        }
      }
      c.dirty = false;
    };
    c.onFree = () => { if (lattice) { lattice.width = lattice.height = 0; lattice = null; } };
    const draw = (t) => {
      if (!c.cv.width) return;
      if (c.dirty || !lattice) prep();
      tones();
      const g = c.g;
      g.clearRect(0, 0, c.w, c.h);
      g.drawImage(lattice, 0, 0, c.w, c.h);
      for (const k of cells) {
        const a = Math.max(0, Math.sin(t * k.sp + k.ph)) ** 2 * k.l;
        if (a < 0.02) continue;
        g.fillStyle = `rgba(${k.hot ? spark : glow},${(k.hot ? 0.5 : 0.2) * a})`;
        g.fill(new Path2D(K.hexPath(k.x, k.y, R - 3)));
      }
      g.lineWidth = Math.max(1, 1.6 * c.s);
      for (const k of links) {
        const a = (0.25 + 0.75 * Math.max(0, Math.sin(t * k.sp + k.ph))) * k.l;
        g.strokeStyle = `rgba(${ink},${0.34 * a})`;
        g.beginPath(); g.moveTo(k.x, k.y); g.lineTo(k.x2, k.y2); g.stroke();
        // a pulse travels along the link
        const p = (t * k.sp * 0.6 + k.ph) % 1;
        g.fillStyle = `rgba(${glow},${0.9 * a})`;
        g.beginPath(); g.arc(K.lerp(k.x, k.x2, p), K.lerp(k.y, k.y2, p), 2.6 * c.s + 1, 0, 6.3); g.fill();
        g.fillStyle = `rgba(${ink},${0.6 * a})`;
        for (const [px, py] of [[k.x, k.y], [k.x2, k.y2]]) { g.beginPath(); g.arc(px, py, 4.2 * c.s + 1, 0, 6.3); g.fill(); }
      }
    };
    ctx.loop((t) => draw(t));
    draw(4);
    return c;
  };
})();
