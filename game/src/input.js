// Pointer and keyboard input. Clicks are resolved in logical coordinates:
// buttons first, then level dots, then the twin panels. Keys mirror the
// buttons: H hint, P pause, R restart, M mute, 1/2/3 level, Enter advance.

import { BUTTONS, LEVEL_DOTS } from './config.js';

export function createInput(canvas, renderer, handlers) {
  canvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const { x, y } = renderer.toLogical(ev.clientX, ev.clientY);
    for (const b of BUTTONS) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        handlers.button(b.id);
        return;
      }
    }
    for (const dot of LEVEL_DOTS) {
      if (Math.hypot(x - dot.x, y - dot.y) <= dot.r + 6) {
        handlers.levelDot(dot.level);
        return;
      }
    }
    handlers.click(x, y);
  });

  window.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase();
    if (k === 'h') handlers.button('hint');
    else if (k === 'p' || k === 'escape') handlers.button('pause');
    else if (k === 'r') handlers.button('restart');
    else if (k === 'm') handlers.button('mute');
    else if (k === 'enter' || k === ' ') { ev.preventDefault(); handlers.advance(); }
    else if (k === '1' || k === '2' || k === '3') handlers.levelDot(Number(k) - 1);
  });
}
