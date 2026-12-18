// Is this phone too slow for the glass effects? Frames are timed only while the bottom bar's lens is dragged; nothing
// runs at rest. Level 0 = everything, 1 = no soft copy (lens-copy.ts), 2 = lite. A level is applied only after the finger lifts, is
// remembered on the phone and is forgotten after an hour (a hot or battery-saving phone gets another chance).
const SLOW_MS = 40; // not 32: iPhone Low Power Mode draws every 33 ms
const SLOW_SHARE = 0.25; // of a drag's frames
const MIN_FRAMES = 20; // a tap is too short to judge
const STRIKES = 3;
const FORGET = 60 * 60 * 1000;
const KEY = 'glass-perf';

export interface PerfState {
  level: number;
  strikes: number;
  /** when the level last changed */
  at: number;
}

const FRESH: PerfState = { level: 0, strikes: 0, at: 0 };

/** The rule: three slow drags go one level down; a smooth drag takes one strike back. */
export function judge(state: PerfState, frames: number, slow: number, now: number): PerfState {
  if (frames < MIN_FRAMES || state.level >= 2) return state;
  if (slow / frames < SLOW_SHARE) return { ...state, strikes: Math.max(state.strikes - 1, 0) };
  if (state.strikes + 1 < STRIKES) return { ...state, strikes: state.strikes + 1 };
  return { level: state.level + 1, strikes: 0, at: now };
}

export const expire = (state: PerfState, now: number) => (state.level && now - state.at > FORGET ? FRESH : state);

let state: PerfState | null = null;

function read(): PerfState {
  if (state) return (state = expire(state, Date.now())); // also for an app left open
  try {
    state = expire({ ...FRESH, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }, Date.now());
  } catch {
    state = FRESH; // storage blocked or broken: measure again
  }
  return state;
}

function write(next: PerfState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked: kept until the app closes
  }
}

let frame = 0;
let last = 0; // the previous frame's time
let moved = 0; // the lens's last move: a resting finger's frames are not counted, they are always smooth
let frames = 0;
let slow = 0;
let report = { frames: 0, slow: 0 };

function tick(now: number) {
  const gap = now - last;
  // over 250 ms is the app in the background, not a slow frame
  if (last && gap < 250 && moved > last - 100) {
    frames++;
    if (gap > SLOW_MS) slow++;
  }
  last = now;
  frame = requestAnimationFrame(tick);
}

export const perfGuard = {
  level: () => read().level,
  /** The held lens moved: starts timing if it is not running. */
  move() {
    if (read().level >= 2) return;
    moved = performance.now();
    if (frame) return;
    last = frames = slow = 0;
    frame = requestAnimationFrame(tick);
  },
  /** The finger lifted: judge this drag. */
  end() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    report = { frames, slow };
    write(judge(read(), frames, slow, Date.now()));
  },
  /** The screen went away mid-drag. */
  cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  },
  report: () => ({ ...read(), ...report }),
  reset: () => write(FRESH),
};
