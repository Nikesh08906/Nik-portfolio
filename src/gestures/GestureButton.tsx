import { useId } from 'react';
import { useGestures } from './gesture-context';

/**
 * "Enable gesture mode" toggle with an on-device privacy tooltip.
 * Hidden entirely where gesture mode can't work (phones, no camera API, insecure origin).
 */
export function GestureButton() {
  const tipId = useId();
  const { status, supported, start, stop } = useGestures();
  if (!supported) return null;

  const on = status !== 'off';
  const label = status === 'starting' ? 'Starting camera…' : on ? 'Gesture mode on' : 'Enable gesture mode';

  return (
    <div className="group relative inline-flex">
      <button
        type="button"
        aria-pressed={on}
        aria-describedby={tipId}
        onClick={on ? stop : start}
        className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent-dim px-5 py-3 text-sm font-medium text-accent transition-shadow duration-300 hover:shadow-glow aria-pressed:bg-accent aria-pressed:text-bg"
      >
        <span aria-hidden="true" className="text-base">
          {status === 'starting' ? '⏳' : '✋'}
        </span>
        {label}
      </button>
      <span
        role="tooltip"
        id={tipId}
        className="pointer-events-none absolute right-0 bottom-full mb-3 w-64 translate-y-1 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted opacity-0 shadow-xl transition duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
      >
        {on ? (
          'Click again or press Esc to turn it off. '
        ) : (
          <>Move with an open palm, pinch to click, swipe up or down to change section. </>
        )}
        <span className="text-text">All video is processed on your device</span> and never uploaded.
      </span>
    </div>
  );
}
