import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor="hover"]';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

/**
 * Desktop-only custom cursor: a precise dot plus a ring that trails behind it.
 * Grows over interactive elements and steps aside over text fields (native caret stays).
 * The animation loop only runs while the ring is catching up, so an idle page costs nothing.
 */
export function Cursor() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let visible = false;

    const render = () => {
      const ease = reduced ? 1 : 0.2;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1) raf = requestAnimationFrame(render);
      else raf = 0;
    };

    const setVisible = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      root.dataset.cursorVisible = v ? 'true' : 'false';
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        pos.x = target.x;
        pos.y = target.y;
      }
      setVisible(true);
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      if (!raf) raf = requestAnimationFrame(render);

      const el = e.target as Element | null;
      root.dataset.cursor = el?.closest(TEXT) ? 'text' : el?.closest(INTERACTIVE) ? 'hover' : 'default';
    };
    const onLeave = () => setVisible(false);
    const onDown = () => (root.dataset.cursorDown = 'true');
    const onUp = () => (root.dataset.cursorDown = 'false');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-custom-cursor');
      delete root.dataset.cursor;
      delete root.dataset.cursorVisible;
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [finePointer, reduced]);

  if (!finePointer) return null;
  return (
    <div aria-hidden="true" className="cursor">
      <div ref={ring} className="cursor-ring">
        <span />
      </div>
      <div ref={dot} className="cursor-dot">
        <span />
      </div>
    </div>
  );
}
