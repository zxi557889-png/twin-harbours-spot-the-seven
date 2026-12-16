// Twin Harbours game state and rules. This module is pure logic — no DOM,
// no canvas — so the click/hint/score rules can be exercised headlessly.
// The renderer paints whatever is here; input translates clicks into calls.

import { PANEL, RULES } from './config.js';
import { LEVELS } from './scenes/levels.js';

export const SCREEN = {
  TITLE: 'title',
  PLAYING: 'playing',
  PAUSED: 'paused',
  LEVEL_CLEAR: 'level-clear',
  WIN: 'win',
};

export function createGame(rng) {
  return {
    rng,
    screen: SCREEN.TITLE,
    levelIdx: 0,
    unlocked: 1, // levels the player may jump to (1-based count)
    found: LEVELS.map(() => new Set()), // diff ids found, per level
    foundAt: {}, // "level:diff" -> animation time, for the ring pop
    score: 0,
    mistakes: 0,
    hintsLeft: RULES.hintsPerGame,
    hintsUsed: 0,
    elapsed: 0, // total seconds on the clock (wrong clicks add penalty)
    levelElapsed: 0,
    t: 0, // animation clock, always running
    message: 'Click a difference on either picture. Seven hide in every scene!',
    hintPulse: null, // { level, diffId, startedAt }
    wrongFlash: null, // { panel, x, y, startedAt } in panel-local coords
    lastFound: null, // { level, diffId, label } for the message line
    levelBonus: 0,
    stars: 0,
    hintOrder: LEVELS.map((l) => rng.shuffle(l.diffs.map((d) => d.id))),
  };
}

export const level = (s) => LEVELS[s.levelIdx];
export const foundCount = (s) => s.found[s.levelIdx].size;
export const remaining = (s) => RULES.diffsPerLevel - foundCount(s);
export const totalFound = (s) => s.found.reduce((n, set) => n + set.size, 0);

export function startGame(s) {
  s.screen = SCREEN.PLAYING;
  s.message = `${level(s).blurb} Find all ${RULES.diffsPerLevel} differences!`;
  return s;
}

export function goToLevel(s, idx) {
  if (idx < 0 || idx >= LEVELS.length || idx >= s.unlocked) return false;
  s.levelIdx = idx;
  s.levelElapsed = 0;
  s.hintPulse = null;
  s.wrongFlash = null;
  s.screen = SCREEN.PLAYING;
  s.message = `${level(s).blurb} ${remaining(s)} to find.`;
  return true;
}

export function restartLevel(s) {
  // Hand back this level's finds (and their points) and start it clean.
  s.score = Math.max(0, s.score - foundCount(s) * RULES.pointsPerFind);
  s.found[s.levelIdx] = new Set();
  s.levelElapsed = 0;
  s.hintPulse = null;
  s.wrongFlash = null;
  s.screen = SCREEN.PLAYING;
  s.message = `Fresh eyes on ${level(s).short}. All ${RULES.diffsPerLevel} differences are hiding again!`;
  return s;
}

export function playAgain(s) {
  const fresh = createGame(s.rng);
  Object.assign(s, fresh);
  return startGame(s);
}

function finishLevel(s) {
  const speedBonus = Math.max(0, 300 - Math.floor(s.levelElapsed) * 2);
  s.levelBonus = RULES.levelBonusBase + speedBonus;
  s.score += s.levelBonus;
  s.unlocked = Math.min(LEVELS.length, Math.max(s.unlocked, s.levelIdx + 2));
  if (s.levelIdx === LEVELS.length - 1) {
    s.screen = SCREEN.WIN;
    s.stars = computeStars(s);
    s.message = 'Every twin unmasked. The harbours are honest again!';
  } else {
    s.screen = SCREEN.LEVEL_CLEAR;
    s.message = `${level(s).short} cleared! Bonus +${s.levelBonus}.`;
  }
}

/** Three stars for a clean run; mistakes and hints each cost ground. */
export function computeStars(s) {
  const penalty = s.mistakes + s.hintsUsed * 2 + Math.floor(s.elapsed / 240);
  if (penalty <= 2) return 3;
  if (penalty <= 7) return 2;
  return 1;
}

/**
 * A click in panel-local coordinates on panel 'left' or 'right'.
 * Returns 'found' | 'already' | 'wrong' | 'ignored' so the caller can
 * play the right sound.
 */
export function clickPanel(s, panel, x, y) {
  if (s.screen !== SCREEN.PLAYING) return 'ignored';
  const diffs = level(s).diffs;
  let nearest = null;
  let nearestDist = Infinity;
  for (const d of diffs) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < nearestDist) { nearest = d; nearestDist = dist; }
  }
  const reach = Math.max(nearest.r, RULES.clickSlack);
  if (nearestDist <= reach) {
    if (s.found[s.levelIdx].has(nearest.id)) {
      s.message = 'Already ringed — that one is counted.';
      return 'already';
    }
    s.found[s.levelIdx].add(nearest.id);
    s.foundAt[`${s.levelIdx}:${nearest.id}`] = s.t;
    s.lastFound = { level: s.levelIdx, diffId: nearest.id, label: nearest.label };
    s.score += RULES.pointsPerFind;
    if (s.hintPulse && s.hintPulse.diffId === nearest.id) s.hintPulse = null;
    if (remaining(s) === 0) {
      finishLevel(s);
    } else {
      s.message = `Found! ${nearest.label}. ${remaining(s)} to go.`;
    }
    return 'found';
  }
  s.mistakes += 1;
  s.score = Math.max(0, s.score - RULES.wrongPenaltyPoints);
  s.elapsed += RULES.wrongPenaltySeconds;
  s.levelElapsed += RULES.wrongPenaltySeconds;
  s.wrongFlash = { panel, x, y, startedAt: s.t };
  s.message = `Not there — a ${RULES.wrongPenaltySeconds}-second penalty. Look again…`;
  return 'wrong';
}

/** Spend a hint: pulse a ring around one unfound difference. */
export function useHint(s) {
  if (s.screen !== SCREEN.PLAYING) return false;
  if (s.hintsLeft <= 0) {
    s.message = 'No hints left — trust your eyes!';
    return false;
  }
  const target = s.hintOrder[s.levelIdx].find((id) => !s.found[s.levelIdx].has(id));
  if (!target) return false;
  s.hintsLeft -= 1;
  s.hintsUsed += 1;
  s.score = Math.max(0, s.score - RULES.hintCostPoints);
  s.hintPulse = { level: s.levelIdx, diffId: target, startedAt: s.t };
  s.message = 'Hint: watch the pulsing ring…';
  return true;
}

export function togglePause(s) {
  if (s.screen === SCREEN.PLAYING) {
    s.screen = SCREEN.PAUSED;
    s.message = 'Paused. The twins wait patiently.';
    return true;
  }
  if (s.screen === SCREEN.PAUSED) {
    s.screen = SCREEN.PLAYING;
    s.message = `${remaining(s)} differences still hiding.`;
    return true;
  }
  return false;
}

export function nextLevel(s) {
  if (s.screen === SCREEN.WIN) return playAgain(s), true;
  if (s.screen !== SCREEN.LEVEL_CLEAR) return false;
  return goToLevel(s, s.levelIdx + 1);
}

/** Which panel (if any) a logical-coordinate point falls in, and where. */
export function panelAt(x, y) {
  if (y < PANEL.y || y > PANEL.y + PANEL.h) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.w) {
    return { panel: 'left', x: x - PANEL.leftX, y: y - PANEL.y };
  }
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.w) {
    return { panel: 'right', x: x - PANEL.rightX, y: y - PANEL.y };
  }
  return null;
}

export function update(s, dt) {
  s.t += dt;
  if (s.screen === SCREEN.PLAYING) {
    s.elapsed += dt;
    s.levelElapsed += dt;
  }
  if (s.wrongFlash && s.t - s.wrongFlash.startedAt > 0.9) s.wrongFlash = null;
  if (s.hintPulse && s.t - s.hintPulse.startedAt > 3.2) s.hintPulse = null;
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}
