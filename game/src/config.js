// Twin Harbours — Spot the Seven.
// Every layout number and tuning knob in one place. The playfield is a fixed
// 1280x800 logical scene; the renderer scales it to the window, so click
// maths and screenshot staging never depend on the screen size.

export const VIEW = { width: 1280, height: 800 };
export const STEP = 1 / 60;

/** The two picture panels. Each scene is drawn in panel-local coordinates. */
export const PANEL = { y: 118, w: 608, h: 548, leftX: 20, rightX: 652 };
export const HUD_H = 106;
export const BAR_Y = 678;

export const RULES = {
  diffsPerLevel: 7,
  hintsPerGame: 3,
  pointsPerFind: 150,
  wrongPenaltyPoints: 25,
  wrongPenaltySeconds: 5,
  hintCostPoints: 50,
  levelBonusBase: 400, // plus a speed bonus that melts away as the clock runs
  clickSlack: 36, // minimum click radius, so small details stay fair
};

/** Bottom-bar buttons, shared by the renderer (draws them) and input (hits). */
export const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 20, y: BAR_Y + 14, w: 150, h: 52 },
  { id: 'pause', label: 'Pause (P)', x: 184, y: BAR_Y + 14, w: 150, h: 52 },
  { id: 'restart', label: 'Restart (R)', x: 348, y: BAR_Y + 14, w: 166, h: 52 },
  { id: 'mute', label: 'Sound: On', x: 528, y: BAR_Y + 14, w: 166, h: 52 },
  { id: 'next', label: 'Next level ▸', x: 946, y: BAR_Y + 14, w: 314, h: 52 },
];

/** Level-select dots in the bottom bar, one per scene. */
export const LEVEL_DOTS = [0, 1, 2].map((i) => ({
  level: i, x: 770 + i * 52, y: BAR_Y + 40, r: 19,
}));

export const PALETTE = {
  ink: '#16283f',
  paper: '#fdf6e9',
  hudBg: '#16283f',
  hudBg2: '#1e3a5c',
  accent: '#ffb703',
  accentInk: '#5c3d00',
  good: '#2ec46b',
  bad: '#ef476f',
  muted: '#9db8d2',
};
