// The renderer: HUD, the twin panels with their rings, buttons and the
// title / pause / level-clear / win overlays. It only reads game state.

import { BAR_Y, BUTTONS, HUD_H, LEVEL_DOTS, PALETTE, PANEL, RULES, VIEW } from './config.js';
import { SCREEN, formatTime, foundCount, level, remaining, totalFound } from './game.js';
import { LEVELS } from './scenes/levels.js';
import { circle, rr } from './scenes/draw.js';

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';

function text(ctx, str, x, y, size, colour, align = 'left', weight = 'bold', font = FONT) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawHud(ctx, s) {
  const g = ctx.createLinearGradient(0, 0, 0, HUD_H);
  g.addColorStop(0, PALETTE.hudBg2);
  g.addColorStop(1, PALETTE.hudBg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, HUD_H);
  ctx.fillStyle = PALETTE.accent;
  ctx.fillRect(0, HUD_H - 4, VIEW.width, 4);

  text(ctx, 'TWIN HARBOURS', 22, 30, 27, PALETTE.paper, 'left', 'bold', SERIF);
  text(ctx, 'spot the seven', 24, 58, 16, PALETTE.accent, 'left', 'bold', SERIF);
  text(ctx, level(s).name, 24, 86, 19, '#ffffff');

  // found dots + count
  for (let i = 0; i < RULES.diffsPerLevel; i++) {
    const x = 330 + i * 34;
    circle(ctx, x, 34, 12, i < foundCount(s) ? PALETTE.good : 'rgba(255,255,255,.16)');
    if (i < foundCount(s)) text(ctx, '✓', x, 35, 15, '#ffffff', 'center');
  }
  text(ctx, `Found ${foundCount(s)} / ${RULES.diffsPerLevel}`, 330 - 14, 66, 19, '#ffffff');
  text(ctx, `Mistakes ${s.mistakes}`, 330 - 14, 90, 16, PALETTE.muted);

  // the big remaining counter, dead centre — the number that matters
  const left = remaining(s);
  rr(ctx, 556, 12, 168, 82, 16);
  ctx.fillStyle = left === 0 ? PALETTE.good : PALETTE.accent;
  ctx.fill();
  text(ctx, String(left), 612, 52, 58, left === 0 ? '#ffffff' : PALETTE.accentInk, 'center');
  text(ctx, left === 1 ? 'LEFT!' : 'LEFT', 678, 44, 24, left === 0 ? '#ffffff' : PALETTE.accentInk, 'center');
  text(ctx, 'to find', 678, 70, 15, left === 0 ? '#eafff2' : PALETTE.accentInk, 'center');

  // clock, score, hints
  text(ctx, 'TIME', 770, 26, 14, PALETTE.muted);
  text(ctx, formatTime(s.elapsed), 770, 54, 32, '#ffffff');
  text(ctx, 'SCORE', 920, 26, 14, PALETTE.muted);
  text(ctx, String(s.score), 920, 54, 32, PALETTE.accent);
  text(ctx, 'HINTS', 1090, 26, 14, PALETTE.muted);
  for (let i = 0; i < RULES.hintsPerGame; i++) {
    text(ctx, '✦', 1102 + i * 34, 54, 30, i < s.hintsLeft ? '#ffd166' : 'rgba(255,255,255,.22)', 'center');
  }
  text(ctx, `total found ${totalFound(s)} / ${RULES.diffsPerLevel * LEVELS.length}`,
    1258, 88, 16, PALETTE.muted, 'right');
  text(ctx, 'click either picture', 770, 88, 16, PALETTE.muted);
}

function drawPanel(ctx, s, panel) {
  const x0 = panel === 'left' ? PANEL.leftX : PANEL.rightX;
  const alt = panel === 'right';
  ctx.save();
  rr(ctx, x0, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.clip();
  ctx.translate(x0, PANEL.y);
  level(s).draw(ctx, s.t, alt);
  // found rings, on both panels
  for (const d of level(s).diffs) {
    if (!s.found[s.levelIdx].has(d.id)) continue;
    const age = s.t - (s.foundAt[`${s.levelIdx}:${d.id}`] ?? s.t - 1);
    const pop = age < 0.35 ? 1 + (0.35 - age) * 1.1 : 1;
    const r = (d.r + 6) * pop;
    ctx.strokeStyle = 'rgba(255,255,255,.92)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = PALETTE.good;
    ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, d.x + r * 0.72, d.y - r * 0.72, 13, PALETTE.good);
    text(ctx, '✓', d.x + r * 0.72, d.y - r * 0.72 + 1, 16, '#ffffff', 'center');
  }
  // hint pulse
  if (s.hintPulse && s.hintPulse.level === s.levelIdx) {
    const d = level(s).diffs.find((q) => q.id === s.hintPulse.diffId);
    if (d) {
      const phase = (s.t - s.hintPulse.startedAt) % 0.9;
      for (const k of [0, 0.45]) {
        const u = (phase + k) % 0.9 / 0.9;
        ctx.strokeStyle = `rgba(255,183,3,${0.95 - u * 0.75})`;
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 9]);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + 12 + u * 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      text(ctx, '✦', d.x, d.y - d.r - 24, 30, PALETTE.accent, 'center');
    }
  }
  // wrong-click X flash
  if (s.wrongFlash && s.wrongFlash.panel === panel) {
    const { x, y } = s.wrongFlash;
    const age = s.t - s.wrongFlash.startedAt;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.9);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx * 17, y + dy * 17);
      ctx.stroke();
    }
    ctx.strokeStyle = PALETTE.bad;
    ctx.lineWidth = 5.4;
    for (const [dx, dy] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx * 17, y + dy * 17);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // frame and caption chip
  rr(ctx, x0, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  const label = panel === 'left' ? 'A · ORIGINAL' : 'B · THE TWIN';
  ctx.font = `bold 15px ${FONT}`;
  const w = ctx.measureText(label).width + 28;
  rr(ctx, x0 + 14, PANEL.y + 12, w, 30, 15);
  ctx.fillStyle = 'rgba(22,40,63,.82)';
  ctx.fill();
  text(ctx, label, x0 + 14 + w / 2, PANEL.y + 28, 15, '#ffffff', 'center');
}

function buttonLabel(s, b, muted) {
  if (b.id === 'hint') return `Hint ✦ ${s.hintsLeft} (H)`;
  if (b.id === 'pause') return s.screen === SCREEN.PAUSED ? 'Resume (P)' : 'Pause (P)';
  if (b.id === 'mute') return muted ? 'Sound: Off' : 'Sound: On';
  if (b.id === 'next') {
    if (s.screen === SCREEN.WIN) return 'Play again ▸';
    if (s.screen === SCREEN.LEVEL_CLEAR) return `Next: ${LEVELS[s.levelIdx + 1].short} ▸`;
    return 'Next level ▸';
  }
  return b.label;
}

function buttonEnabled(s, b) {
  if (b.id === 'next') return s.screen === SCREEN.LEVEL_CLEAR || s.screen === SCREEN.WIN;
  if (b.id === 'hint') return s.screen === SCREEN.PLAYING && s.hintsLeft > 0;
  return true;
}

function drawBar(ctx, s, muted) {
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, BAR_Y, VIEW.width, VIEW.height - BAR_Y);
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  ctx.fillRect(0, BAR_Y, VIEW.width, 2);
  for (const b of BUTTONS) {
    const enabled = buttonEnabled(s, b);
    const hero = b.id === 'next' && enabled;
    rr(ctx, b.x, b.y, b.w, b.h, 12);
    ctx.fillStyle = hero ? PALETTE.good : enabled ? '#26476e' : 'rgba(255,255,255,.07)';
    ctx.fill();
    ctx.strokeStyle = hero ? '#bff0d2' : 'rgba(255,255,255,.28)';
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, buttonLabel(s, b, muted), b.x + b.w / 2, b.y + b.h / 2 + 1, 19,
      enabled ? '#ffffff' : 'rgba(255,255,255,.38)', 'center');
  }
  // level dots
  for (const dot of LEVEL_DOTS) {
    const unlocked = dot.level < s.unlocked;
    const current = dot.level === s.levelIdx;
    circle(ctx, dot.x, dot.y, dot.r, current ? PALETTE.accent : unlocked ? '#26476e' : 'rgba(255,255,255,.08)');
    ctx.strokeStyle = current ? '#fff3c4' : 'rgba(255,255,255,.3)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2); ctx.stroke();
    text(ctx, unlocked ? String(dot.level + 1) : '🔒', dot.x, dot.y + 1,
      unlocked ? 18 : 13, current ? PALETTE.accentInk : unlocked ? '#ffffff' : 'rgba(255,255,255,.4)', 'center');
  }
  text(ctx, 'levels', 770 + 52, BAR_Y + 84 - 14, 13, PALETTE.muted, 'center');
}

function card(ctx, w, h) {
  const x = (VIEW.width - w) / 2;
  const y = (VIEW.height - h) / 2 + 26;
  ctx.fillStyle = 'rgba(10,20,36,.55)';
  ctx.fillRect(0, HUD_H, VIEW.width, VIEW.height - HUD_H);
  rr(ctx, x + 6, y + 10, w, h, 22);
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.fill();
  rr(ctx, x, y, w, h, 22);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 4;
  ctx.stroke();
  return { x, y, w, h, cx: VIEW.width / 2 };
}

function drawTitle(ctx, s) {
  const c = card(ctx, 760, 470);
  text(ctx, 'Twin Harbours', c.cx, c.y + 62, 58, PALETTE.ink, 'center', 'bold', SERIF);
  text(ctx, '— SPOT THE SEVEN —', c.cx, c.y + 108, 21, '#b23a48', 'center', 'bold', SERIF);
  const lines = [
    'Two pictures, side by side. They look identical…',
    'but seven details differ in every scene.',
    'Click a difference on either picture to ring it on both.',
    'Wrong clicks cost 5 seconds. You have 3 hints for the whole game.',
  ];
  lines.forEach((ln, i) => text(ctx, ln, c.cx, c.y + 152 + i * 32, 20, '#33465e', 'center', 'normal'));
  LEVELS.forEach((l, i) => {
    text(ctx, `${i + 1}. ${l.short}`, c.cx - 250 + i * 250, c.y + 302, 19, PALETTE.ink, 'center');
    text(ctx, '7 differences', c.cx - 250 + i * 250, c.y + 330, 15, '#7a8aa0', 'center', 'normal');
  });
  rr(ctx, c.cx - 170, c.y + 362, 340, 62, 16);
  ctx.fillStyle = PALETTE.good;
  ctx.fill();
  text(ctx, '▶  Start spotting', c.cx, c.y + 394, 27, '#ffffff', 'center');
  text(ctx, 'H hint · P pause · R restart · 1/2/3 level · Enter start',
    c.cx, c.y + 446, 15, '#7a8aa0', 'center', 'normal');
}

function drawPaused(ctx) {
  const c = card(ctx, 520, 250);
  text(ctx, 'Paused', c.cx, c.y + 66, 46, PALETTE.ink, 'center', 'bold', SERIF);
  text(ctx, 'The twins wait patiently.', c.cx, c.y + 118, 20, '#33465e', 'center', 'normal');
  rr(ctx, c.cx - 140, c.y + 152, 280, 56, 14);
  ctx.fillStyle = PALETTE.good;
  ctx.fill();
  text(ctx, '▶  Resume (P)', c.cx, c.y + 181, 24, '#ffffff', 'center');
}

function drawLevelClear(ctx, s) {
  // a ribbon over the scene, not a full card: the finished pair stays visible
  const y = PANEL.y + PANEL.h / 2 - 74;
  ctx.fillStyle = 'rgba(10,20,36,.45)';
  ctx.fillRect(0, y - 16, VIEW.width, 180);
  rr(ctx, 290, y, 700, 148, 20);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.strokeStyle = PALETTE.good;
  ctx.lineWidth = 4;
  ctx.stroke();
  text(ctx, `🎉 ${level(s).short} — all 7 found!`, VIEW.width / 2, y + 42, 34, PALETTE.ink, 'center', 'bold', SERIF);
  text(ctx, `Level bonus +${s.levelBonus} · time ${formatTime(s.elapsed)} · score ${s.score}`,
    VIEW.width / 2, y + 86, 21, '#33465e', 'center', 'normal');
  text(ctx, `Next: ${LEVELS[s.levelIdx + 1].short} — press Enter or the green button`,
    VIEW.width / 2, y + 120, 19, '#2f7d5c', 'center');
}

function drawWin(ctx, s) {
  const c = card(ctx, 720, 486);
  text(ctx, '🏆 Every twin unmasked!', c.cx, c.y + 58, 42, PALETTE.ink, 'center', 'bold', SERIF);
  for (let i = 0; i < 3; i++) {
    text(ctx, '★', c.cx - 74 + i * 74, c.y + 128, 64,
      i < s.stars ? PALETTE.accent : 'rgba(22,40,63,.16)', 'center');
  }
  const rows = [
    ['Differences found', `${totalFound(s)} / ${RULES.diffsPerLevel * LEVELS.length}`],
    ['Total time', formatTime(s.elapsed)],
    ['Mistakes', String(s.mistakes)],
    ['Hints used', String(s.hintsUsed)],
    ['Final score', String(s.score)],
  ];
  rows.forEach(([k, v], i) => {
    text(ctx, k, c.cx - 190, c.y + 192 + i * 38, 21, '#5a6d84', 'left', 'normal');
    text(ctx, v, c.cx + 190, c.y + 192 + i * 38, 23, PALETTE.ink, 'right');
  });
  rr(ctx, c.cx - 170, c.y + 392, 340, 60, 16);
  ctx.fillStyle = PALETTE.good;
  ctx.fill();
  text(ctx, '▶  Play again', c.cx, c.y + 423, 26, '#ffffff', 'center');
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(s, muted = false) {
    const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0b1626';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale,
      (canvas.width - VIEW.width * scale) / 2, (canvas.height - VIEW.height * scale) / 2);
    ctx.fillStyle = '#1b3350';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    drawHud(ctx, s);
    drawPanel(ctx, s, 'left');
    drawPanel(ctx, s, 'right');
    drawBar(ctx, s, muted);
    // message line under the buttons, clear of the panels
    text(ctx, s.message, VIEW.width / 2, VIEW.height - 26, 19, '#eaf2fb', 'center', 'normal');
    if (s.screen === SCREEN.TITLE) drawTitle(ctx, s);
    else if (s.screen === SCREEN.PAUSED) drawPaused(ctx);
    else if (s.screen === SCREEN.LEVEL_CLEAR) drawLevelClear(ctx, s);
    else if (s.screen === SCREEN.WIN) drawWin(ctx, s);
  }
  /** Convert a client point to logical scene coordinates. */
  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / VIEW.width, rect.height / VIEW.height);
    return {
      x: (clientX - rect.left - (rect.width - VIEW.width * scale) / 2) / scale,
      y: (clientY - rect.top - (rect.height - VIEW.height * scale) / 2) / scale,
    };
  }
  return { draw, toLogical };
}
