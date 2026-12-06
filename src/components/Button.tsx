import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { buttonClass, type ButtonVariant } from '../lib/buttonClass';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

/** A link styled as a button. External links open in a new tab safely. */
export function ButtonLink({ variant = 'primary', className, children, href, ...rest }: Props) {
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
