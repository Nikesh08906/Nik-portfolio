import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { setSound, useLab } from '../lib/lab';

/** Sound is off until the visitor turns it on; the choice is remembered. */
export function SoundToggle() {
  const { soundOn } = useLab();
  const Icon = soundOn ? FiVolume2 : FiVolumeX;
  return (
    <button
      type="button"
      aria-pressed={soundOn}
      aria-label="Interface sounds"
      title={soundOn ? 'Sound on' : 'Sound off'}
      onClick={() => setSound(!soundOn)}
      className="grid size-9 place-items-center rounded-full border border-line bg-surface/80 text-muted transition-colors hover:text-text aria-pressed:text-accent"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
