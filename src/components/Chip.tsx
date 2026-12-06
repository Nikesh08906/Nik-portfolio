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
        'border-line bg-surface/60 text-text/90 hover:border-accent/50 hover:text-text hover:shadow-glow inline-flex items-center gap-2 rounded-full border transition-[border-color,box-shadow,color] duration-300',
        size === 'sm' ? 'px-3 py-1 font-mono text-[11px] tracking-wide' : 'px-3.5 py-2 text-sm',
        className,
      )}
    >
      {Icon ? (
        <Icon aria-hidden="true" className="text-muted size-4 shrink-0" />
      ) : size === 'md' ? (
        <span aria-hidden="true" className="text-muted font-mono text-[10px]">
          {label.slice(0, 2).toUpperCase()}
        </span>
      ) : null}
      {label}
    </span>
  );
}
