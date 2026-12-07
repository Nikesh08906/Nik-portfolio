import { isTodo, profile } from '../data/content';
import { LiveClock } from './LiveClock';

/** "● Open to work · City · 21:04 IST" */
export function StatusPill() {
  return (
    <p className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-surface/70 px-4 py-2 font-mono text-xs text-muted">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
        <span className="relative size-2 rounded-full bg-ok" />
      </span>
      <span className="text-text">{profile.status}</span>
      {!isTodo(profile.city) && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {profile.city}, {profile.country}
          </span>
        </>
      )}
      <span aria-hidden="true">·</span>
      <LiveClock withSeconds={false} />
    </p>
  );
}
