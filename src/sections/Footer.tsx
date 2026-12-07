import { FiArrowUp } from 'react-icons/fi';
import { profile } from '../data/content';
import { scrollToTarget } from '../lib/scroll';

/** The bench again, small, at closing time: the site ends where it started. */
function ClosingBench() {
  return (
    <svg viewBox="0 0 240 70" className="h-14 w-48 text-line-strong" aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 54 H234 M20 54 V68 M220 54 V68" />
        <rect x="104" y="18" width="62" height="40" rx="4" transform="translate(0 -6)" />
        <path d="M135 52 V54" />
        <path d="M58 52 h14 v-10 h-14 z M72 45 h4 a3 3 0 0 1 0 6 h-4" />
        <path d="M206 53 L198 26 L184 10" />
        <path d="M176 10 h16 l-4 -7 h-8 z" />
      </g>
      <path d="M180 12 L170 52 H204 L192 12 Z" fill="var(--accent)" fillOpacity="0.12" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="container-x border-t border-line pt-10 pb-28 md:pb-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <ClosingBench />
          <p className="text-sm text-muted">
            Designed &amp; built by <span className="text-text">{profile.name}</span> · 2026
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('top');
            }}
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
          >
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            Source code ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
