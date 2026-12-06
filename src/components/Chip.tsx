import type { IconType } from 'react-icons';
import { cn } from '../lib/cn';

interface Props {
  label: string;
  icon?: IconType;
  size?: 'sm' | 'md';
  className?: string;
}

/** Pill chip with optional icon and a soft accent glow on hover. */
export function Chip({ label, icon: Icon, size = 'md', className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 text-text/90 transition-[border-color,box-shadow,color] duration-300 hover:border-accent/50 hover:text-text hover:shadow-glow',
        size === 'sm' ? 'px-3 py-1 font-mono text-[11px] tracking-wide' : 'px-3.5 py-2 text-sm',
        className,
      )}
    >
      {Icon ? (
        <Icon aria-hidden="true" className="size-4 shrink-0 text-muted" />
      ) : size === 'md' ? (
        <span aria-hidden="true" className="font-mono text-[10px] text-muted">
          {label.slice(0, 2).toUpperCase()}
        </span>
      ) : null}
      {label}
    </span>
  );
}
