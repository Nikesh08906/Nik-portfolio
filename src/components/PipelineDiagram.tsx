import type { PipelineStep } from '../data/content';

/**
 * "How it works" diagram: numbered boxes joined by arrows.
 * Each step carries data-pipeline-step so Phase 2 can animate them in sequence.
 */
export function PipelineDiagram({ steps, label }: { steps: PipelineStep[]; label: string }) {
  return (
    <figure className="bg-schematic border-line bg-surface/70 relative rounded-3xl border p-5 sm:p-7">
      <figcaption className="eyebrow mb-6 flex items-center justify-between">
        <span>How it works</span>
        <span aria-hidden="true" className="text-muted/70 text-[10px]">
          {steps.length} stages
        </span>
      </figcaption>
      <ol aria-label={`${label} pipeline`} className="flex flex-col">
        {steps.map((step, i) => (
          <li key={`${step.label}-${i}`} data-pipeline-step={i} className="flex flex-col items-stretch">
            <div className="border-line-strong bg-bg/80 flex items-center gap-4 rounded-2xl border px-4 py-3.5">
              <span
                aria-hidden="true"
                className="border-accent/30 bg-accent-dim text-accent grid size-8 shrink-0 place-items-center rounded-lg border font-mono text-xs"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-text truncate font-medium">{step.label}</span>
                <span className="text-muted truncate font-mono text-[11px]">{step.detail}</span>
              </span>
            </div>
            {i < steps.length - 1 && (
              <svg
                aria-hidden="true"
                data-pipeline-arrow={i}
                className="text-accent/60 ml-[1.95rem] h-7 w-3"
                viewBox="0 0 12 28"
                fill="none"
              >
                <path d="M6 0v24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M1.5 20 6 26l4.5-6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
