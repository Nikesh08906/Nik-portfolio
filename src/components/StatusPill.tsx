import { profile } from '../data/content';
import { LiveClock } from './LiveClock';

/** "● Open to work · City · 14:32 IST" */
export function StatusPill() {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-muted backdrop-blur-md sm:text-xs">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      <span className="text-text">{profile.status}</span>
      <span aria-hidden="true">·</span>
      <span className="hidden sm:inline">{profile.city}</span>
      <span aria-hidden="true" className="hidden sm:inline">
        ·
      </span>
      <LiveClock withSeconds={false} />
    </p>
  );
}
