import { useEffect } from 'react';
import { initLenis, scrollToTarget } from '../lib/lenis';
import { useReducedMotion } from './useReducedMotion';

/**
 * Enables Lenis smooth scrolling (skipped for prefers-reduced-motion) and routes
 * in-page "#id" links through it, keeping focus management and the URL hash correct.
 */
export function useSmoothScroll(): void {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const destroy = initLenis();

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href')!;
      const target = hash === '#top' || hash === '#' ? 'top' : document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, '', hash === '#' ? location.pathname : hash);
      scrollToTarget(target);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      destroy();
    };
  }, [reduced]);
}
