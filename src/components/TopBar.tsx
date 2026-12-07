import { profile } from '../data/content';
import { scrollToTarget } from '../lib/scroll';
import { LogoMark } from './LogoMark';
import { MobileMenu } from './MobileMenu';
import { PowerSwitch } from './PowerSwitch';
import { SoundToggle } from './SoundToggle';

/** Fixed top bar: monogram on the left; lights, sound and résumé on the right (menu on phones). */
export function TopBar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* a soft fade so the bar stays readable over content without a hard background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg/90 via-bg/50 to-transparent"
      />
      <div className="container-x pointer-events-auto relative flex h-16 items-center justify-between sm:h-20">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('top');
          }}
          aria-label={`${profile.name}, back to the top`}
          className="text-text transition-colors hover:text-accent"
        >
          <LogoMark className="h-6 w-11" />
        </a>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <PowerSwitch />
            <SoundToggle />
          </div>
          <a href={profile.resume} className="btn btn-ghost btn-sm hidden bg-surface/60 sm:inline-flex">
            Résumé
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
