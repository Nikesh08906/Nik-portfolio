import { useEffect } from 'react';

const SELECTOR = '[data-reveal], [data-reveal-text]';

/**
 * One IntersectionObserver for every scroll reveal on the page.
 * It only adds the `.is-revealed` class (plus stagger indices); the animation itself is CSS.
 * The hidden starting state applies only when <html> has `.motion` (see main.tsx).
 */
export function useScrollReveals(): void {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        entering.forEach((el, n) => {
          if (el.dataset.reveal === 'stagger') {
            const kids = Array.from(el.children) as HTMLElement[];
            // keep the whole list inside the 0.8s budget
            el.style.setProperty('--step', `${Math.min(40, Math.round(300 / Math.max(kids.length, 1)))}ms`);
            kids.forEach((kid, i) => kid.style.setProperty('--i', String(i)));
          } else if (el.dataset.reveal !== undefined) {
            el.style.setProperty('--delay', `${Math.min(n, 4) * 80}ms`);
          }
          el.classList.add('is-revealed');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
