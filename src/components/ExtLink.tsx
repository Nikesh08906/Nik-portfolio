import type { ReactNode } from 'react';
import { isTodo } from '../data/content';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
  /** accessible name when the visible text isn't enough */
  label?: string;
}

/**
 * A link that opens in a new tab, or plain text while its URL is still TODO in content.ts
 * (so the live site never has a dead link).
 */
export function ExtLink({ href, className, children, label }: Props) {
  if (isTodo(href)) {
    return (
      <span className={className} aria-disabled="true" title="Link coming soon">
        {children}
      </span>
    );
  }
  const internal = href.startsWith('/') || href.startsWith('#') || href.startsWith('mailto:');
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...(internal ? {} : { target: '_blank', rel: 'noreferrer' })}
    >
      {children}
    </a>
  );
}
