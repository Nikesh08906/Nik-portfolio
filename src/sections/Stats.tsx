import { stats } from '../data/content';
import { cn } from '../lib/cn';

/** 02 — lab readings: four big numbers. (Phase 2 counts them up as they scroll into view.) */
export function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-heading" className="container-x">
      <h2 id="stats-heading" className="eyebrow mb-6 font-normal">
        <span className="text-accent">02</span> — Lab readings
      </h2>
      <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              'flex flex-col gap-3 border-line py-10 pr-4 md:py-14',
              i % 2 === 1 && 'border-l pl-5 sm:pl-8',
              i >= 2 && 'border-t lg:border-t-0',
              i === 2 && 'lg:border-l lg:pl-8',
              i === 3 && 'lg:pl-8',
            )}
          >
            <dt className="max-w-[16rem] text-sm leading-snug text-muted">{s.label}</dt>
            <dd className="order-first font-display text-[clamp(3.5rem,8vw,6.5rem)] leading-none font-bold tracking-[-0.05em] tabular-nums">
              <span data-count={s.value}>{s.value}</span>
              {s.suffix && <span className="text-accent">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
