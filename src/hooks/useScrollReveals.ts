import { useLayoutEffect } from 'react';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/gsap';

/**
 * Fades up every element marked `data-reveal` as it enters the viewport, in small staggered batches.
 * `data-reveal="stagger"` on a parent reveals its direct children one after another instead.
 */
export function useScrollReveals(): void {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal="true"], [data-reveal=""]');
      gsap.set(singles, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(singles, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }),
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((parent) => {
        const children = Array.from(parent.children);
        gsap.from(children, {
          autoAlpha: 0,
          y: 16,
          duration: 0.5,
          stagger: Math.min(0.04, 0.3 / children.length),
          scrollTrigger: { trigger: parent, start: 'top 90%', once: true },
        });
      });
    });
    // Triggers were created by many components in mount order; sort them by page position
    // (so pin spacing from the Journey section is accounted for), then recompute.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    // Fonts and images change layout after first paint; recompute trigger positions once they settle.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);
}
