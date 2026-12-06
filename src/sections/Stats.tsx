import { useEffect, useRef } from 'react';
import { stats } from '../data/content';
import { gsap } from '../lib/gsap';
import { cn } from '../lib/cn';

/** Big numbers strip. Each number counts up from 0 the first time the strip scrolls into view. */
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !document.documentElement.classList.contains('motion')) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-count]'));
    nodes.forEach((n) => (n.textContent = '0'));
    const tweens: gsap.core.Tween[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        nodes.forEach((n, i) => {
          const value = { v: 0 };
          tweens.push(
            gsap.to(value, {
              v: Number(n.dataset.count),
              duration: 0.8,
              delay: i * 0.07,
              ease: 'power2.out',
              onUpdate: () => (n.textContent = String(Math.round(value.v))),
            }),
          );
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      tweens.forEach((t) => t.kill());
      nodes.forEach((n) => (n.textContent = n.dataset.count ?? ''));
    };
  }, []);

  return (
    <section ref={ref} id="stats" aria-label="Highlights" className="container-x">
      <dl data-reveal="stagger" className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              'flex flex-col gap-3 border-line px-1 py-10 sm:px-6 md:py-14',
              i % 2 === 1 && 'border-l pl-5',
              i >= 2 && 'border-t lg:border-t-0',
              i === 2 && 'lg:border-l lg:pl-6',
            )}
          >
            <dt className="max-w-[14rem] text-sm text-muted">{s.label}</dt>
            <dd className="order-first font-display text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl lg:text-7xl">
              <span className="sr-only">
                {s.value}
                {s.suffix}
              </span>
              <span aria-hidden="true">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix && <span className="text-accent">{s.suffix}</span>}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
