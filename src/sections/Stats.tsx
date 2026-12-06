import { stats } from '../data/content';

/** Big numbers strip. Phase 2 adds the count-up on scroll (targets carry data-count). */
export function Stats() {
  return (
    <section id="stats" aria-label="Highlights" className="container-x">
      <dl className="border-line grid grid-cols-2 border-y lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              'border-line flex flex-col gap-3 px-1 py-10 sm:px-6 md:py-14 ' +
              (i % 2 === 1 ? 'border-l pl-5 ' : '') +
              (i >= 2 ? 'border-t lg:border-t-0 ' : '') +
              (i === 2 ? 'lg:border-l lg:pl-6' : '')
            }
          >
            <dt className="text-muted max-w-[14rem] text-sm">{s.label}</dt>
            <dd className="font-display order-first text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl lg:text-7xl">
              <span data-count={s.value}>{s.value}</span>
              {s.suffix && <span className="text-accent">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
