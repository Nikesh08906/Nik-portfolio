import { useId } from 'react';
import { useToast } from '../components/toast-context';

/**
 * "Enable gesture mode" toggle with an on-device privacy tooltip.
 * Phase 1: UI only. Phase 4 wires it to MediaPipe hand tracking.
 */
export function GestureButton() {
  const tipId = useId();
  const toast = useToast();

  return (
    <div className="group relative inline-flex">
      <button
        type="button"
        aria-describedby={tipId}
        onClick={() => toast('Gesture mode is coming in Phase 4.')}
        className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent-dim px-5 py-3 text-sm font-medium text-accent transition-shadow duration-300 hover:shadow-glow"
      >
        <span aria-hidden="true" className="text-base">
          ✋
        </span>
        Enable gesture mode
      </button>
      <span
        role="tooltip"
        id={tipId}
        className="pointer-events-none absolute right-0 bottom-full mb-3 w-64 translate-y-1 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted opacity-0 shadow-xl transition duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
      >
        Uses your webcam to track your hand.{' '}
        <span className="text-text">All video is processed on your device</span> and never uploaded.
      </span>
    </div>
  );
}
