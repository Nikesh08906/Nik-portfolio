import { LayoutGroup, motion } from 'framer-motion';
import { navLinks } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/cn';
import { LiveClock } from './LiveClock';

const ids = navLinks.map((l) => l.id);

/** Floating pill navbar at the bottom of the screen, with active-section highlight and live IST clock. */
export function Navbar() {
  const active = useActiveSection(ids);

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
      <div className="border-line bg-surface/75 flex items-center gap-1 rounded-full border p-1.5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-display text-text hover:text-accent hidden size-9 items-center justify-center rounded-full text-sm font-bold transition-colors sm:flex"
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
                      'relative block rounded-full px-2.5 py-2 text-xs font-medium transition-colors duration-300 sm:px-3.5 sm:text-sm',
                      isActive ? 'text-accent' : 'text-muted hover:text-text',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="border-accent/25 bg-accent-dim absolute inset-0 rounded-full border"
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
        <span aria-hidden="true" className="bg-line-strong mx-1 hidden h-5 w-px md:block" />
        <LiveClock className="text-muted hidden pr-3 pl-1 font-mono text-xs md:block" />
      </div>
    </nav>
  );
}
