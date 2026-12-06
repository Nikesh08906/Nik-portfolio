import { cn } from './cn';

export type ButtonVariant = 'primary' | 'ghost';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-[background-color,color,box-shadow,border-color] duration-300 disabled:opacity-60';
const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-bg hover:shadow-glow',
  ghost: 'border border-line-strong text-text hover:border-accent/60 hover:text-accent',
};

export const buttonClass = (variant: ButtonVariant = 'primary', className?: string) =>
  cn(base, variants[variant], className);
