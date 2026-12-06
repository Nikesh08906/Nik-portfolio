import { useLayoutEffect, useRef, useState } from 'react';
import { profile } from '../data/content';
import { gsap, prefersReducedMotion } from '../lib/gsap';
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
    if (!visible) {
      markIntroDone();
      return;
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    setScrollLocked(true);

    let cancelled = false;
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<SVGTSpanElement>('[data-letter]');
      gsap.set(letters, { strokeDasharray: 700, strokeDashoffset: 700, fillOpacity: 0 });

      const count = { v: 0 };
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          setScrollLocked(false);
          setVisible(false);
        },
      });
      tl.to(letters, { strokeDashoffset: 0, duration: 0.65, stagger: 0.045, ease: 'power2.inOut' }, 0)
        .to(
          count,
          {
            v: 100,
            duration: 1,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, '0');
            },
          },
          0,
        )
        .to('[data-preloader-line]', { scaleX: 1, duration: 1, ease: 'power1.inOut' }, 0)
        .to(letters, { fillOpacity: 1, strokeOpacity: 0, duration: 0.3, stagger: 0.02, ease: 'none' }, 0.65)
        .add(markIntroDone, 1.0)
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.45, ease: 'expo.inOut' }, 1.0);

      fontsReady(250).then(() => {
        if (!cancelled) tl.play();
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
      setScrollLocked(false);
    };
  }, [visible]);

  if (!visible) return null;

  const letters = [...profile.name];
  return (
    <div
      ref={root}
      role="presentation"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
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
            <tspan key={i} data-letter={ch === ' ' ? undefined : ''}>
              {ch === ' ' ? ' ' : ch}
            </tspan>
          ))}
        </text>
      </svg>
      <div className="mt-8 flex w-[min(88vw,58rem)] items-center gap-4 font-mono text-xs text-muted">
        <span>{profile.title}</span>
        <span className="relative h-px flex-1 bg-line">
          <span data-preloader-line className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </span>
        <span ref={counter} className="text-accent tabular-nums">
          000
        </span>
      </div>
    </div>
  );
}
