import { profile } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="container-x border-t border-line pt-10 pb-32 sm:pb-36">
      <div className="flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          Designed &amp; built by <span className="text-text">{profile.name}</span> · © {year}
        </p>
        <p className="font-mono text-xs">No trackers. Gesture video never leaves your device.</p>
        <div className="flex gap-6">
          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Source code<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
