import { profile } from '../data/content';
import { useLiveTime } from '../hooks/useLiveTime';

/** Live time in IST, rendered in a <time> element for assistive tech. */
export function LiveClock({ withSeconds = true, className }: { withSeconds?: boolean; className?: string }) {
  const time = useLiveTime(profile.timezone, withSeconds);
  return (
    <time className={className} aria-label={`Local time in India: ${time} ${profile.timezoneLabel}`}>
      <span className="tabular-nums">{time}</span> {profile.timezoneLabel}
    </time>
  );
}
