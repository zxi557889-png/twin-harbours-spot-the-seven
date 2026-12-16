// Screenshot staging behind ?shot=cover|market|night|win. Each is a real
// moment of the game — same state, same renderer — posed at the instant
// that tells its story. Deterministic for a given seed.

import { SCREEN } from './game.js';

function markFound(s, levelIdx, ids, at) {
  for (const id of ids) {
    s.found[levelIdx].add(id);
    s.foundAt[`${levelIdx}:${id}`] = at;
  }
}

export function stageShot(s, name) {
  s.t = 12.34; // a fixed instant: gulls, lanterns and fireflies pose alike
  s.unlocked = 3;
  if (name === 'cover') {
    // Dawn Harbour mid-game: three ringed on both panels, four still hiding.
    s.screen = SCREEN.PLAYING;
    s.levelIdx = 0;
    markFound(s, 0, ['lamp', 'roof', 'cat'], s.t - 2);
    s.score = 450;
    s.mistakes = 1;
    s.elapsed = 74;
    s.levelElapsed = 74;
    s.hintsLeft = 3;
    s.message = 'Found! The harbour cat is sitting on the quay in one picture only. 4 to go.';
  } else if (name === 'market') {
    // Market Street, two found, and a hint ring pulsing around a third.
    s.screen = SCREEN.PLAYING;
    s.levelIdx = 1;
    markFound(s, 0, ['lamp', 'gull', 'roof', 'smoke', 'flag', 'cat', 'buoy'], s.t - 30);
    markFound(s, 1, ['awning', 'sign'], s.t - 2);
    s.score = 1620;
    s.mistakes = 2;
    s.elapsed = 231;
    s.levelElapsed = 88;
    s.hintsLeft = 2;
    s.hintsUsed = 1;
    s.hintPulse = { level: 1, diffId: 'clock', startedAt: s.t - 0.32 };
    s.message = 'Hint: watch the pulsing ring…';
  } else if (name === 'night') {
    // Observatory Garden, four found under the stars.
    s.screen = SCREEN.PLAYING;
    s.levelIdx = 2;
    markFound(s, 0, ['lamp', 'gull', 'roof', 'smoke', 'flag', 'cat', 'buoy'], s.t - 60);
    markFound(s, 1, ['awning', 'lantern', 'sign', 'clock', 'cat', 'fruit', 'flowers'], s.t - 30);
    markFound(s, 2, ['moon', 'window', 'owl', 'fox'], s.t - 2);
    s.score = 2980;
    s.mistakes = 3;
    s.elapsed = 412;
    s.levelElapsed = 119;
    s.hintsLeft = 1;
    s.hintsUsed = 2;
    s.message = 'Found! A fox sits in the garden in one picture only. 3 to go.';
  } else if (name === 'win') {
    // The win card over the finished observatory garden.
    s.screen = SCREEN.WIN;
    s.levelIdx = 2;
    markFound(s, 0, ['lamp', 'gull', 'roof', 'smoke', 'flag', 'cat', 'buoy'], s.t - 60);
    markFound(s, 1, ['awning', 'lantern', 'sign', 'clock', 'cat', 'fruit', 'flowers'], s.t - 40);
    markFound(s, 2, ['moon', 'comet', 'star', 'window', 'owl', 'lantern', 'fox'], s.t - 2);
    s.score = 4120;
    s.mistakes = 2;
    s.elapsed = 486;
    s.levelElapsed = 140;
    s.hintsLeft = 1;
    s.hintsUsed = 2;
    s.stars = 3;
    s.message = 'Every twin unmasked. The harbours are honest again!';
  }
  return s;
}
