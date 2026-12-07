/**
 * Turns MediaPipe hand landmarks into portfolio controls:
 *   open palm → move the cursor / 3D object
 *   pinch     → click (once per pinch, with hysteresis so it never flickers)
 *   swipe ↑/↓ → next / previous section (with a cooldown, ignoring the return stroke)
 *
 * Pure TypeScript with no DOM or MediaPipe imports, so it is unit-tested with synthetic hands.
 * Landmark coordinates are MediaPipe's normalised image space (0…1, y down, x as the camera sees it).
 */

export interface Landmark {
  x: number;
  y: number;
  z?: number;
}

export type Pose = 'open' | 'pinch' | 'other';

export type GestureEvent =
  { type: 'pinch'; x: number; y: number } | { type: 'swipe'; direction: 'up' | 'down' };

export interface GestureFrame {
  present: boolean;
  pose: Pose;
  /** Smoothed cursor in viewport space, 0…1 (already mirrored to match the user's movement). */
  cursor: { x: number; y: number } | null;
  /** 0 = fingers apart, 1 = fully pinched. Drives the cursor's squeeze feedback. */
  pinchStrength: number;
  events: GestureEvent[];
}

// MediaPipe hand topology (21 points).
export const LM = {
  WRIST: 0,
  THUMB_TIP: 4,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  INDEX_TIP: 8,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  MIDDLE_TIP: 12,
  RING_PIP: 14,
  RING_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_TIP: 20,
} as const;

export const HAND_CONNECTIONS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [0, 17],
];

export const GESTURE_CONFIG = {
  /** thumb–index distance ÷ hand size: below this a pinch starts… */
  pinchOn: 0.32,
  /** …and above this it ends (the gap between the two prevents flicker). */
  pinchOff: 0.5,
  /** a finger counts as extended when its tip is this much further from the wrist than its middle joint */
  extendRatio: 1.15,
  /** how far the palm must travel (in image heights) within the window to count as a swipe */
  swipeMinDistance: 0.2,
  swipeWindowMs: 280,
  /** vertical travel must beat horizontal travel by this factor */
  swipeAxisRatio: 1.8,
  swipeCooldownMs: 800,
  /** a swipe in the opposite direction this soon after one is treated as the hand returning */
  swipeReturnMs: 1400,
  /** clicks land where the cursor was this long ago, before the pinch itself nudged the hand */
  clickLookbackMs: 120,
  /** ignore pinches right after a swipe */
  pinchAfterSwipeMs: 350,
  /** the central part of the camera image that maps to the whole viewport (easier to reach corners) */
  reachX: [0.18, 0.82] as const,
  reachY: [0.15, 0.7] as const,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const dist = (a: Landmark, b: Landmark) => Math.hypot(a.x - b.x, a.y - b.y);
const remap = (v: number, [lo, hi]: readonly [number, number]) => clamp01((v - lo) / (hi - lo));

/** One Euro filter: smooth when the hand is still, responsive when it moves fast. */
export class OneEuroFilter {
  private x: number | null = null;
  private dx = 0;
  private t: number | null = null;

  constructor(
    private minCutoff = 1.0,
    private beta = 4,
    private dCutoff = 1.0,
  ) {}

  private static alpha(cutoff: number, dt: number) {
    const tau = 1 / (2 * Math.PI * cutoff);
    return 1 / (1 + tau / dt);
  }

  filter(value: number, timeSeconds: number): number {
    if (this.x === null || this.t === null) {
      this.x = value;
      this.t = timeSeconds;
      return value;
    }
    const dt = Math.max(timeSeconds - this.t, 1e-3);
    this.t = timeSeconds;
    const rawDx = (value - this.x) / dt;
    this.dx += OneEuroFilter.alpha(this.dCutoff, dt) * (rawDx - this.dx);
    const cutoff = this.minCutoff + this.beta * Math.abs(this.dx);
    this.x += OneEuroFilter.alpha(cutoff, dt) * (value - this.x);
    return this.x;
  }

  reset() {
    this.x = null;
    this.t = null;
    this.dx = 0;
  }
}

interface Sample {
  t: number;
  /** smoothed cursor (viewport space) */
  cx: number;
  cy: number;
  /** raw palm centre (image space, un-mirrored) */
  px: number;
  py: number;
  open: boolean;
}

export class GestureClassifier {
  private pinching = false;
  private history: Sample[] = [];
  private lastSwipeAt = -Infinity;
  private lastSwipeDir: 'up' | 'down' | null = null;
  private fx = new OneEuroFilter();
  private fy = new OneEuroFilter();

  constructor(private cfg = GESTURE_CONFIG) {}

  reset(): void {
    this.pinching = false;
    this.history = [];
    this.fx.reset();
    this.fy.reset();
  }

  /** Feed one frame: the 21 landmarks of the first hand, or null when no hand is visible. */
  update(landmarks: Landmark[] | null, t: number): GestureFrame {
    if (!landmarks || landmarks.length < 21) {
      this.reset();
      return { present: false, pose: 'other', cursor: null, pinchStrength: 0, events: [] };
    }
    const c = this.cfg;
    const m = landmarks;
    const events: GestureEvent[] = [];

    // Hand size makes every threshold independent of distance from the camera.
    const size = Math.max(dist(m[LM.WRIST], m[LM.MIDDLE_MCP]), 1e-3);
    const pinchDistance = dist(m[LM.THUMB_TIP], m[LM.INDEX_TIP]) / size;
    const fingers: [number, number][] = [
      [LM.INDEX_TIP, LM.INDEX_PIP],
      [LM.MIDDLE_TIP, LM.MIDDLE_PIP],
      [LM.RING_TIP, LM.RING_PIP],
      [LM.PINKY_TIP, LM.PINKY_PIP],
    ];
    const extended = fingers.filter(
      ([tip, pip]) => dist(m[LM.WRIST], m[tip]) > dist(m[LM.WRIST], m[pip]) * c.extendRatio,
    ).length;

    // Palm centre is stable even while the fingers pinch, so it drives the cursor.
    const palm = [LM.WRIST, LM.INDEX_MCP, LM.MIDDLE_MCP, LM.PINKY_MCP].reduce(
      (acc, i) => ({ x: acc.x + m[i].x / 4, y: acc.y + m[i].y / 4 }),
      { x: 0, y: 0 },
    );
    const seconds = t / 1000;
    // Mirror x: moving your hand to your right moves the cursor right.
    const cx = this.fx.filter(remap(1 - palm.x, c.reachX), seconds);
    const cy = this.fy.filter(remap(palm.y, c.reachY), seconds);

    // Pinch with hysteresis → one click per pinch.
    if (!this.pinching && pinchDistance < c.pinchOn && t - this.lastSwipeAt > c.pinchAfterSwipeMs) {
      this.pinching = true;
      const before = this.history.find((s) => s.t >= t - c.clickLookbackMs) ?? { cx, cy };
      events.push({ type: 'pinch', x: before.cx, y: before.cy });
    } else if (this.pinching && pinchDistance > c.pinchOff) {
      this.pinching = false;
    }

    const pose: Pose = this.pinching ? 'pinch' : extended >= 4 ? 'open' : 'other';

    // Swipe: a fast, mostly vertical move of an open palm.
    this.history.push({ t, cx, cy, px: palm.x, py: palm.y, open: pose === 'open' });
    this.history = this.history.filter((s) => s.t >= t - 600);
    if (pose === 'open' && t - this.lastSwipeAt > c.swipeCooldownMs) {
      const windowStart = t - c.swipeWindowMs;
      const from = this.history.find((s) => s.t >= windowStart);
      const span = this.history.filter((s) => s.t >= windowStart);
      if (from && t - from.t >= c.swipeWindowMs * 0.4 && span.every((s) => s.open)) {
        const dy = palm.y - from.py;
        const dx = palm.x - from.px;
        if (Math.abs(dy) > c.swipeMinDistance && Math.abs(dy) > c.swipeAxisRatio * Math.abs(dx)) {
          const direction = dy < 0 ? 'up' : 'down';
          const isReturn =
            this.lastSwipeDir !== null &&
            direction !== this.lastSwipeDir &&
            t - this.lastSwipeAt < c.swipeReturnMs;
          if (!isReturn) events.push({ type: 'swipe', direction });
          // either way, start a fresh window so one movement can't fire twice
          this.lastSwipeAt = t;
          if (!isReturn) this.lastSwipeDir = direction;
          this.history = [];
        }
      }
    }

    const pinchStrength = clamp01((c.pinchOff - pinchDistance) / (c.pinchOff - c.pinchOn * 0.5));
    return { present: true, pose, cursor: { x: cx, y: cy }, pinchStrength, events };
  }
}
