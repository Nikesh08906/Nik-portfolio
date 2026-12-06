import { FiArrowDownRight, FiDownload } from 'react-icons/fi';
import { heroChips, profile } from '../data/content';
import { ButtonLink } from '../components/Button';
import { Chip } from '../components/Chip';
import { StatusPill } from '../components/StatusPill';
import { GestureButton } from '../gestures/GestureButton';

/** Static glow + rings. Stand-in for the 3D scene (Phase 3) and its fallback on low-end devices. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-[62%] aspect-square w-[min(85vw,52rem)] -translate-x-1/2 -translate-y-1/2 sm:left-[70%]">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(60_232_255/0.22),transparent_65%)] blur-2xl" />
        <div className="border-accent/25 absolute inset-[30%] rounded-full border" />
        <div className="border-line-strong absolute inset-[22%] rounded-full border border-dashed" />
        <div className="border-line absolute inset-[10%] rounded-full border" />
        <div className="bg-accent/80 absolute inset-[44%] rounded-full shadow-[0_0_80px_20px_rgb(60_232_255/0.35)] blur-[2px]" />
      </div>
      <div className="to-bg absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] flex-col">
      <HeroBackdrop />

      <div className="container-x relative flex items-center justify-between pt-6">
        <a href="#top" className="font-display text-lg font-bold" aria-label={`${profile.name}, home`}>
          SN<span className="text-accent">.</span>
        </a>
        <StatusPill />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center py-16">
        <p className="eyebrow mb-6">{profile.title}</p>
        <h1
          id="hero-heading"
          className="text-[clamp(4rem,15vw,12rem)] leading-[0.86] font-bold tracking-[-0.055em]"
        >
          {profile.firstName}
          <br />
          {profile.lastName}
          <span className="text-accent drop-shadow-[0_0_24px_rgb(60_232_255/0.7)]">.</span>
        </h1>
        <p className="text-text/90 mt-8 max-w-xl text-xl leading-snug sm:text-2xl">{profile.pitch}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#work">
            See my work
            <FiArrowDownRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </ButtonLink>
          <ButtonLink href={profile.resume} variant="ghost" download>
            <FiDownload aria-hidden="true" />
            Résumé
          </ButtonLink>
        </div>

        <ul aria-label="Main technologies" className="mt-10 flex flex-wrap gap-2">
          {heroChips.map((c) => (
            <li key={c}>
              <Chip label={c} size="sm" />
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x relative flex items-end justify-between gap-6 pb-28 sm:pb-32">
        <a href="#stats" className="eyebrow group hover:text-text flex items-center gap-3 transition-colors">
          <span className="bg-line-strong relative h-10 w-px overflow-hidden" aria-hidden="true">
            <span className="bg-accent absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_1.8s_ease-in-out_infinite]" />
          </span>
          Scroll
        </a>
        <GestureButton />
      </div>
    </section>
  );
}
