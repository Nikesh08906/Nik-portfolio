import { setLights, useLab } from '../lib/lab';

/**
 * The lab's light switch: a physical-looking toggle on a small plate.
 * Off (default) = the night lab; on = lights up (light theme, deeper accent).
 * Phase 3 also changes the 3D lighting mood, Phase 4 adds the click sound.
 */
export function PowerSwitch() {
  const { lightsOn } = useLab();
  return (
    <div
      className="flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pr-1.5 pl-3"
      data-on={lightsOn}
    >
      <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase" aria-hidden="true">
        Lights
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={lightsOn}
        aria-label="Lab lights"
        onClick={() => setLights(!lightsOn)}
        className="power-switch"
      >
        <span className="power-switch__knob" />
      </button>
    </div>
  );
}
