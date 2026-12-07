import { LayoutGroup, m } from 'framer-motion';
import { navLinks, profile } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/cn';
import { scrollToTarget } from '../lib/scroll';
import { LiveClock } from './LiveClock';

const TRACKED = navLinks.filter((l) => l.id !== 'top').map((l) => l.id);

/** Floating pill nav (tablet and up): section links with the active one lit, live IST clock, availability dot. */
export function Dock() {
  const active = useActiveSection(TRACKED) ?? 'top';

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-5 z-50 hidden justify-center px-4 md:flex">
      <div className="flex items-center gap-1 rounded-full border border-line bg-surface/80 p-1.5 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8)] backdrop-blur-xl">
        <LayoutGroup id="dock">
          <ul className="flex items-center">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(link.id);
                      if (el) scrollToTarget(link.id === 'top' ? 'top' : el);
                    }}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive ? 'text-accent' : 'text-muted hover:text-text',
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="dock-active"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-accent/30 bg-accent/10"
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
        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />
        <p className="flex items-center gap-2 pr-3 pl-1 font-mono text-xs text-muted">
          {profile.available && (
            <span className="relative flex size-2" title="Available for work">
              <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-50 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-ok" />
              <span className="sr-only">Available for work.</span>
            </span>
          )}
          <LiveClock withSeconds={false} />
        </p>
      </div>
    </nav>
  );
}
