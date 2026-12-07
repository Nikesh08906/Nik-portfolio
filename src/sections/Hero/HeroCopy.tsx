import { FiArrowDownRight, FiDownload } from 'react-icons/fi';
import { StatusPill } from '../../components/StatusPill';
import { heroChips, isTodo, profile } from '../../data/content';
import { scrollToTarget } from '../../lib/scroll';

/** Left half of the hero: who, what, and the two ways in. */
export function HeroCopy() {
  return (
    <div className="flex flex-col items-start">
      <StatusPill />
      <h1
        id="hero-heading"
        className="mt-8 text-[clamp(3.75rem,10vw,8.5rem)] leading-[0.86] tracking-[-0.055em]"
      >
        <span className="block">{profile.firstName}</span>
        <span className="block">
          {profile.lastName}
          <span className="text-accent">.</span>
        </span>
      </h1>
      <p className="mt-8 max-w-[22ch] font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.1] font-medium tracking-[-0.02em]">
        {profile.heroLine}
      </p>
      {!isTodo(profile.subLine) ? (
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">{profile.subLine}</p>
      ) : (
        <p className="mt-4 max-w-md text-sm text-muted">{profile.subLine}</p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#work"
          onClick={(e) => {
            const el = document.getElementById('work');
            if (!el) return;
            e.preventDefault();
            scrollToTarget(el);
          }}
          className="btn btn-accent group"
        >
          See my work
          <FiArrowDownRight
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </a>
        <a href={profile.resume} className="btn btn-ghost">
          <FiDownload aria-hidden="true" />
          Résumé
        </a>
      </div>
      <ul aria-label="Main tools" className="mt-8 flex flex-wrap gap-2">
        {heroChips.map((chip) => (
          <li key={chip} className="tag">
            {chip}
          </li>
        ))}
      </ul>
    </div>
  );
}
