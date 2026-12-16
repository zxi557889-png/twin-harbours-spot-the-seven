// Shared canvas drawing helpers for the three hand-authored scenes.
// Everything is vector shapes drawn in panel-local coordinates (608x548);
// there are no image assets anywhere in the game.

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

/** A soft puffy cloud centred on (x, y). */
export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 26], [14, -8, 24], [36, 6, 18], [0, 8, 24]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A simple gull: two arcs and a body dot, wings flapping with t. */
export function gull(ctx, x, y, s, t, phase = 0) {
  const flap = Math.sin(t * 3 + phase) * 5 * s;
  ctx.strokeStyle = '#33506e';
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y - flap);
  ctx.quadraticCurveTo(x - 6 * s, y + 5 * s, x, y);
  ctx.quadraticCurveTo(x + 6 * s, y + 5 * s, x + 16 * s, y - flap);
  ctx.stroke();
  ellipse(ctx, x, y + 2 * s, 5 * s, 3 * s, '#f4f8fb');
}

/** A sitting cat in profile-ish three-quarter view, tail curled round. */
export function cat(ctx, x, y, s, fur, stripe) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // tail
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, 16);
  ctx.quadraticCurveTo(34, 14, 30, -6);
  ctx.stroke();
  ctx.strokeStyle = stripe;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(31, -2);
  ctx.lineTo(26, 2);
  ctx.stroke();
  // body and head
  ellipse(ctx, 0, 8, 17, 15, fur);
  circle(ctx, -4, -12, 12, fur);
  poly(ctx, [[-15, -18], [-13, -30], [-5, -21]], fur);
  poly(ctx, [[0, -21], [7, -30], [8, -17]], fur);
  poly(ctx, [[-13, -20], [-12, -26], [-8, -20]], '#f6b8c1');
  poly(ctx, [[2, -20], [6, -26], [6, -19]], '#f6b8c1');
  // stripes, eyes, nose, whiskers
  ctx.strokeStyle = stripe;
  ctx.lineWidth = 2.4;
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(dx, 0);
    ctx.lineTo(dx - 2, 12);
    ctx.stroke();
  }
  circle(ctx, -9, -13, 1.9, '#22303f');
  circle(ctx, 2, -13, 1.9, '#22303f');
  poly(ctx, [[-5, -8], [-2, -8], [-3.5, -5.5]], '#e56b8a');
  ctx.strokeStyle = 'rgba(34,48,63,.55)';
  ctx.lineWidth = 1;
  for (const dy of [-7, -4]) {
    line(ctx, -14, dy, -24, dy - 2, 'rgba(34,48,63,.55)', 1);
    line(ctx, 7, dy, 17, dy - 2, 'rgba(34,48,63,.55)', 1);
  }
  // front paws
  ellipse(ctx, -9, 22, 6, 3.4, fur);
  ellipse(ctx, 4, 22, 6, 3.4, fur);
  ctx.restore();
}

/** A glowing round lantern hanging from (x, y) on a short string. */
export function lantern(ctx, x, y, r, colour, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 3.1);
    g.addColorStop(0, 'rgba(255,196,86,.5)');
    g.addColorStop(1, 'rgba(255,196,86,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
    ctx.fill();
  }
  line(ctx, x, y - r - 12, x, y - r + 2, 'rgba(30,40,55,.8)', 2);
  ellipse(ctx, x, y, r * 0.82, r, colour);
  ctx.strokeStyle = 'rgba(90,40,20,.45)';
  ctx.lineWidth = 1.4;
  for (const k of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(k) * r * 1.5 + 2, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rr(ctx, x - r * 0.42, y - r - 4, r * 0.84, 6, 2);
  ctx.fillStyle = '#7a3b1e';
  ctx.fill();
  rr(ctx, x - r * 0.42, y + r - 2, r * 0.84, 6, 2);
  ctx.fill();
  line(ctx, x, y + r + 4, x, y + r + 13, '#c0392b', 2.4);
}

/** Triangular bunting flags along a sagging string between two points. */
export function bunting(ctx, x1, y1, x2, y2, colours, sag = 26, flagH = 20) {
  const n = Math.max(4, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 34));
  ctx.strokeStyle = 'rgba(40,50,65,.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t0 = (i + 0.12) / n;
    const t1 = (i + 0.88) / n;
    const pt = (t) => {
      const mt = 1 - t;
      return [
        mt * mt * x1 + 2 * mt * t * ((x1 + x2) / 2) + t * t * x2,
        mt * mt * y1 + 2 * mt * t * (Math.max(y1, y2) + sag) + t * t * y2,
      ];
    };
    const [ax, ay] = pt(t0);
    const [bx, by] = pt(t1);
    poly(ctx, [[ax, ay], [bx, by], [(ax + bx) / 2, (ay + by) / 2 + flagH]], colours[i % colours.length]);
  }
}

/** A leafy round tree with a trunk, centred canopy at (x, y). */
export function tree(ctx, x, y, s, greens) {
  ctx.fillStyle = '#5d4030';
  rr(ctx, x - 6 * s, y, 12 * s, 52 * s, 5 * s);
  ctx.fill();
  line(ctx, x, y + 8 * s, x - 26 * s, y - 20 * s, '#5d4030', 7 * s);
  line(ctx, x, y + 4 * s, x + 28 * s, y - 24 * s, '#5d4030', 7 * s);
  const blobs = [[0, -52, 44], [-38, -30, 32], [38, -32, 34], [-16, -74, 30], [20, -72, 28], [0, -26, 36]];
  blobs.forEach(([dx, dy, r], i) => circle(ctx, x + dx * s, y + dy * s, r * s, greens[i % greens.length]));
}
