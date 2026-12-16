// Level 1 — Dawn Harbour. A lighthouse, a row of harbour houses, bunting,
// boats and gulls at first light. The right-hand panel is the same drawing
// with seven details altered; `alt` switches each of them.

import { createRandom } from '../random.js';
import { bunting, cat, circle, cloud, ellipse, gull, line, poly, rr, vgrad } from './draw.js';

export const HARBOUR_DIFFS = [
  { id: 'lamp', x: 86, y: 104, r: 38, label: 'The lighthouse lamp is lit in one picture and dark in the other' },
  { id: 'gull', x: 452, y: 72, r: 32, label: 'A gull is missing from the dawn sky' },
  { id: 'roof', x: 356, y: 234, r: 42, label: 'The middle house has a different-coloured roof' },
  { id: 'smoke', x: 520, y: 166, r: 34, label: 'Chimney smoke rises in one picture only' },
  { id: 'flag', x: 332, y: 326, r: 32, label: 'The sailboat flies a red pennant in one picture only' },
  { id: 'cat', x: 196, y: 366, r: 32, label: 'The harbour cat is sitting on the quay in one picture only' },
  { id: 'buoy', x: 118, y: 498, r: 34, label: 'The channel buoy changes colour' },
];

function house(ctx, x, w, top, wall, roof, litWindows) {
  const base = 346;
  ctx.fillStyle = wall;
  ctx.fillRect(x, top + 26, w, base - top - 26);
  poly(ctx, [[x - 7, top + 30], [x + w / 2, top], [x + w + 7, top + 30]], roof);
  ctx.fillStyle = 'rgba(0,0,0,.14)';
  ctx.fillRect(x, base - 8, w, 8);
  // door and windows
  rr(ctx, x + w / 2 - 10, base - 42, 20, 42, 8);
  ctx.fillStyle = '#5d4030';
  ctx.fill();
  circle(ctx, x + w / 2 + 5, base - 21, 2.4, '#ffd166');
  const wins = [[x + 12, top + 48], [x + w - 30, top + 48], [x + 12, top + 86], [x + w - 30, top + 86]];
  wins.forEach(([wx, wy], i) => {
    if (wy + 24 > base - 6) return;
    rr(ctx, wx, wy, 18, 24, 3);
    ctx.fillStyle = litWindows.includes(i) ? '#ffd166' : '#33506e';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2;
    ctx.stroke();
    line(ctx, wx + 9, wy, wx + 9, wy + 24, 'rgba(255,255,255,.75)', 1.6);
  });
}

function lampPost(ctx, x) {
  line(ctx, x, 388, x, 292, '#2c3e50', 5);
  line(ctx, x - 12, 388, x + 12, 388, '#2c3e50', 5);
  const g = ctx.createRadialGradient(x, 282, 2, x, 282, 34);
  g.addColorStop(0, 'rgba(255,209,102,.85)');
  g.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, 282, 34, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x, 282, 9, '#ffe3a3');
  poly(ctx, [[x - 13, 276], [x, 262], [x + 13, 276]], '#2c3e50');
}

function sailboat(ctx, alt, t) {
  const bob = Math.sin(t * 1.3) * 3;
  ctx.save();
  ctx.translate(0, bob);
  // reflection
  ellipse(ctx, 332, 512, 86, 10, 'rgba(255,255,255,.16)');
  // mast and rigging
  line(ctx, 332, 470, 332, 326, '#6b4a2f', 5);
  line(ctx, 332, 330, 262, 468, 'rgba(60,50,40,.6)', 1.6);
  line(ctx, 332, 330, 404, 468, 'rgba(60,50,40,.6)', 1.6);
  // sails: big cream mainsail with a coral stripe, smaller jib
  poly(ctx, [[338, 338], [338, 462], [402, 462]], '#fdf3dd');
  poly(ctx, [[338, 420], [338, 446], [382, 446]], '#ef8354');
  poly(ctx, [[326, 344], [326, 462], [268, 462]], '#f7e7c8');
  poly(ctx, [[326, 428], [326, 450], [288, 450]], '#2a9d8f');
  // DIFFERENCE: red pennant at the masthead (left picture only)
  if (!alt) {
    const wave = Math.sin(t * 5) * 3;
    poly(ctx, [[332, 318], [332, 336], [366, 327 + wave]], '#e63946');
  }
  // hull
  poly(ctx, [[252, 466], [416, 466], [392, 498], [278, 498]], '#b23a48');
  ctx.fillStyle = '#8c2b38';
  ctx.fillRect(252, 466, 164, 9);
  for (const px of [292, 324, 356]) circle(ctx, px, 484, 6, '#ffe3a3');
  ctx.restore();
}

export function drawHarbour(ctx, t, alt) {
  const rng = createRandom(1101); // reseeded: both panels scatter identically
  // dawn sky
  ctx.fillStyle = vgrad(ctx, 0, 320, [[0, '#6fa8cf'], [0.55, '#f2b879'], [1, '#ffd9a0']]);
  ctx.fillRect(0, 0, 608, 548);
  // sun and glow, low over the rooftops
  const sg = ctx.createRadialGradient(548, 84, 8, 548, 84, 110);
  sg.addColorStop(0, 'rgba(255,236,180,.95)');
  sg.addColorStop(1, 'rgba(255,236,180,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(420, 0, 188, 220);
  circle(ctx, 548, 84, 30, '#fff3c4');
  circle(ctx, 548, 84, 24, '#ffe89a');
  cloud(ctx, 150, 62, 0.9, 'rgba(255,240,225,.92)');
  cloud(ctx, 330, 44, 0.7, 'rgba(255,240,225,.85)');
  cloud(ctx, 470, 128, 0.62, 'rgba(255,233,214,.8)');
  // gulls — one of them is a difference
  gull(ctx, 196, 108, 1.05, t, 0);
  gull(ctx, 262, 76, 0.85, t, 2);
  gull(ctx, 368, 118, 0.75, t, 4);
  if (!alt) gull(ctx, 452, 72, 1.3, t, 1); // DIFFERENCE: missing gull
  gull(ctx, 540, 168, 0.7, t, 3);
  // distant headland
  poly(ctx, [[0, 300], [120, 252], [300, 282], [470, 246], [608, 288], [608, 348], [0, 348]], '#4a7a8c');
  poly(ctx, [[0, 322], [180, 286], [400, 310], [608, 292], [608, 348], [0, 348]], '#3b6779');

  // harbour houses (the middle roof and one chimney smoke are differences)
  house(ctx, 138, 76, 222, '#f4e3c2', '#7a4a3a', [0, 3]);
  house(ctx, 222, 84, 204, '#e8b4a0', '#5d6e8c', [1]);
  house(ctx, 314, 84, 196, '#fdf0d5', alt ? '#2a9d8f' : '#c0392b', [0, 2, 3]); // DIFFERENCE: roof colour
  house(ctx, 406, 78, 214, '#cfe3d8', '#7a4a3a', [2]);
  house(ctx, 492, 84, 206, '#f2d5b8', '#5d6e8c', [0, 1]);
  // chimneys
  ctx.fillStyle = '#8a5a4a';
  ctx.fillRect(168, 206, 16, 30);
  ctx.fillRect(512, 188, 17, 32);
  if (!alt) { // DIFFERENCE: chimney smoke
    for (let i = 0; i < 5; i++) {
      const drift = Math.sin(t * 0.9 + i) * 4;
      circle(ctx, 520 + drift + i * 5, 176 - i * 15, 8 + i * 3.4, `rgba(250,248,245,${0.88 - i * 0.13})`);
    }
  }
  // church spire peeking between houses
  poly(ctx, [[296, 236], [306, 176], [316, 236]], '#46586e');
  circle(ctx, 306, 222, 7, '#ffd166');

  // quay
  ctx.fillStyle = '#9a8b7a';
  ctx.fillRect(0, 346, 608, 48);
  ctx.fillStyle = '#b3a28c';
  ctx.fillRect(0, 346, 608, 10);
  ctx.strokeStyle = 'rgba(70,58,44,.35)';
  ctx.lineWidth = 1.6;
  for (let x = 24; x < 608; x += 48) line(ctx, x, 356, x - 8, 394, 'rgba(70,58,44,.3)', 1.6);
  // bunting and lamps along the quay
  lampPost(ctx, 150);
  lampPost(ctx, 392);
  lampPost(ctx, 574);
  bunting(ctx, 150, 288, 392, 288, ['#e63946', '#ffb703', '#2a9d8f', '#f4f1de', '#ef8354'], 30, 19);
  bunting(ctx, 392, 288, 574, 288, ['#2a9d8f', '#f4f1de', '#e63946', '#ffb703'], 26, 18);
  // crates, barrels, coiled rope, signpost
  ctx.fillStyle = '#a97c50';
  ctx.fillRect(232, 356, 34, 32);
  ctx.fillRect(242, 328, 30, 28);
  ctx.strokeStyle = '#7c5836';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(232, 356, 34, 32);
  ctx.strokeRect(242, 328, 30, 28);
  line(ctx, 232, 356, 266, 388, '#7c5836', 2);
  for (const bx of [436, 466]) {
    rr(ctx, bx, 352, 26, 38, 7);
    ctx.fillStyle = '#8a5a3b';
    ctx.fill();
    ctx.strokeStyle = '#5d4030';
    ctx.lineWidth = 2.4;
    line(ctx, bx + 1, 362, bx + 25, 362, '#5d4030', 2.4);
    line(ctx, bx + 1, 380, bx + 25, 380, '#5d4030', 2.4);
  }
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(540, 384, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(540, 384, 7, 0, Math.PI * 2); ctx.stroke();
  // fisherman with a rod, and the harbour cat (a difference)
  circle(ctx, 508, 330, 8, '#e8b48c');
  poly(ctx, [[496, 326], [520, 326], [514, 316], [502, 316]], '#e9c46a');
  rr(ctx, 499, 338, 18, 34, 7);
  ctx.fillStyle = '#2a6f97';
  ctx.fill();
  line(ctx, 514, 346, 566, 314, '#6b4a2f', 2.6);
  line(ctx, 566, 314, 566, 372, 'rgba(255,255,255,.8)', 1.2);
  circle(ctx, 566, 374, 3, '#e63946');
  if (!alt) cat(ctx, 196, 366, 0.92, '#e8873a', '#b95e1e'); // DIFFERENCE: the cat

  // lighthouse on its rocks, in front of the houses' left end
  poly(ctx, [[18, 396], [52, 340], [96, 330], [138, 356], [152, 396]], '#5d6e7e');
  poly(ctx, [[40, 396], [78, 352], [122, 366], [138, 396]], '#4a5a6a');
  for (let i = 0; i < 5; i++) {
    const y = 322 - i * 38;
    const wTop = 30 - i * 2.2;
    const wBot = 32.2 - i * 2.2;
    poly(ctx, [[86 - wBot, y], [86 + wBot, y], [86 + wTop, y - 38], [86 - wTop, y - 38]],
      i % 2 === 0 ? '#e63946' : '#fdf6e9');
  }
  rr(ctx, 78, 288, 16, 24, 7);
  ctx.fillStyle = '#33506e';
  ctx.fill();
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(56, 124, 60, 10); // gallery
  for (let x = 58; x <= 112; x += 9) line(ctx, x, 124, x, 112, '#2c3e50', 2.4);
  // DIFFERENCE: lamp lit with a beam, or dark
  if (!alt) {
    const beam = ctx.createLinearGradient(86, 104, 420, 190);
    beam.addColorStop(0, 'rgba(255,224,130,.55)');
    beam.addColorStop(1, 'rgba(255,224,130,0)');
    ctx.fillStyle = beam;
    poly(ctx, [[98, 96], [430, 150], [430, 236], [98, 114]], beam);
    const lg = ctx.createRadialGradient(86, 104, 2, 86, 104, 46);
    lg.addColorStop(0, 'rgba(255,230,150,.95)');
    lg.addColorStop(1, 'rgba(255,230,150,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(86, 104, 46, 0, Math.PI * 2); ctx.fill();
  }
  rr(ctx, 68, 86, 36, 38, 4);
  ctx.fillStyle = alt ? '#22303f' : '#ffe89a';
  ctx.fill();
  ctx.strokeStyle = '#2c3e50';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  line(ctx, 86, 86, 86, 124, '#2c3e50', 3);
  poly(ctx, [[62, 88], [86, 58], [110, 88]], '#2c3e50');
  circle(ctx, 86, 56, 5, '#e63946');
  // harbour signpost, in front of the lighthouse rocks
  line(ctx, 96, 392, 96, 336, '#5d4030', 5);
  rr(ctx, 58, 330, 78, 21, 4);
  ctx.fillStyle = '#fdf6e9';
  ctx.fill();
  ctx.strokeStyle = '#5d4030';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#33506e';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HARBOUR', 97, 341);

  // sea
  ctx.fillStyle = vgrad(ctx, 394, 548, [[0, '#2a7f9e'], [1, '#175d7d']]);
  ctx.fillRect(0, 394, 608, 154);
  ctx.fillStyle = 'rgba(255,217,160,.5)';
  ctx.fillRect(0, 394, 608, 5);
  // sun glitter and wave sparkles (identical scatter in both panels)
  for (let i = 0; i < 90; i++) {
    const x = rng.range(6, 602);
    const y = rng.range(404, 540);
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.7 + i * 1.3));
    ctx.strokeStyle = `rgba(255,240,210,${0.34 * tw})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rng.range(10, 26), y);
    ctx.stroke();
  }
  // small fishing boat, left
  const bob2 = Math.sin(t * 1.6 + 2) * 2.4;
  ctx.save();
  ctx.translate(0, bob2);
  poly(ctx, [[150, 470], [252, 470], [234, 494], [168, 494]], '#2a9d8f');
  ctx.fillStyle = '#1f7a6e';
  ctx.fillRect(150, 470, 102, 8);
  line(ctx, 200, 470, 200, 424, '#6b4a2f', 4);
  poly(ctx, [[204, 428], [204, 464], [238, 464]], '#fdf3dd');
  circle(ctx, 182, 456, 7, '#e8b48c');
  rr(ctx, 174, 462, 16, 14, 5);
  ctx.fillStyle = '#e9c46a';
  ctx.fill();
  ctx.restore();
  sailboat(ctx, alt, t);
  // rowboat, right, with oars shipped
  const bob3 = Math.sin(t * 1.4 + 4) * 2.6;
  ctx.save();
  ctx.translate(0, bob3);
  ellipse(ctx, 516, 534, 62, 8, 'rgba(255,255,255,.15)');
  poly(ctx, [[452, 502], [582, 502], [560, 528], [476, 528]], '#7a4a3a');
  ctx.fillStyle = '#96604a';
  ctx.fillRect(452, 502, 130, 8);
  line(ctx, 492, 500, 462, 478, '#a97c50', 4);
  line(ctx, 540, 500, 572, 480, '#a97c50', 4);
  rr(ctx, 500, 488, 34, 16, 4);
  ctx.fillStyle = '#c9a86a';
  ctx.fill();
  ctx.restore();
  // DIFFERENCE: channel buoy, red-and-white or green-and-white
  const bob4 = Math.sin(t * 1.9 + 1) * 3;
  ctx.save();
  ctx.translate(118, 498 + bob4);
  ellipse(ctx, 0, 26, 30, 6, 'rgba(255,255,255,.25)');
  poly(ctx, [[-17, 22], [17, 22], [11, -6], [-11, -6]], alt ? '#2a9d5f' : '#e63946');
  ctx.fillStyle = '#fdf6e9';
  ctx.fillRect(-14, 4, 28, 9);
  line(ctx, 0, -6, 0, -24, '#2c3e50', 4);
  circle(ctx, 0, -29, 7, alt ? '#2a9d5f' : '#e63946');
  ctx.restore();
}
