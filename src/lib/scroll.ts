import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;
let locked = false;

export const getLenis = (): Lenis | null => lenis;

/** Lock/unlock page scrolling (used while the preloader is on screen). */
export function setScrollLocked(value: boolean): void {
  locked = value;
  document.documentElement.style.overflow = value ? 'hidden' : '';
  if (lenis) {
    if (value) lenis.stop();
    else lenis.start();
  }
}

/** Start Lenis and drive it from GSAP's ticker so ScrollTrigger stays perfectly in sync. */
export function initLenis(): () => void {
  const instance = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false });
  lenis = instance;
  if (locked) instance.stop();

  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
}

/**
 * Scroll to an element (or the top) and move keyboard focus there, like a native anchor jump.
 * Uses Lenis when it's running, otherwise the browser's own scroll.
 */
export function scrollToTarget(target: HTMLElement | 'top'): void {
  const el = target === 'top' ? document.getElementById('top') : target;
  const onDone = () => {
    if (!el) return;
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };

  if (lenis) {
    lenis.scrollTo(target === 'top' ? 0 : target, { duration: 0.8, onComplete: onDone });
  } else {
    if (target === 'top') window.scrollTo({ top: 0 });
    else target.scrollIntoView();
    onDone();
  }
}
