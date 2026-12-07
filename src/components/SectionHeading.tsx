import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

interface Props {
  /** "03" */
  index: string;
  /** "Selected work" */
  label: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}

/** Every section opens the same way: a mono eyebrow ("03 — SELECTED WORK"), a heading, an optional line. */
export function SectionHeading({ index, label, id, title, intro, className }: Props) {
  return (
    <header className={cn('flex flex-col gap-5', className)}>
      <p className="eyebrow">
        <span className="text-accent">{index}</span> — {label}
      </p>
      <h2 id={id} className="max-w-3xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[0.98]">
        {title}
      </h2>
      {intro && <p className="max-w-xl text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  );
}
