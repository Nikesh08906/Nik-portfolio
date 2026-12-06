import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { profile } from '../data/content';
import { prefersReducedMotion } from '../lib/gsap';
import { markIntroDone } from '../lib/intro';
import { setScrollLocked } from '../lib/lenis';

const SEEN_KEY = 'sn-intro-seen';

/** Play once per browser session, and never for reduced-motion users. */
function shouldPlay(): boolean {
  try {
    if (prefersReducedMotion() || sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // storage blocked: still fine to play
  }
  return true;
}

// Decided once per page load (StrictMode may call state initialisers twice).
let decision: boolean | undefined;
const decide = (): boolean => (decision ??= shouldPlay());

/** Waits for the display font (so the outline draws the right glyphs), but never longer than `ms`. */
const fontsReady = (ms: number) =>
  Promise.race([
    document.fonts?.load(`700 120px "Bricolage Grotesque Variable"`) ?? Promise.resolve(),
    new Promise((r) => setTimeout(r, ms)),
  ]);

/**
 * ≤1.5s intro: the name is "written" as glowing outlines letter by letter,
 * fills in, then the curtain lifts and the hero reveals.
 */
export function Preloader() {
  const [visible, setVisible] = useState(decide);
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!visible || !el) {
      markIntroDone();
      return;
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    setScrollLocked(true);

    // The animation itself is CSS (globals.css, .preloader): no style reads, so no layout work
    // on the main thread while the page boots. JS only starts it and counts 000 → 100.
    let cancelled = false;
    let raf = 0;
    let fallback = 0;
    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      markIntroDone();
      setScrollLocked(false);
      setVisible(false);
    };
    const onStart = (e: AnimationEvent) => e.animationName === 'preloader-lift' && markIntroDone();
    const onEnd = (e: AnimationEvent) => e.animationName === 'preloader-lift' && finish();
    el.addEventListener('animationstart', onStart);
    el.addEventListener('animationend', onEnd);

    fontsReady(250).then(() => {
      if (cancelled) return;
      el.classList.add('is-playing');
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / 1000);
        const eased = 0.5 - Math.cos(Math.PI * t) / 2; // ease-in-out over 1s, like the line
        if (counter.current) counter.current.textContent = String(Math.round(eased * 100)).padStart(3, '0');
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      fallback = window.setTimeout(finish, 2500); // in case animation events never arrive
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      el.removeEventListener('animationstart', onStart);
      el.removeEventListener('animationend', onEnd);
      setScrollLocked(false);
    };
  }, [visible]);

  if (!visible) return null;

  const letters = [...profile.name];
  return (
    <div
      ref={root}
      role="presentation"
      className="preloader fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg"
    >
      <svg
        viewBox="0 0 1000 200"
        className="w-[min(88vw,58rem)] overflow-visible"
        aria-label={profile.name}
        role="img"
      >
        <text
          x="500"
          y="150"
          textAnchor="middle"
          className="font-display"
          fontSize="170"
          fontWeight="700"
          letterSpacing="-8"
          fill="#e8eaf0"
          stroke="#3ce8ff"
          strokeWidth="1.6"
          style={{ filter: 'drop-shadow(0 0 6px rgb(60 232 255 / 0.55))' }}
        >
          {letters.map((ch, i) => (
            <tspan key={i} data-letter={ch === ' ' ? undefined : ''} style={{ '--i': i } as CSSProperties}>
              {ch === ' ' ? ' ' : ch}
            </tspan>
          ))}
        </text>
      </svg>
      <div className="mt-8 flex w-[min(88vw,58rem)] items-center gap-4 font-mono text-xs text-muted">
        <span>{profile.title}</span>
        <span className="relative h-px flex-1 bg-line">
          <span data-preloader-line className="absolute inset-0 origin-left bg-accent" />
        </span>
        <span ref={counter} className="text-accent tabular-nums">
          000
        </span>
      </div>
    </div>
  );
}
