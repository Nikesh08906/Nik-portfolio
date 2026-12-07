import { useEffect, useRef } from 'react';

const INTERACTIVE =
  'a, button, [role="button"], [role="switch"], label, summary, input, textarea, select, [data-cursor="hover"]';

/**
 * Desktop-only cursor: a dot that sits exactly on the pointer and a ring that follows with a lag
 * and grows over anything clickable. Skipped on touch screens; no lag with reduced motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let shown = false;

    const setHidden = (hidden: boolean) => {
      if (dot.current) dot.current.dataset.hidden = String(hidden);
      if (ring.current) ring.current.dataset.hidden = String(hidden);
    };
    setHidden(true);

    // The ring eases toward the pointer each frame (exponential smoothing, ~frame-rate independent).
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(64, now - last) / 16.67;
      last = now;
      const k = reduced ? 1 : 1 - Math.pow(1 - 0.2, dt);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1 ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!shown) {
        shown = true;
        pos.x = target.x;
        pos.y = target.y;
        setHidden(false);
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      const hover = !!(e.target as Element | null)?.closest?.(INTERACTIVE);
      if (ring.current && ring.current.dataset.hover !== String(hover))
        ring.current.dataset.hover = String(hover);
    };
    const onDown = () => ring.current && (ring.current.dataset.down = 'true');
    const onUp = () => ring.current && (ring.current.dataset.down = 'false');
    const onLeave = () => {
      shown = false;
      setHidden(true);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" data-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" data-hidden="true" />
    </>
  );
}
