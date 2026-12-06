import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

interface Props {
  index: string;
  eyebrow: string;
  id: string;
  children: ReactNode;
  intro?: ReactNode;
  className?: string;
}

/** Mono eyebrow ("02 — SELECTED WORK") + large display heading + optional intro line. */
export function SectionHeading({ index, eyebrow, id, children, intro, className }: Props) {
  return (
    <header className={cn('mb-14 max-w-3xl md:mb-20', className)}>
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="bg-line-strong h-px w-8" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl leading-[1.02] font-semibold sm:text-5xl md:text-6xl">
        {children}
      </h2>
      {intro && <p className="text-muted mt-6 max-w-xl text-lg">{intro}</p>}
    </header>
  );
}
