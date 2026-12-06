import { LayoutGroup, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { onIntroDone } from '../lib/intro';
import { navLinks } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/cn';
import { LiveClock } from './LiveClock';

const ids = navLinks.map((l) => l.id);

/** Floating pill navbar at the bottom of the screen, with active-section highlight and live IST clock. */
export function Navbar() {
  const active = useActiveSection(ids);
  const [shown, setShown] = useState(false);
  useEffect(() => onIntroDone(() => setShown(true)), []);

  return (
    <m.nav
      initial={false}
      animate={shown ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
      transition={{ duration: 0.6, delay: shown ? 0.35 : 0, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Primary"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-2 min-[360px]:px-3 sm:bottom-6"
    >
      <div className="flex items-center gap-1 rounded-full border border-line bg-surface/75 p-1.5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <a
          href="#top"
          aria-label="Back to top"
          className="hidden size-9 items-center justify-center rounded-full font-display text-sm font-bold text-text transition-colors hover:text-accent sm:flex"
        >
          SN<span className="text-accent">.</span>
        </a>
        <LayoutGroup>
          <ul className="flex items-center">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-[0.4375rem] py-2 text-xs font-medium transition-colors duration-300 min-[360px]:px-2.5 sm:px-3.5 sm:text-sm',
                      isActive ? 'text-accent' : 'text-muted hover:text-text',
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-accent/25 bg-accent-dim"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
        <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-line-strong xl:block" />
        <LiveClock className="hidden pr-3 pl-1 font-mono text-xs text-muted xl:block" />
      </div>
    </m.nav>
  );
}
