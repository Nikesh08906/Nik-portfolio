import { describe, expect, it } from 'vitest';
import { GestureClassifier, OneEuroFilter, type GestureEvent, type Landmark } from './gestureClassifier';

/**
 * Builds a plausible 21-point hand in image space.
 * Palm centred at (cx, cy); hand size (wrist → middle knuckle) is 0.15.
 */
function hand(
  cx: number,
  cy: number,
  opts: { pose?: 'open' | 'pinch' | 'fist' | 'half'; thumbGap?: number } = {},
) {
  const pose = opts.pose ?? 'open';
  const lm: Landmark[] = Array.from({ length: 21 }, () => ({ x: cx, y: cy }));
  const set = (i: number, x: number, y: number) => (lm[i] = { x: cx + x, y: cy + y });
  set(0, 0, 0.11); // wrist
  // knuckles (MCP) on one line, the middle one 0.15 above the wrist
  set(5, -0.05, -0.04);
  set(9, 0, -0.04);
  set(13, 0.04, -0.035);
  set(17, 0.075, -0.025);
  const fingers = [
    [5, -0.05],
    [9, 0],
    [13, 0.04],
    [17, 0.075],
  ] as const;
  fingers.forEach(([mcp, x]) => {
    const curled = pose === 'fist';
    set(mcp + 1, x, -0.09); // PIP
    set(mcp + 2, x, curled ? -0.06 : -0.13); // DIP
    set(mcp + 3, x, curled ? -0.02 : -0.17); // TIP
  });
  // thumb
  set(1, -0.04, 0.07);
  set(2, -0.07, 0.04);
  set(3, -0.09, 0.0);
  if (pose === 'pinch' || pose === 'half') {
    const gap = opts.thumbGap ?? (pose === 'pinch' ? 0.01 : 0.06);
    lm[4] = { x: lm[8].x + gap, y: lm[8].y };
  } else {
    set(4, -0.12, -0.02);
  }
  return lm;
}

/** Feeds a sequence of frames 33 ms apart, collecting every event. */
function run(c: GestureClassifier, frames: Landmark[][], start = 0) {
  const events: GestureEvent[] = [];
  let last = null as ReturnType<GestureClassifier['update']> | null;
  frames.forEach((f, i) => {
    last = c.update(f, start + i * 33);
    events.push(...last.events);
  });
  return { events, last: last!, end: start + frames.length * 33 };
}

const repeat = <T>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

describe('GestureClassifier', () => {
  it('reports no hand when landmarks are missing', () => {
    const f = new GestureClassifier().update(null, 0);
    expect(f.present).toBe(false);
    expect(f.cursor).toBeNull();
  });

  it('recognises an open palm and mirrors the cursor', () => {
    const { last } = run(
      new GestureClassifier(),
      repeat(5, () => hand(0.3, 0.45)),
    );
    expect(last.pose).toBe('open');
    // hand on the left of the camera image = user's right = right side of the screen
    expect(last.cursor!.x).toBeGreaterThan(0.6);
  });

  it('treats a fist as neither open nor pinch', () => {
    const { last } = run(
      new GestureClassifier(),
      repeat(5, () => hand(0.5, 0.45, { pose: 'fist' })),
    );
    expect(last.pose).toBe('other');
  });

  it('fires exactly one click per pinch', () => {
    const c = new GestureClassifier();
    const frames = [
      ...repeat(6, () => hand(0.5, 0.45)),
      ...repeat(10, () => hand(0.5, 0.45, { pose: 'pinch' })), // held pinch
      ...repeat(6, () => hand(0.5, 0.45)), // release
      ...repeat(4, () => hand(0.5, 0.45, { pose: 'pinch' })), // pinch again
    ];
    const { events } = run(c, frames);
    expect(events.filter((e) => e.type === 'pinch')).toHaveLength(2);
  });

  it('does not flicker when the fingers hover near the threshold', () => {
    const c = new GestureClassifier();
    // gap 0.06 / size 0.15 = 0.4: between pinchOn (0.32) and pinchOff (0.5)
    const frames = [
      ...repeat(4, () => hand(0.5, 0.45, { pose: 'pinch' })),
      ...repeat(10, (i) => hand(0.5, 0.45, { pose: 'half', thumbGap: i % 2 ? 0.055 : 0.065 })),
    ];
    const { events, last } = run(c, frames);
    expect(events.filter((e) => e.type === 'pinch')).toHaveLength(1);
    expect(last.pose).toBe('pinch');
  });

  it('detects a fast upward swipe once and ignores the return stroke', () => {
    const c = new GestureClassifier();
    // 8 frames (~260 ms) moving the palm up by 0.32 of the image
    const up = repeat(8, (i) => hand(0.5, 0.7 - i * 0.04));
    const hold = repeat(4, () => hand(0.5, 0.38));
    const back = repeat(8, (i) => hand(0.5, 0.38 + i * 0.04)); // returning down quickly
    const { events } = run(c, [...up, ...hold, ...back]);
    expect(events).toEqual([{ type: 'swipe', direction: 'up' }]);
  });

  it('detects a downward swipe', () => {
    const { events } = run(
      new GestureClassifier(),
      repeat(8, (i) => hand(0.5, 0.3 + i * 0.045)),
    );
    expect(events).toEqual([{ type: 'swipe', direction: 'down' }]);
  });

  it('ignores slow drifts and sideways moves', () => {
    const slow = repeat(60, (i) => hand(0.5, 0.7 - i * 0.006)); // 0.36 over 2 s
    expect(run(new GestureClassifier(), slow).events).toEqual([]);
    const diagonal = repeat(8, (i) => hand(0.2 + i * 0.06, 0.7 - i * 0.04));
    expect(run(new GestureClassifier(), diagonal).events).toEqual([]);
  });

  it('does not swipe with a closed hand', () => {
    const fist = repeat(8, (i) => hand(0.5, 0.7 - i * 0.04, { pose: 'fist' }));
    expect(run(new GestureClassifier(), fist).events).toEqual([]);
  });

  it('clicks where the cursor was just before the pinch', () => {
    const c = new GestureClassifier();
    const steady = run(
      c,
      repeat(10, () => hand(0.5, 0.45)),
    );
    const before = steady.last.cursor!;
    // pinching tends to drag the palm a little; the click should still land at the steady position
    const { events } = run(c, [hand(0.53, 0.47, { pose: 'pinch' })], steady.end);
    const click = events.find((e) => e.type === 'pinch')!;
    expect(click).toMatchObject({ type: 'pinch' });
    if (click.type === 'pinch') {
      expect(click.x).toBeCloseTo(before.x, 2);
      expect(click.y).toBeCloseTo(before.y, 2);
    }
  });
});

describe('OneEuroFilter', () => {
  it('smooths jitter while still and follows fast motion', () => {
    const f = new OneEuroFilter();
    let out = 0;
    for (let i = 0; i < 30; i++) out = f.filter(0.5 + (i % 2 ? 0.01 : -0.01), i / 30);
    expect(Math.abs(out - 0.5)).toBeLessThan(0.006);
    for (let i = 30; i < 40; i++) out = f.filter(0.5 + (i - 29) * 0.05, i / 30);
    expect(out).toBeGreaterThan(0.85); // caught up with a 0.5 jump within ~1/3 s
  });
});
