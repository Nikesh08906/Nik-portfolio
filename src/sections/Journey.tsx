import { milestones, nextMilestone } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Timeline. Phase 1: static — vertical on mobile, horizontally scrollable row on desktop.
 * Phase 2: desktop pins and scrolls sideways while a glowing SVG path draws itself.
 */
export function Journey() {
  const items = [...milestones, { date: 'Now', ...nextMilestone }];
  return (
    <section id="journey" aria-labelledby="journey-heading" className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHeading id="journey-heading" index="03" eyebrow="Journey">
          How I got here, one build at a time.
        </SectionHeading>
      </div>

      <div
        className="container-x md:overflow-x-auto md:pb-6"
        role="region"
        aria-label="Timeline"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be keyboard reachable
        tabIndex={0}
      >
        <ol className="border-line relative flex flex-col gap-10 border-l pl-8 md:w-max md:flex-row md:gap-0 md:border-t md:border-l-0 md:pt-12 md:pl-0">
          {items.map((m, i) => {
            const isNext = i === items.length - 1;
            return (
              <li key={`${m.title}-${i}`} className="relative md:w-72 md:pr-10">
                <span
                  aria-hidden="true"
                  className={
                    'absolute top-1.5 -left-[2.3rem] size-3 rounded-full border md:-top-[3.45rem] md:left-0 ' +
                    (isNext
                      ? 'border-accent bg-bg shadow-glow'
                      : 'border-accent/60 bg-accent shadow-[0_0_16px_rgb(60_232_255/0.6)]')
                  }
                />
                <p className="text-accent font-mono text-xs tracking-wider uppercase">{m.date}</p>
                <h3 className={'mt-2 text-2xl font-semibold ' + (isNext ? 'text-accent' : '')}>{m.title}</h3>
                <p className="text-muted mt-2">{m.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
