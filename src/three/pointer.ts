/**
 * Shared pointer input for the 3D scene, normalised to -1…1 (x right, y up).
 * The mouse writes to it by default; gesture mode (Phase 4) can take over with source = 'hand'.
 */
export const pointer = { x: 0, y: 0, source: 'mouse' as 'mouse' | 'hand' };

let listeners = 0;
const onMove = (e: PointerEvent) => {
  if (pointer.source !== 'mouse') return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
};

/** Start tracking the mouse. Returns a cleanup; safe to call from several components. */
export function trackMouse(): () => void {
  if (listeners++ === 0) window.addEventListener('pointermove', onMove, { passive: true });
  return () => {
    if (--listeners === 0) window.removeEventListener('pointermove', onMove);
  };
}

/** Feed a hand position (already normalised to -1…1). Pass null to hand control back to the mouse. */
export function setHandPointer(pos: { x: number; y: number } | null): void {
  if (!pos) {
    pointer.source = 'mouse';
    return;
  }
  pointer.source = 'hand';
  pointer.x = pos.x;
  pointer.y = pos.y;
}
