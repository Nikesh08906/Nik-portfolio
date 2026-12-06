import { useLayoutEffect, useRef } from 'react';
import type { PipelineStep } from '../data/content';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * "How it works" diagram: numbered boxes joined by arrows.
 * On scroll the stages light up one after another and the arrows draw between them,
 * then a slow dash "flow" keeps running along the arrows.
 */
export function PipelineDiagram({ steps, label }: { steps: PipelineStep[]; label: string }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
        defaults: { ease: 'power3.out' },
      });
      tl.from(ref.current, { autoAlpha: 0, y: 30, duration: 0.6 });
      steps.forEach((_, i) => {
        const at = 0.25 + i * 0.16;
        tl.from(
          `[data-pipeline-step="${i}"] [data-box]`,
          { autoAlpha: 0, x: -18, duration: 0.45 },
          at,
        ).fromTo(
          `[data-pipeline-step="${i}"] [data-badge]`,
          { boxShadow: '0 0 0 0 rgb(60 232 255 / 0)' },
          { boxShadow: '0 0 22px 2px rgb(60 232 255 / 0.55)', duration: 0.2, yoyo: true, repeat: 1 },
          at + 0.1,
        );
        if (i < steps.length - 1) {
          tl.from(
            `[data-pipeline-arrow="${i}"]`,
            { scaleY: 0, transformOrigin: 'top', duration: 0.2 },
            at + 0.25,
          );
        }
      });
    }, ref);
    return () => ctx.revert();
  }, [steps]);

  return (
    <figure
      ref={ref}
      className="bg-schematic relative rounded-3xl border border-line bg-surface/70 p-5 sm:p-7"
    >
      <figcaption className="eyebrow mb-6 flex items-center justify-between">
        <span>How it works</span>
        <span aria-hidden="true" className="text-[10px] text-muted/70">
          {steps.length} stages
        </span>
      </figcaption>
      <ol aria-label={`${label} pipeline`} className="flex flex-col">
        {steps.map((step, i) => (
          <li key={`${step.label}-${i}`} data-pipeline-step={i} className="flex flex-col items-stretch">
            <div
              data-box
              className="flex items-center gap-4 rounded-2xl border border-line-strong bg-bg/80 px-4 py-3.5"
            >
              <span
                data-badge
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent-dim font-mono text-xs text-accent"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate font-medium text-text">{step.label}</span>
                <span className="truncate font-mono text-[11px] text-muted">{step.detail}</span>
              </span>
            </div>
            {i < steps.length - 1 && (
              <svg
                aria-hidden="true"
                data-pipeline-arrow={i}
                className="ml-[1.95rem] h-7 w-3 text-accent/60"
                viewBox="0 0 12 28"
                fill="none"
              >
                <path
                  className="pipeline-flow"
                  d="M6 0v24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <path d="M1.5 20 6 26l4.5-6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
