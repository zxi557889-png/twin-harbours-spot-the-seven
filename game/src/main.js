// Boot and the one loop: Twin Harbours advances in fixed 1/60 s steps
// whatever the display's rate, and the renderer paints what is there.
// ?seed=N deals the same game again. ?shot=cover|market|night|win stages
// that scene instead of running the loop, paints it and sets
// window.__shotReady (used to take the entry screenshots).

import { STEP } from './config.js';
import { createRandom } from './random.js';
import {
  SCREEN, clickPanel, createGame, foundCount, goToLevel, nextLevel,
  panelAt, playAgain, restartLevel, startGame, togglePause, update, useHint,
} from './game.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { sound } from './audio.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25; // a hidden tab's long stall is dropped, not replayed
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);
const game = createGame(createRandom(seed));

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
fitCanvas();
window.addEventListener('resize', fitCanvas);

if (shot) {
  stageShot(game, shot);
  renderer.draw(game, sound.muted);
  requestAnimationFrame(() => {
    renderer.draw(game, sound.muted);
    window.__shotReady = true;
  });
} else {
  const advance = () => {
    if (game.screen === SCREEN.TITLE) { sound.click(); startGame(game); }
    else if (game.screen === SCREEN.LEVEL_CLEAR) { sound.click(); nextLevel(game); }
    else if (game.screen === SCREEN.WIN) { sound.click(); playAgain(game); }
    else if (game.screen === SCREEN.PAUSED) { sound.click(); togglePause(game); }
  };

  createInput(canvas, renderer, {
    advance,
    button(id) {
      if (id === 'mute') { sound.toggleMute(); if (!sound.muted) sound.click(); return; }
      if (game.screen === SCREEN.TITLE) { advance(); return; }
      if (id === 'hint') { if (useHint(game)) sound.hint(); }
      else if (id === 'pause') { if (togglePause(game)) sound.click(); }
      else if (id === 'restart') { sound.click(); restartLevel(game); }
      else if (id === 'next') advance();
    },
    levelDot(idx) {
      if (game.screen === SCREEN.TITLE) { advance(); return; }
      if (goToLevel(game, idx)) sound.click();
    },
    click(x, y) {
      if (game.screen !== SCREEN.PLAYING) { advance(); return; }
      const hit = panelAt(x, y);
      if (!hit) return;
      const before = game.screen;
      const result = clickPanel(game, hit.panel, hit.x, hit.y);
      if (result === 'found') {
        if (game.screen === SCREEN.WIN) sound.win();
        else if (game.screen === SCREEN.LEVEL_CLEAR && before === SCREEN.PLAYING) sound.levelClear();
        else sound.found(foundCount(game));
      } else if (result === 'wrong') sound.wrong();
      else if (result === 'already') sound.click();
    },
  });

  let last = performance.now();
  let accumulator = 0;
  let statusText = '';
  function frame(now) {
    accumulator += Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    while (accumulator >= STEP) {
      update(game, STEP);
      accumulator -= STEP;
    }
    renderer.draw(game, sound.muted);
    if (game.message !== statusText) {
      statusText = game.message;
      status.textContent = statusText;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Exposed for headless verification of the click rules (not used in play).
window.__twinHarbours = { game, clickPanel, panelAt, useHint };
