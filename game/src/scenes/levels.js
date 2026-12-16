// The three scenes, in play order. Each level is one hand-authored canvas
// illustration drawn twice — original on the left, twin on the right — with
// seven defined differences between them.

import { HARBOUR_DIFFS, drawHarbour } from './harbour.js';
import { MARKET_DIFFS, drawMarket } from './market.js';
import { NIGHT_DIFFS, drawNight } from './night.js';

export const LEVELS = [
  {
    id: 'harbour',
    name: 'Level 1 · Dawn Harbour',
    short: 'Dawn Harbour',
    blurb: 'First light over the quay. The lighthouse keeper swears nothing has changed…',
    draw: drawHarbour,
    diffs: HARBOUR_DIFFS,
  },
  {
    id: 'market',
    name: 'Level 2 · Market Street',
    short: 'Market Street',
    blurb: 'Market morning: bread, flowers, lanterns — and seven things out of place.',
    draw: drawMarket,
    diffs: MARKET_DIFFS,
  },
  {
    id: 'night',
    name: 'Level 3 · Observatory Garden',
    short: 'Observatory Garden',
    blurb: 'The astronomer looks up; the garden quietly rearranges itself behind her.',
    draw: drawNight,
    diffs: NIGHT_DIFFS,
  },
];
