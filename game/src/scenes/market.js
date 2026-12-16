// Level 2 — Market Street. Three stalls under striped awnings, lanterns
// strung overhead, a clock tower, shoppers, pigeons and a bicycle.
// `alt` (the right-hand panel) alters seven details.

import { createRandom } from '../random.js';
import { cat, circle, ellipse, lantern, line, poly, rr, tree, vgrad } from './draw.js';

export const MARKET_DIFFS = [
  { id: 'awning', x: 130, y: 314, r: 46, label: 'The left stall awning changes its stripe colour' },
  { id: 'lantern', x: 212, y: 96, r: 32, label: 'A lantern is missing from the string overhead' },
  { id: 'sign', x: 304, y: 188, r: 44, label: 'The middle shop sign reads differently' },
  { id: 'clock', x: 102, y: 160, r: 34, label: 'The bookshop clock tells a different time' },
  { id: 'cat', x: 78, y: 460, r: 34, label: 'The market cat changes colour' },
  { id: 'fruit', x: 316, y: 480, r: 38, label: 'The front crate holds different fruit' },
  { id: 'flowers', x: 564, y: 444, r: 32, label: 'The bicycle basket is full of flowers in one picture only' },
];

function person(ctx, x, y, s, shirt, trousers, skin, hair) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  line(ctx, -6, 34, -8, 62, trousers, 9);
  line(ctx, 6, 34, 9, 62, trousers, 9);
  ellipse(ctx, -9, 64, 7, 3.4, '#3a3a3a');
  ellipse(ctx, 10, 64, 7, 3.4, '#3a3a3a');
  rr(ctx, -14, -6, 28, 44, 11);
  ctx.fillStyle = shirt;
  ctx.fill();
  line(ctx, -13, 2, -24, 30, shirt, 8);
  line(ctx, 13, 2, 24, 28, shirt, 8);
  circle(ctx, -24, 32, 4.6, skin);
  circle(ctx, 24, 30, 4.6, skin);
  circle(ctx, 0, -20, 13, skin);
  ctx.beginPath();
  ctx.arc(0, -23, 13, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fillStyle = hair;
  ctx.fill();
  circle(ctx, -4.6, -19, 1.7, '#26313d');
  circle(ctx, 4.6, -19, 1.7, '#26313d');
  ctx.strokeStyle = '#26313d';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -14, 5, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.restore();
}

function shopfront(ctx, x, w, wall, sign, signBg, shutter) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, 118, w, 196);
  poly(ctx, [[x - 6, 122], [x + w / 2, 92], [x + w + 6, 122]], '#6b4a3a');
  // upstairs windows with shutters and flower boxes
  for (const wx of [x + 22, x + w - 58]) {
    rr(ctx, wx, 138, 36, 46, 4);
    ctx.fillStyle = '#bfe0ee';
    ctx.fill();
    ctx.strokeStyle = '#fdf6e9';
    ctx.lineWidth = 3;
    ctx.stroke();
    line(ctx, wx + 18, 138, wx + 18, 184, '#fdf6e9', 2.4);
    ctx.fillStyle = shutter;
    ctx.fillRect(wx - 13, 138, 11, 46);
    ctx.fillRect(wx + 38, 138, 11, 46);
    rr(ctx, wx - 3, 184, 42, 10, 3);
    ctx.fillStyle = '#7a4a3a';
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      circle(ctx, wx + 4 + i * 8, 183, 4.4, ['#e63946', '#ffb703', '#ef8354'][i % 3]);
      circle(ctx, wx + 8 + i * 8, 187, 3.6, '#3d9970');
    }
  }
  // sign board
  rr(ctx, x + w / 2 - 62, 206, 124, 34, 7);
  ctx.fillStyle = signBg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,220,.9)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = '#fff6dc';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(sign, x + w / 2, 230);
  // shop window and door below the sign
  rr(ctx, x + 18, 252, w - 92, 62, 5);
  ctx.fillStyle = '#9fd0e4';
  ctx.fill();
  ctx.strokeStyle = '#5d4030';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  line(ctx, x + 26, 306, x + 62, 258, 'rgba(255,255,255,.55)', 5);
  rr(ctx, x + w - 58, 250, 40, 64, 6);
  ctx.fillStyle = '#5d4030';
  ctx.fill();
  circle(ctx, x + w - 28, 284, 3, '#ffd166');
}

function stall(ctx, x, w, stripeA, stripeB, counter) {
  // posts and counter
  line(ctx, x + 8, 468, x + 8, 322, '#6b4a2f', 6);
  line(ctx, x + w - 8, 468, x + w - 8, 322, '#6b4a2f', 6);
  rr(ctx, x, 404, w, 66, 6);
  ctx.fillStyle = counter;
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  ctx.fillRect(x, 404, w, 10);
  for (let px = x + 16; px < x + w - 8; px += 26) line(ctx, px, 418, px, 462, 'rgba(0,0,0,.18)', 2.4);
  // striped awning with a scalloped valance
  const top = 286;
  const bot = 340;
  for (let i = 0; i < 8; i++) {
    const sx = x - 8 + (i * (w + 16)) / 8;
    const sw = (w + 16) / 8;
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    poly(ctx, [[sx + 10, top], [sx + sw + 10, top], [sx + sw, bot], [sx, bot]], ctx.fillStyle);
    ctx.beginPath();
    ctx.arc(sx + sw / 2, bot, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  line(ctx, x - 8, bot + 2, x + w + 8, bot + 2, 'rgba(0,0,0,.2)', 2.4);
}

function fruitPile(ctx, x, y, colours, r = 11) {
  const rows = [[0, 1, 2, 3], [0, 1, 2], [0, 1]];
  rows.forEach((row, ri) => {
    row.forEach((ci) => {
      const fx = x + ci * (r * 1.9) + ri * r * 0.95;
      const fy = y - ri * r * 1.55;
      circle(ctx, fx, fy, r, colours[(ci + ri) % colours.length]);
      circle(ctx, fx - r * 0.32, fy - r * 0.36, r * 0.3, 'rgba(255,255,255,.5)');
      line(ctx, fx, fy - r, fx + 3, fy - r - 5, '#5d4030', 2);
    });
  });
}

function crate(ctx, x, y, w, h) {
  rr(ctx, x, y, w, h, 4);
  ctx.fillStyle = '#a97c50';
  ctx.fill();
  ctx.strokeStyle = '#7c5836';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#7c5836', 2.2);
  line(ctx, x + 4, y + 4, x + w - 4, y + h - 4, 'rgba(124,88,54,.55)', 2);
}

export function drawMarket(ctx, t, alt) {
  const rng = createRandom(2202);
  // morning sky between the rooftops
  ctx.fillStyle = vgrad(ctx, 0, 200, [[0, '#8ec9e8'], [1, '#d9f0f7']]);
  ctx.fillRect(0, 0, 608, 548);
  circle(ctx, 66, 52, 24, '#fff3c4');
  // clock tower behind the right-hand shops
  ctx.fillStyle = '#e8d8bc';
  ctx.fillRect(488, 66, 64, 250);
  poly(ctx, [[482, 70], [520, 22], [558, 70]], '#46586e');
  circle(ctx, 520, 18, 5, '#e63946');
  circle(ctx, 520, 80, 10, '#33506e');
  ctx.strokeStyle = '#fdf6e9';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(520, 80, 10, 0, Math.PI * 2); ctx.stroke();
  rr(ctx, 508, 150, 24, 40, 11);
  ctx.fillStyle = '#33506e';
  ctx.fill();

  // shopfronts — the middle sign is a difference
  shopfront(ctx, 8, 188, '#f6dfc0', 'BOOKS', '#2a6f97', '#2a9d8f');
  shopfront(ctx, 208, 192, '#f9e8d8', alt ? 'CAFÉ' : 'BAKERY', '#b23a48', '#e9c46a');
  shopfront(ctx, 412, 188, '#dcead9', 'FLOWERS', '#3d7a4f', '#ef8354');
  // the bookshop clock, between its upstairs windows — its hands are a
  // difference: ten-past-ten in one picture, twenty-to-five in the other
  circle(ctx, 102, 160, 26, '#fdf6e9');
  ctx.strokeStyle = '#46586e';
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(102, 160, 26, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 102 + Math.sin(a) * 19, 160 - Math.cos(a) * 19,
      102 + Math.sin(a) * 23, 160 - Math.cos(a) * 23, '#46586e', 2.2);
  }
  const hourA = alt ? (4.66 / 12) * Math.PI * 2 : (10.16 / 12) * Math.PI * 2;
  const minA = alt ? (40 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(ctx, 102, 160, 102 + Math.sin(hourA) * 13, 160 - Math.cos(hourA) * 13, '#26313d', 4.6);
  line(ctx, 102, 160, 102 + Math.sin(minA) * 19, 160 - Math.cos(minA) * 19, '#26313d', 3.4);
  circle(ctx, 102, 160, 3.6, '#e63946');

  // lantern strings overhead — one lantern is a difference
  const strings = [
    { x1: -6, y1: 34, x2: 330, y2: 52, sag: 58, n: 7, skip: 4 },
    { x1: 280, y1: 44, x2: 614, y2: 26, sag: 52, n: 7, skip: -1 },
  ];
  const lanternColours = ['#e63946', '#ffb703', '#2a9d8f', '#ef8354', '#f4f1de'];
  for (const s of strings) {
    ctx.strokeStyle = 'rgba(50,60,75,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x1, s.y1);
    ctx.quadraticCurveTo((s.x1 + s.x2) / 2, Math.max(s.y1, s.y2) + s.sag, s.x2, s.y2);
    ctx.stroke();
    for (let i = 0; i < s.n; i++) {
      if (alt && i === s.skip) continue; // DIFFERENCE: missing lantern
      const u = (i + 0.5) / s.n;
      const mt = 1 - u;
      const lx = mt * mt * s.x1 + 2 * mt * u * ((s.x1 + s.x2) / 2) + u * u * s.x2;
      const ly = mt * mt * s.y1 + 2 * mt * u * (Math.max(s.y1, s.y2) + s.sag) + u * u * s.y2;
      const sway = Math.sin(t * 1.6 + i * 1.7 + s.x1) * 2.4;
      lantern(ctx, lx + sway, ly + 20, 13, lanternColours[i % lanternColours.length], false);
    }
  }

  // cobbled street
  ctx.fillStyle = '#b8a894';
  ctx.fillRect(0, 462, 608, 86);
  ctx.fillStyle = '#c9bba4';
  ctx.fillRect(0, 462, 608, 8);
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 15; i++) {
      const cx = 14 + i * 42 + (row % 2) * 20 + rng.range(-3, 3);
      const cy = 482 + row * 18;
      ellipse(ctx, cx, cy, 18, 7.4, row % 2 ? '#c2b198' : '#ad9c82');
    }
  }

  // three stalls — the left awning is a difference
  stall(ctx, 30, 196, alt ? '#2a6f97' : '#e63946', '#fdf6e9', '#8a5a3b');
  stall(ctx, 238, 176, '#2a9d8f', '#fdf6e9', '#7a4a3a');
  stall(ctx, 424, 162, '#e9a13b', '#fdf6e9', '#8a5a3b');
  // left stall: bread and cakes
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 66 + i * 42, 392, 18, 10, '#e0a458');
    line(ctx, 56 + i * 42, 388, 64 + i * 42, 384, '#b97e36', 2.4);
    line(ctx, 68 + i * 42, 388, 76 + i * 42, 384, '#b97e36', 2.4);
  }
  for (let i = 0; i < 3; i++) {
    rr(ctx, 74 + i * 52, 356, 34, 20, 4);
    ctx.fillStyle = ['#f6b8c1', '#fdf0d5', '#c8a2c8'][i];
    ctx.fill();
    circle(ctx, 91 + i * 52, 352, 6, '#e63946');
  }
  // centre stall: fruit pyramids and jars, keeper behind
  person(ctx, 326, 330, 0.92, '#fdf6e9', '#5d6e8c', '#c98a5e', '#3a2c22');
  poly(ctx, [[310, 306], [342, 306], [336, 288], [316, 288]], '#fdf6e9'); // chef-ish cap
  fruitPile(ctx, 262, 396, ['#e63946', '#c92a3a', '#ef476f']);
  fruitPile(ctx, 344, 396, ['#f4a259', '#e8873a', '#ffb703']);
  for (let i = 0; i < 3; i++) {
    rr(ctx, 386, 362 + i * 2, 16, 26, 4);
    ctx.fillStyle = ['#e63946', '#ffb703', '#2a9d8f'][i];
    ctx.fill();
    ctx.fillStyle = '#5d4030';
    ctx.fillRect(388, 356 + i * 2, 12, 7);
  }
  // right stall: flower buckets
  for (let b = 0; b < 3; b++) {
    const bx = 452 + b * 52;
    poly(ctx, [[bx, 404], [bx + 38, 404], [bx + 32, 368], [bx + 6, 368]], '#5d7a8c');
    for (let f = 0; f < 6; f++) {
      const fx = bx + 6 + (f % 3) * 14 + rng.range(-2, 2);
      const fy = 356 - Math.floor(f / 3) * 16 + rng.range(-2, 2);
      line(ctx, bx + 19, 372, fx, fy + 6, '#3d7a4f', 2.2);
      circle(ctx, fx, fy, 7.6, ['#ef476f', '#ffb703', '#c8a2c8', '#e63946'][(f + b) % 4]);
      circle(ctx, fx, fy, 3, '#fff3c4');
    }
  }
  // hanging sign on the centre stall
  line(ctx, 326, 340, 326, 352, '#5d4030', 2.4);
  rr(ctx, 292, 352, 68, 20, 5);
  ctx.fillStyle = '#33506e';
  ctx.fill();
  ctx.fillStyle = '#fff6dc';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('FRESH!', 326, 366);

  // shoppers and a child with a balloon
  person(ctx, 168, 452, 1.06, '#2a6f97', '#33415c', '#e8b48c', '#26313d');
  rr(ctx, 192, 492, 26, 32, 4);
  ctx.fillStyle = '#e9c46a';
  ctx.fill();
  line(ctx, 198, 492, 205, 480, '#8a6d2f', 2.4);
  line(ctx, 212, 492, 205, 480, '#8a6d2f', 2.4);
  person(ctx, 238, 478, 0.72, '#ef476f', '#7a4a8c', '#8a5a3b', '#1d1d1d');
  const balloonBob = Math.sin(t * 1.8) * 4;
  line(ctx, 256, 502, 282, 448 + balloonBob, 'rgba(60,60,60,.7)', 1.6);
  ellipse(ctx, 284, 428 + balloonBob, 17, 21, '#e63946');
  ellipse(ctx, 278, 420 + balloonBob, 6, 9, 'rgba(255,255,255,.55)');
  poly(ctx, [[280, 448 + balloonBob], [288, 448 + balloonBob], [284, 455 + balloonBob]], '#c92a3a');
  person(ctx, 432, 458, 1.02, '#3d7a4f', '#5d4030', '#f0c8a0', '#6b4a2f');

  // crates, planters, pigeons
  crate(ctx, 40, 492, 76, 44);
  crate(ctx, 118, 506, 56, 32);
  // DIFFERENCE: the cat on the crate, ginger or grey
  cat(ctx, 78, 460, 1.0, alt ? '#8d99ae' : '#e8873a', alt ? '#5d6e8c' : '#b95e1e');
  tree(ctx, 596, 470, 0.62, ['#3d9970', '#2f7d5c', '#57b585']);
  rr(ctx, 578, 514, 36, 26, 5);
  ctx.fillStyle = '#b23a48';
  ctx.fill();
  for (const [px, py, flip] of [[150, 532, 1], [196, 540, -1], [470, 538, 1]]) {
    ellipse(ctx, px, py, 13, 8, '#8d99ae');
    circle(ctx, px + 12 * flip, py - 7, 6, '#6e7f96');
    poly(ctx, [[px + 17 * flip, py - 7], [px + 24 * flip, py - 5], [px + 17 * flip, py - 3]], '#e9a13b');
    poly(ctx, [[px - 12 * flip, py - 2], [px - 24 * flip, py - 8], [px - 20 * flip, py + 3]], '#6e7f96');
    circle(ctx, px + 13 * flip, py - 8, 1.6, '#1d1d1d');
  }

  // DIFFERENCE: front crate of apples, or oranges
  crate(ctx, 278, 492, 84, 42);
  fruitPile(ctx, 292, 494, alt ? ['#f4842c', '#e8873a', '#f4a259'] : ['#d62828', '#e63946', '#c92a3a'], 12);

  // bicycle leaning at the right, basket of flowers (a difference)
  ctx.strokeStyle = '#26313d';
  ctx.lineWidth = 4;
  for (const wx of [486, 560]) {
    ctx.beginPath(); ctx.arc(wx, 508, 27, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(ctx, wx, 508, wx + Math.cos(a) * 25, 508 + Math.sin(a) * 25, 'rgba(38,49,61,.45)', 1.6);
    }
    circle(ctx, wx, 508, 4, '#26313d');
  }
  line(ctx, 486, 508, 518, 462, '#b23a48', 5);
  line(ctx, 518, 462, 556, 466, '#b23a48', 5);
  line(ctx, 556, 466, 560, 508, '#b23a48', 5);
  line(ctx, 518, 462, 524, 508, '#b23a48', 5);
  line(ctx, 486, 508, 524, 508, '#b23a48', 4);
  line(ctx, 510, 462, 506, 448, '#26313d', 4.4);
  ellipse(ctx, 504, 446, 14, 5, '#5d4030');
  line(ctx, 556, 466, 564, 446, '#26313d', 4.4);
  line(ctx, 552, 444, 576, 440, '#26313d', 4);
  poly(ctx, [[542, 452], [588, 452], [580, 482], [550, 482]], '#a97c50');
  ctx.strokeStyle = '#7c5836';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 4; i++) line(ctx, 548 + i * 11, 452, 552 + i * 9, 482, '#7c5836', 2);
  if (!alt) { // DIFFERENCE: flowers in the basket
    for (let f = 0; f < 7; f++) {
      const fx = 548 + (f % 4) * 11 + rng.range(-2, 2);
      const fy = 444 - Math.floor(f / 4) * 13 + rng.range(-2, 2);
      circle(ctx, fx, fy, 7.4, ['#ef476f', '#ffb703', '#e63946', '#c8a2c8'][f % 4]);
      circle(ctx, fx, fy, 2.8, '#fff3c4');
      circle(ctx, fx + 6, fy + 5, 4.4, '#3d9970');
    }
  }
}
