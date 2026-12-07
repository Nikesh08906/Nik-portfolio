import { scrollToTarget } from './scroll';

/** Page sections in order, for gesture swipes. */
export const SECTION_IDS = ['top', 'stats', 'work', 'projects', 'journey', 'toolbox', 'contact'] as const;

/** Index of the section whose top has passed 35% of the viewport. */
function currentIndex(): number {
  const line = window.innerHeight * 0.35;
  let index = 0;
  SECTION_IDS.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) index = i;
  });
  return index;
}

/** Scroll to the next (+1) or previous (-1) section. Returns the id scrolled to, or null at either end. */
export function stepSection(step: 1 | -1): string | null {
  const next = currentIndex() + step;
  if (next < 0 || next >= SECTION_IDS.length) return null;
  const id = SECTION_IDS[next];
  const el = document.getElementById(id);
  if (!el) return null;
  scrollToTarget(id === 'top' ? 'top' : el);
  return id;
}
