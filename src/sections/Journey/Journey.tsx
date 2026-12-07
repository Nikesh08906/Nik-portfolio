import { SectionHeading } from '../../components/SectionHeading';
import { milestones, type MilestoneKind } from '../../data/content';
import { cn } from '../../lib/cn';

const badge: Record<MilestoneKind, string> = {
  Education: 'border-line-strong text-muted',
  Project: 'border-accent/40 text-accent',
  Hackathon: 'border-accent/40 bg-accent/10 text-accent',
  Next: 'border-ok/50 text-ok',
};

/**
 * 05 — journey, as a circuit: a trace runs down the left and every milestone is a node on it.
 * Phase 2 turns this into the pinned version (the trace draws itself and a pulse travels along it
 * as you scroll, with one milestone at a time in a large panel). This list stays for reduced motion.
 */
export function Journey() {
  const total = String(milestones.length).padStart(2, '0');
  return (
    <section id="journey" aria-labelledby="journey-heading" className="container-x section-y">
      <SectionHeading
        index="05"
        label="Journey"
        id="journey-heading"
        title="Travel the circuit."
        intro="Every node is a step: school, builds, hackathons, and what’s next."
      />
      <ol className="relative mt-14 md:mt-20">
        {/* the trace */}
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[11px] w-0.5 rounded-full bg-gradient-to-b from-accent via-accent/50 to-line-strong"
        />
        {milestones.map((m, i) => (
          <li
            key={`${m.title}-${i}`}
            className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-5 pb-14 last:pb-0 sm:gap-x-8"
          >
            {/* the node: a square pad with a short trace stub toward the content */}
            <span aria-hidden="true" className="relative mt-3 flex size-6 items-center justify-center">
              <span
                className={cn(
                  'size-3 rotate-45 rounded-[3px] border-2 bg-bg',
                  m.kind === 'Next' ? 'border-ok' : 'border-accent',
                )}
              />
              <span className="absolute top-1/2 left-full h-px w-3 bg-accent/50 sm:w-6" />
            </span>
            <div className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(8rem,14rem)_minmax(0,1fr)_auto] md:items-start">
              <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.85] font-bold tracking-[-0.05em] text-text">
                {m.year}
              </p>
              <div className="flex flex-col gap-2">
                <span
                  className={cn(
                    'w-fit rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase',
                    badge[m.kind],
                  )}
                >
                  {m.kind}
                </span>
                <h3 className="text-2xl tracking-[-0.02em]">{m.title}</h3>
                <p className="font-mono text-xs text-muted">{m.place}</p>
                <p className="max-w-lg leading-relaxed text-muted">{m.line}</p>
              </div>
              <p aria-hidden="true" className="font-mono text-xs text-muted md:pt-2">
                {String(i + 1).padStart(2, '0')} / {total}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
