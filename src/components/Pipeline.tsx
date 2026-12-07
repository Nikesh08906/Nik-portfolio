import type { CSSProperties } from 'react';
import type { CaseStudy } from '../data/content';
import { cn } from '../lib/cn';

interface Props {
  steps: CaseStudy['pipeline'];
  /** how many steps are lit, from the left (Phase 2 animates this); all by default */
  lit?: number;
  className?: string;
}

/**
 * A case study's pipeline as connected boxes: a row on wide screens, a column on phones.
 * Each step has `data-lit`; lit steps glow, which is the only glow besides buttons.
 */
export function Pipeline({ steps, lit = steps.length, className }: Props) {
  return (
    <figure className={cn('bg-grid rounded-[12px] border border-line p-4 sm:p-5', className)}>
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
        <span>Pipeline</span>
        <span>{steps.length} stages</span>
      </figcaption>
      <ol
        className="grid gap-2 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] md:gap-0"
        style={{ '--n': steps.length } as CSSProperties}
      >
        {steps.map((step, i) => (
          <li
            key={`${step.label}-${i}`}
            data-lit={i < lit}
            className="pipeline-step relative flex items-center md:flex-col md:items-stretch"
          >
            <div className="pipeline-step__box flex w-full items-center gap-3 rounded-[10px] border border-line bg-surface px-3 py-3 transition-[border-color,box-shadow] duration-500 md:min-h-[4.5rem]">
              <span className="pipeline-step__index grid size-6 shrink-0 place-items-center rounded-md border border-line font-mono text-[10px] text-muted transition-colors duration-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-tight font-medium">{step.label}</span>
                <span className="mt-1 block truncate font-mono text-[10px] text-muted">{step.detail}</span>
              </span>
            </div>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-full left-6 h-2 w-px bg-line-strong md:top-1/2 md:right-0 md:left-auto md:h-px md:w-2 md:translate-x-1/2"
              />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
