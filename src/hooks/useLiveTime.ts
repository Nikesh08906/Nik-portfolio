import { useEffect, useMemo, useState } from 'react';

/** Current time in a given IANA timezone, as "HH:MM:SS" (24h). Updates every second. */
export function useLiveTime(timeZone: string, withSeconds = true): string {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // Align ticks to the start of each second so every clock on the page flips together.
    let interval: number | undefined;
    const timeout = window.setTimeout(
      () => {
        setNow(new Date());
        interval = window.setInterval(() => setNow(new Date()), 1000);
      },
      1000 - (Date.now() % 1000),
    );
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  // Creating an Intl formatter is expensive; build it once per clock, not once per tick.
  const format = useMemo(
    () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: withSeconds ? '2-digit' : undefined,
        hour12: false,
      }),
    [timeZone, withSeconds],
  );
  return format.format(now);
}
