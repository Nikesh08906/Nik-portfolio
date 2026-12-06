import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { stepSection } from '../lib/sections';
import { setHandPointer } from '../three/pointer';
import {
  GestureClassifier,
  HAND_CONNECTIONS,
  LM,
  type GestureFrame,
  type Landmark,
  type Pose,
} from './gestureClassifier';
import { useHandTracking } from './useHandTracking';

const INTERACTIVE =
  'a[href], button:not([disabled]), input, textarea, select, label, summary, [role="button"]';
const PREVIEW_W = 208;
const PREVIEW_H = 156;

interface Props {
  onReady: () => void;
  onFail: (message: string) => void;
  onStop: () => void;
}

/** Draws the mirrored hand skeleton over the camera preview. */
function drawHand(canvas: HTMLCanvasElement | null, lm: Landmark[] | null, frame: GestureFrame) {
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return;
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  if (!lm) return;
  const p = (i: number) => [(1 - lm[i].x) * w, lm[i].y * h] as const;

  ctx.lineWidth = 2 * (w / PREVIEW_W);
  ctx.strokeStyle = 'rgba(60, 232, 255, 0.75)';
  ctx.beginPath();
  for (const [a, b] of HAND_CONNECTIONS) {
    ctx.moveTo(...p(a));
    ctx.lineTo(...p(b));
  }
  ctx.stroke();

  // thumb ↔ index "pinch line" brightens as the fingers close
  if (frame.pinchStrength > 0) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.25 + frame.pinchStrength * 0.75})`;
    ctx.beginPath();
    ctx.moveTo(...p(LM.THUMB_TIP));
    ctx.lineTo(...p(LM.INDEX_TIP));
    ctx.stroke();
  }

  const r = 2.6 * (w / PREVIEW_W);
  lm.forEach((_, i) => {
    ctx.fillStyle = i === LM.THUMB_TIP || i === LM.INDEX_TIP ? '#ffffff' : '#3ce8ff';
    ctx.beginPath();
    ctx.arc(...p(i), r, 0, Math.PI * 2);
    ctx.fill();
  });
}

const poseLabel: Record<Pose, string> = {
  open: 'Open palm: moving',
  pinch: 'Pinch: click',
  other: 'Hand seen: open your palm',
};

/**
 * Everything visible in gesture mode: the camera preview with landmarks, the hand cursor,
 * pinch-to-click and swipe-to-scroll. Lazy-loaded only when the visitor turns gesture mode on.
 */
export default function GestureOverlay({ onReady, onFail, onStop }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const hovered = useRef<Element | null>(null);
  const classifier = useMemo(() => new GestureClassifier(), []);
  const [running, setRunning] = useState(false);
  const [hud, setHud] = useState<{ present: boolean; pose: Pose }>({ present: false, pose: 'other' });
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef(0);

  const showFlash = useCallback((text: string) => {
    setFlash(text);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 900);
  }, []);

  const setHover = (el: Element | null) => {
    if (hovered.current === el) return;
    hovered.current?.classList.remove('gesture-hover');
    el?.classList.add('gesture-hover');
    hovered.current = el;
  };

  const clickAt = (x: number, y: number) => {
    const target = document.elementFromPoint(x, y)?.closest(INTERACTIVE);
    const c = cursor.current;
    if (c) {
      c.dataset.click = 'false';
      void c.offsetWidth; // restart the ripple animation
      c.dataset.click = 'true';
    }
    if (!target) return;
    if (target.matches('input, textarea, select')) (target as HTMLElement).focus();
    else (target as HTMLElement).click();
  };

  const onResult = (landmarks: Landmark[] | null, time: number) => {
    const frame = classifier.update(landmarks, time);
    drawHand(canvas.current, landmarks, frame);

    const c = cursor.current;
    if (frame.cursor && c) {
      const x = frame.cursor.x * window.innerWidth;
      const y = frame.cursor.y * window.innerHeight;
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      c.style.setProperty('--squeeze', String(1 - frame.pinchStrength * 0.45));
      c.dataset.visible = 'true';
      c.dataset.pose = frame.pose;
      setHandPointer({ x: frame.cursor.x * 2 - 1, y: -(frame.cursor.y * 2 - 1) });
      setHover(document.elementFromPoint(x, y)?.closest(INTERACTIVE) ?? null);
    } else if (c) {
      c.dataset.visible = 'false';
      setHandPointer(null);
      setHover(null);
    }

    for (const e of frame.events) {
      if (e.type === 'pinch') clickAt(e.x * window.innerWidth, e.y * window.innerHeight);
      else {
        const went = stepSection(e.direction === 'up' ? 1 : -1);
        showFlash(went ? (e.direction === 'up' ? '↑ Next section' : '↓ Previous section') : 'That’s the end');
      }
    }

    // React state only when something visible in the panel changes, not every frame.
    setHud((prev) =>
      prev.present === frame.present && prev.pose === frame.pose
        ? prev
        : { present: frame.present, pose: frame.pose },
    );
  };

  useHandTracking(video, {
    onReady: () => {
      setRunning(true);
      onReady();
    },
    onResult,
    onError: onFail,
  });

  // Dev-only test hook: lets automated browser tests feed synthetic hands through the full pipeline.
  // `import.meta.env.DEV` is false in production builds, so this is removed entirely there.
  const feed = useRef(onResult);
  useEffect(() => {
    feed.current = onResult;
  });
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const w = window as unknown as { __feedHand?: (lm: Landmark[] | null, t: number) => void };
    w.__feedHand = (lm, t) => feed.current(lm, t);
    return () => {
      delete w.__feedHand;
    };
  }, []);

  // Esc turns gesture mode off; leaving always hands control back to the mouse.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onStop();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(flashTimer.current);
      hovered.current?.classList.remove('gesture-hover');
      setHandPointer(null);
    };
  }, [onStop]);

  const status = !running
    ? 'Starting camera…'
    : hud.present
      ? poseLabel[hud.pose]
      : 'Show your hand to the camera';

  return (
    <>
      <div ref={cursor} aria-hidden="true" className="hand-cursor" data-visible="false">
        <span className="hand-cursor-ring" />
        <span className="hand-cursor-dot" />
        <span className="hand-cursor-ripple" />
      </div>

      {flash && (
        <p
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-1/2 z-[56] -translate-y-1/2 text-center font-mono text-sm tracking-widest text-accent uppercase"
        >
          <span className="rounded-full border border-accent/30 bg-bg/80 px-4 py-2 backdrop-blur-md">
            {flash}
          </span>
        </p>
      )}

      <aside
        aria-label="Gesture mode"
        className="fixed bottom-4 left-4 z-[55] w-[13rem] overflow-hidden rounded-2xl border border-line-strong bg-surface/90 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
      >
        <div className="relative aspect-[4/3] bg-bg">
          <video
            ref={video}
            muted
            playsInline
            aria-hidden="true"
            className="absolute inset-0 size-full -scale-x-100 object-cover opacity-60"
          />
          <canvas
            ref={canvas}
            width={PREVIEW_W * 2}
            height={PREVIEW_H * 2}
            aria-hidden="true"
            className="absolute inset-0 size-full"
          />
          {!running && (
            <div className="absolute inset-0 grid place-items-center">
              <span className="size-6 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
            </div>
          )}
          <span className="absolute top-2 left-2 rounded-full bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-muted">
            🔒 on-device
          </span>
        </div>

        <div className="flex flex-col gap-2.5 p-3">
          <p role="status" aria-live="polite" className="flex items-center gap-2 text-xs text-text">
            <span
              aria-hidden="true"
              className={
                'size-1.5 shrink-0 rounded-full ' +
                (running && hud.present ? 'bg-accent shadow-[0_0_8px_#3ce8ff]' : 'bg-muted')
              }
            />
            {status}
          </p>
          <ul className="grid grid-cols-3 gap-1 font-mono text-[10px] leading-tight text-muted">
            <li>
              <span aria-hidden="true">✋</span> move
            </li>
            <li>
              <span aria-hidden="true">🤏</span> click
            </li>
            <li>
              <span aria-hidden="true">↕</span> swipe
            </li>
          </ul>
          <button
            type="button"
            onClick={onStop}
            className="rounded-full border border-line-strong py-1.5 text-xs text-text transition-colors hover:border-accent/60 hover:text-accent"
          >
            Stop gesture mode <span className="text-muted">(Esc)</span>
          </button>
        </div>
      </aside>
    </>
  );
}
