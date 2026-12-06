import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { RevealText } from './RevealText';

interface Props {
  index: string;
  eyebrow: string;
  id: string;
  title: string;
  intro?: ReactNode;
  className?: string;
}

/** Mono eyebrow ("02 — SELECTED WORK") + large display heading that reveals word by word + optional intro. */
export function SectionHeading({ index, eyebrow, id, title, intro, className }: Props) {
  return (
    <header className={cn('mb-14 max-w-3xl md:mb-20', className)}>
      <p data-reveal className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <RevealText
        id={id}
        text={title}
        className="text-4xl leading-[1.02] font-semibold sm:text-5xl md:text-6xl"
      />
      {intro && (
        <p data-reveal className="mt-6 max-w-xl text-lg text-muted">
          {intro}
        </p>
      )}
    </header>
  );
}
