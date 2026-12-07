import { useRef } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks, profile } from '../data/content';
import { scrollToTarget } from '../lib/scroll';
import { LiveClock } from './LiveClock';
import { PowerSwitch } from './PowerSwitch';
import { SoundToggle } from './SoundToggle';

/**
 * Small screens: a full-screen sheet built on <dialog> (focus is trapped and Esc closes it natively).
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

  const go = (id: string) => {
    dialog.current?.close();
    const el = document.getElementById(id);
    if (el) scrollToTarget(id === 'top' ? 'top' : el);
  };

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="grid size-9 place-items-center rounded-full border border-line bg-surface/80 text-text md:hidden"
      >
        <FiMenu aria-hidden="true" className="size-4" />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg p-0 text-text backdrop:bg-bg/80"
      >
        <div className="container-x flex h-full flex-col py-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Menu</p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => dialog.current?.close()}
              className="grid size-9 place-items-center rounded-full border border-line text-text"
            >
              <FiX aria-hidden="true" className="size-4" />
            </button>
          </div>
          <nav aria-label="Sections" className="mt-12">
            <ol className="flex flex-col">
              {navLinks.map((link, i) => (
                <li key={link.id} className="border-b border-line">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(link.id);
                    }}
                    className="flex items-baseline gap-4 py-4 font-display text-4xl font-bold tracking-tight"
                  >
                    <span className="font-mono text-xs font-normal text-accent">0{i + 1}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <p className="flex items-center gap-2 font-mono text-xs text-muted">
              <span className="size-2 rounded-full bg-ok" aria-hidden="true" />
              {profile.status} · <LiveClock withSeconds={false} />
            </p>
            <div className="flex items-center gap-2">
              <PowerSwitch />
              <SoundToggle />
            </div>
            <a href={profile.resume} className="btn btn-ghost w-full">
              Résumé (PDF)
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
