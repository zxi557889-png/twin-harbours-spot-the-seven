// Level 3 — Observatory Garden. A domed observatory under a starry sky,
// a moonlit garden path, fireflies, an owl and a fox. `alt` (the right-hand
// panel) alters seven details.

import { createRandom } from '../random.js';
import { circle, ellipse, lantern, line, poly, rr, tree, vgrad } from './draw.js';

export const NIGHT_DIFFS = [
  { id: 'moon', x: 108, y: 94, r: 40, label: 'The moon is a crescent in one picture and full in the other' },
  { id: 'comet', x: 472, y: 76, r: 36, label: 'A comet streaks across one sky only' },
  { id: 'star', x: 356, y: 142, r: 32, label: 'The brightest star of the constellation is missing' },
  { id: 'window', x: 202, y: 402, r: 32, label: 'An observatory window is lit in one picture and dark in the other' },
  { id: 'owl', x: 502, y: 298, r: 34, label: 'An owl watches from the oak branch in one picture only' },
  { id: 'lantern', x: 146, y: 472, r: 32, label: 'A garden lantern glows a different colour' },
  { id: 'fox', x: 436, y: 482, r: 36, label: 'A fox sits in the garden in one picture only' },
];

function pine(ctx, x, y, s, colour) {
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(x - 4 * s, y - 26 * s, 8 * s, 26 * s);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s;
    const top = y - (118 - i * 30) * s;
    poly(ctx, [[x - w, top + 52 * s], [x, top], [x + w, top + 52 * s]], colour);
  }
}

function fox(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // bushy tail with a white tip, curled round the side
  ellipse(ctx, 26, 16, 24, 12, '#d96f32', -0.5);
  ellipse(ctx, 42, 6, 11, 8, '#fdf6e9', -0.5);
  // body, chest, head
  ellipse(ctx, 0, 8, 19, 17, '#e07f3e');
  ellipse(ctx, -6, 12, 10, 13, '#fdf0dd');
  circle(ctx, -8, -16, 14, '#e07f3e');
  poly(ctx, [[-21, -22], [-19, -40], [-9, -27]], '#d96f32');
  poly(ctx, [[-2, -27], [5, -40], [6, -21]], '#d96f32');
  poly(ctx, [[-18, -25], [-17, -35], [-12, -26]], '#5d4030');
  poly(ctx, [[0, -26], [4, -35], [4, -24]], '#5d4030');
  // muzzle and face
  poly(ctx, [[-20, -12], [-6, -6], [-8, -18]], '#fdf0dd');
  circle(ctx, -19, -12, 3.2, '#26313d');
  circle(ctx, -13, -19, 2.2, '#26313d');
  circle(ctx, -1, -19, 2.2, '#26313d');
  ellipse(ctx, -12, 25, 7, 3.6, '#5d4030');
  ellipse(ctx, 4, 25, 7, 3.6, '#5d4030');
  ctx.restore();
}

function owl(ctx, x, y, t) {
  const blink = Math.sin(t * 0.7) > 0.96;
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 0, 6, 17, 21, '#8a6a4a');
  ellipse(ctx, 0, 12, 11, 14, '#e8d8bc');
  for (const dy of [4, 12, 20]) {
    ctx.strokeStyle = '#b89a72';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, dy, 7, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }
  poly(ctx, [[-15, -12], [-17, -26], [-6, -17]], '#8a6a4a');
  poly(ctx, [[15, -12], [17, -26], [6, -17]], '#8a6a4a');
  circle(ctx, -7, -9, 8.4, '#f4e8d0');
  circle(ctx, 7, -9, 8.4, '#f4e8d0');
  if (blink) {
    line(ctx, -12, -9, -2, -9, '#26313d', 2.4);
    line(ctx, 2, -9, 12, -9, '#26313d', 2.4);
  } else {
    circle(ctx, -7, -9, 4.2, '#26313d');
    circle(ctx, 7, -9, 4.2, '#26313d');
    circle(ctx, -8.4, -10.6, 1.5, '#ffffff');
    circle(ctx, 5.6, -10.6, 1.5, '#ffffff');
  }
  poly(ctx, [[-3.4, -3], [3.4, -3], [0, 2.6]], '#e9a13b');
  ellipse(ctx, -16, 8, 6, 14, '#75573c', 0.25);
  ellipse(ctx, 16, 8, 6, 14, '#75573c', -0.25);
  line(ctx, -7, 26, -7, 31, '#e9a13b', 3);
  line(ctx, 7, 26, 7, 31, '#e9a13b', 3);
  ctx.restore();
}

export function drawNight(ctx, t, alt) {
  const rng = createRandom(3303);
  // night sky
  ctx.fillStyle = vgrad(ctx, 0, 400, [[0, '#0b1530'], [0.6, '#16294f'], [1, '#274067']]);
  ctx.fillRect(0, 0, 608, 548);
  // milky way: a soft diagonal band of clustered stars
  for (let i = 0; i < 130; i++) {
    const u = rng.next();
    const x = 60 + u * 520 + rng.range(-34, 34);
    const y = 210 - u * 180 + rng.range(-26, 26);
    if (y < 4 || y > 300) continue;
    circle(ctx, x, y, rng.range(0.7, 1.9), `rgba(220,232,255,${rng.range(0.25, 0.8)})`);
  }
  // field stars, a few twinkling with cross sparkles
  for (let i = 0; i < 170; i++) {
    const x = rng.range(4, 604);
    const y = rng.range(4, 320);
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + i * 2.1));
    circle(ctx, x, y, rng.range(0.8, 2.1), `rgba(255,250,230,${0.85 * tw})`);
    if (i % 23 === 0) {
      ctx.strokeStyle = `rgba(255,250,230,${0.6 * tw})`;
      ctx.lineWidth = 1.4;
      line(ctx, x - 7, y, x + 7, y, ctx.strokeStyle, 1.4);
      line(ctx, x, y - 7, x, y + 7, ctx.strokeStyle, 1.4);
    }
  }
  // DIFFERENCE: crescent moon, or full
  const mg = ctx.createRadialGradient(108, 94, 10, 108, 94, 86);
  mg.addColorStop(0, 'rgba(240,240,210,.5)');
  mg.addColorStop(1, 'rgba(240,240,210,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(108, 94, 86, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 108, 94, 34, '#f7efce');
  circle(ctx, 96, 82, 6, 'rgba(210,198,160,.65)');
  circle(ctx, 118, 106, 8, 'rgba(210,198,160,.55)');
  circle(ctx, 104, 112, 4.4, 'rgba(210,198,160,.6)');
  if (!alt) circle(ctx, 128, 84, 30, '#101d3d'); // shadow bite = crescent
  // DIFFERENCE: the comet
  if (!alt) {
    const tail = ctx.createLinearGradient(500, 58, 392, 112);
    tail.addColorStop(0, 'rgba(190,240,255,.95)');
    tail.addColorStop(1, 'rgba(190,240,255,0)');
    ctx.fillStyle = tail;
    poly(ctx, [[498, 50], [388, 104], [402, 122], [506, 68]], tail);
    const hg = ctx.createRadialGradient(500, 58, 2, 500, 58, 30);
    hg.addColorStop(0, 'rgba(230,250,255,.95)');
    hg.addColorStop(1, 'rgba(230,250,255,0)');
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(500, 58, 30, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 500, 58, 8, '#eafcff');
  }
  // a little constellation; its brightest star is a difference
  const stars = [[306, 96], [332, 122], [356, 142], [384, 128], [404, 158], [380, 184]];
  ctx.strokeStyle = 'rgba(190,215,255,.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  stars.forEach(([x, y], i) => {
    if (alt && i === 2) return; // DIFFERENCE: missing bright star
    const big = i === 2;
    circle(ctx, x, y, big ? 6.4 : 3.6, '#fff7d6');
    if (big) {
      ctx.strokeStyle = 'rgba(255,247,214,.85)';
      line(ctx, x - 14, y, x + 14, y, 'rgba(255,247,214,.85)', 2);
      line(ctx, x, y - 14, x, y + 14, 'rgba(255,247,214,.85)', 2);
    }
  });

  // hills and pine silhouettes
  poly(ctx, [[0, 330], [140, 282], [320, 316], [480, 278], [608, 318], [608, 420], [0, 420]], '#1d3350');
  poly(ctx, [[0, 368], [180, 330], [400, 358], [608, 336], [608, 440], [0, 440]], '#23402f');
  pine(ctx, 44, 392, 1.15, '#16301f');
  pine(ctx, 96, 402, 0.85, '#1a3a26');
  pine(ctx, 566, 398, 1.05, '#16301f');
  pine(ctx, 522, 408, 0.75, '#1a3a26');

  // the observatory: stone base, segmented dome, telescope in the slit
  ctx.fillStyle = '#8d99ae';
  ctx.fillRect(152, 332, 196, 140);
  ctx.fillStyle = '#7c8a9e';
  for (let y = 348; y < 468; y += 22) ctx.fillRect(152, y, 196, 3);
  for (let x = 176; x < 348; x += 34) ctx.fillRect(x, 332, 3, 140);
  ctx.fillStyle = '#5d6e8c';
  ctx.fillRect(144, 322, 212, 14);
  // dome
  ctx.beginPath();
  ctx.arc(250, 324, 98, Math.PI, 0);
  ctx.closePath();
  const domeGrad = ctx.createLinearGradient(152, 226, 348, 324);
  domeGrad.addColorStop(0, '#c7d3e2');
  domeGrad.addColorStop(0.55, '#93a7bf');
  domeGrad.addColorStop(1, '#6e84a0');
  ctx.fillStyle = domeGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,88,110,.55)';
  ctx.lineWidth = 2.2;
  for (const a of [0.22, 0.45, 0.68, 0.9, 1.12, 1.35]) {
    ctx.beginPath();
    ctx.moveTo(250, 324);
    ctx.lineTo(250 + Math.cos(Math.PI + a * Math.PI) * 98, 324 + Math.sin(Math.PI + a * Math.PI) * 98);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(250, 324, 66, Math.PI, 0);
  ctx.stroke();
  // slit and telescope tube angled at the stars
  poly(ctx, [[262, 324], [262, 232], [292, 240], [292, 324]], '#101d3d');
  ctx.save();
  ctx.translate(278, 286);
  ctx.rotate(-0.62);
  rr(ctx, -13, -86, 26, 104, 9);
  ctx.fillStyle = '#b23a48';
  ctx.fill();
  rr(ctx, -16, -92, 32, 18, 6);
  ctx.fillStyle = '#e9c46a';
  ctx.fill();
  circle(ctx, 0, -83, 9, '#bfe0ee');
  rr(ctx, -8, 16, 16, 20, 5);
  ctx.fillStyle = '#46586e';
  ctx.fill();
  ctx.restore();
  // door and windows — the left window is a difference
  rr(ctx, 232, 402, 38, 70, 16);
  ctx.fillStyle = '#4a3527';
  ctx.fill();
  circle(ctx, 262, 438, 3.4, '#ffd166');
  rr(ctx, 186, 382, 32, 42, 14);
  ctx.fillStyle = alt ? '#1a2740' : '#ffd166'; // DIFFERENCE: lit or dark
  ctx.fill();
  ctx.strokeStyle = '#46586e';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  line(ctx, 202, 382, 202, 424, '#46586e', 2.6);
  if (!alt) {
    const wg = ctx.createRadialGradient(202, 402, 4, 202, 402, 52);
    wg.addColorStop(0, 'rgba(255,209,102,.5)');
    wg.addColorStop(1, 'rgba(255,209,102,0)');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.arc(202, 402, 52, 0, Math.PI * 2); ctx.fill();
  }
  rr(ctx, 288, 382, 32, 42, 14);
  ctx.fillStyle = '#ffd166';
  ctx.fill();
  ctx.strokeStyle = '#46586e';
  ctx.stroke();
  line(ctx, 304, 382, 304, 424, '#46586e', 2.6);
  // window box flowers under the right window
  rr(ctx, 284, 424, 40, 10, 3);
  ctx.fillStyle = '#5d4030';
  ctx.fill();
  for (let i = 0; i < 5; i++) circle(ctx, 290 + i * 8, 423, 4.2, ['#ef476f', '#ffb703', '#c8a2c8'][i % 3]);

  // garden ground and the moonlit path
  ctx.fillStyle = vgrad(ctx, 428, 548, [[0, '#2c5a3c'], [1, '#1d4029']]);
  ctx.fillRect(0, 428, 608, 120);
  poly(ctx, [[228, 548], [268, 472], [292, 472], [348, 548]], '#cbbfa5');
  for (let i = 0; i < 5; i++) {
    const y = 486 + i * 15;
    const w = 34 + i * 13;
    ellipse(ctx, 286 + (i % 2) * 8 - 4, y, w / 2, 7.4, i % 2 ? '#b8a98e' : '#d8cbb2');
  }
  // picket fence along the back of the garden
  ctx.fillStyle = '#e8e2d4';
  for (let x = 8; x < 608; x += 26) {
    if (x > 140 && x < 360) continue;
    poly(ctx, [[x, 446], [x + 6, 436], [x + 12, 446], [x + 12, 472], [x, 472]], '#ddd5c2');
  }
  ctx.fillRect(0, 452, 140, 5);
  ctx.fillRect(362, 452, 246, 5);
  // flower beds and bushes
  for (const [bx, bw] of [[18, 150], [392, 196]]) {
    ellipse(ctx, bx + bw / 2, 512, bw / 2, 26, '#26503a');
    for (let i = 0; i < 42; i++) {
      const fx = bx + rng.range(8, bw - 8);
      const fy = 512 + rng.range(-18, 18);
      circle(ctx, fx, fy, rng.range(3, 5.6),
        ['#ef476f', '#ffb703', '#c8a2c8', '#f4f1de', '#ef8354'][i % 5]);
    }
  }
  for (const [bx, by, br] of [[120, 452, 30], [392, 448, 26], [560, 462, 34]]) {
    circle(ctx, bx, by, br, '#2c5a3c');
    circle(ctx, bx - br * 0.6, by + 8, br * 0.66, '#26503a');
    circle(ctx, bx + br * 0.6, by + 8, br * 0.7, '#33704a');
  }
  // grass tufts and mushrooms
  ctx.strokeStyle = '#3d8a58';
  ctx.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const gx = rng.range(6, 602);
    const gy = rng.range(470, 544);
    line(ctx, gx, gy, gx - 4, gy - 10, '#3d8a58', 2);
    line(ctx, gx + 3, gy, gx + 6, gy - 12, '#3d8a58', 2);
  }
  for (const [mx, my] of [[70, 528], [88, 536], [528, 530]]) {
    rr(ctx, mx - 3, my, 6, 10, 3);
    ctx.fillStyle = '#f4ead8';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx, my + 1, 10, Math.PI, 0);
    ctx.fillStyle = '#c0392b';
    ctx.fill();
    circle(ctx, mx - 4, my - 5, 2.2, '#fdf6e9');
    circle(ctx, mx + 4, my - 3, 1.8, '#fdf6e9');
  }
  // big oak on the right; the owl is a difference
  tree(ctx, 512, 430, 1.12, ['#26503a', '#2c5a3c', '#1d4029', '#33704a']);
  line(ctx, 512, 404, 452, 372, '#5d4030', 9);
  line(ctx, 512, 396, 566, 360, '#5d4030', 8);
  if (!alt) owl(ctx, 502, 298, t); // DIFFERENCE: the owl
  // smaller tree left, bench and signpost
  tree(ctx, 66, 452, 0.82, ['#26503a', '#2c5a3c', '#33704a']);
  ctx.fillStyle = '#7a5a3e';
  ctx.fillRect(356, 492, 76, 9);
  ctx.fillRect(356, 474, 76, 8);
  ctx.fillRect(362, 501, 8, 22);
  ctx.fillRect(418, 501, 8, 22);
  line(ctx, 212, 528, 212, 466, '#5d4030', 6);
  rr(ctx, 152, 458, 120, 24, 5);
  ctx.fillStyle = '#fdf6e9';
  ctx.fill();
  ctx.fillStyle = '#274067';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OBSERVATORY', 212, 474);
  poly(ctx, [[272, 458], [288, 470], [272, 482]], '#fdf6e9');
  // garden lanterns along the path — one's colour is a difference
  for (const [lx, ly, colour] of [
    [146, 472, alt ? '#7b5ea7' : '#e63946'], // DIFFERENCE: lantern colour
    [402, 470, '#ffb703'],
    [226, 520, '#2a9d8f'],
  ]) {
    line(ctx, lx, ly + 14, lx, ly + 44, '#3d2c22', 5);
    lantern(ctx, lx, ly, 15, colour);
  }
  // DIFFERENCE: the fox, sitting by the flower bed
  if (!alt) fox(ctx, 436, 482);
  // fireflies drifting over the garden (same drift in both panels)
  for (let i = 0; i < 26; i++) {
    const fx = 30 + rng.range(0, 548) + Math.sin(t * 0.9 + i * 2.4) * 12;
    const fy = 420 + rng.range(0, 104) + Math.cos(t * 1.2 + i * 1.7) * 8;
    const glow = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i * 1.9));
    circle(ctx, fx, fy, 2.6, `rgba(255,240,150,${glow})`);
    circle(ctx, fx, fy, 6.4, `rgba(255,240,150,${0.18 * glow})`);
  }
}
