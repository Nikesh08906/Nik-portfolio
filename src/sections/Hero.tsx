import { useLayoutEffect, useRef, type CSSProperties, type RefObject } from 'react';
import { FiArrowDownRight, FiDownload } from 'react-icons/fi';
import { heroChips, profile } from '../data/content';
import { ButtonLink } from '../components/Button';
import { Chip } from '../components/Chip';
import { StatusPill } from '../components/StatusPill';
import { GestureButton } from '../gestures/GestureButton';
import { onIntroDone } from '../lib/intro';
import { HeroCanvas } from '../three/HeroCanvas';

/**
 * Hero entrance, played when the preloader lifts (or straight away on repeat visits).
 * The headline is painted from the very first frame, under the preloader, so it counts as
 * the Largest Contentful Paint immediately. When the intro starts it drops into its masks
 * for one frame and rises; the other hero items fade up after it (CSS, see globals.css).
 */
function useHeroIntro(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    return onIntroDone(() => {
      el.classList.add('hero-drop');
      void el.offsetHeight; // commit the dropped state before transitioning out of it
      el.classList.remove('hero-drop', 'hero-pending');
    });
  }, [root]);
}

const order = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * Static glow + rings: shown instantly, kept on phones / low-power devices,
 * and covered by the 3D scene (which fades in on top) everywhere else.
 */
function HeroBackdrop() {
  return (
    <div
      data-hero-backdrop
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 left-[62%] aspect-square w-[min(85vw,52rem)] -translate-x-1/2 -translate-y-1/2 sm:left-[82%] lg:left-[70%] [@media(max-height:500px)_and_(orientation:landscape)]:left-[82%] [@media(max-height:500px)_and_(orientation:landscape)]:w-[110vh]">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(60_232_255/0.22),transparent_65%)] blur-2xl" />
        <div className="absolute inset-[30%] rounded-full border border-accent/25" />
        <div className="absolute inset-[22%] rounded-full border border-dashed border-line-strong" />
        <div className="absolute inset-[10%] rounded-full border border-line" />
        <div className="absolute inset-[44%] rounded-full bg-accent/80 shadow-[0_0_80px_20px_rgb(60_232_255/0.35)] blur-[2px]" />
      </div>
      <HeroCanvas />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useHeroIntro(ref);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-heading"
      className="hero-pending relative flex min-h-[100svh] flex-col"
    >
      <HeroBackdrop />

      <div className="container-x relative flex items-center justify-between pt-6">
        <a
          data-intro
          style={order(0)}
          href="#top"
          className="font-display text-lg font-bold"
          aria-label={`${profile.name}, home`}
        >
          SN<span className="text-accent">.</span>
        </a>
        <div data-intro style={order(1)}>
          <StatusPill />
        </div>
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center py-16">
        <p data-intro style={order(0)} className="eyebrow mb-6">
          {profile.title}
        </p>
        <h1
          id="hero-heading"
          className="text-[clamp(4rem,15vw,12rem)] leading-[0.86] font-bold tracking-[-0.055em] [@media(max-height:500px)_and_(orientation:landscape)]:text-[clamp(3rem,19vh,6rem)]"
        >
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <span data-hero-line style={order(0)} className="block">
              {profile.firstName}
            </span>
          </span>
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <span data-hero-line style={order(1)} className="block">
              {profile.lastName}
              <span className="text-accent drop-shadow-[0_0_24px_rgb(60_232_255/0.7)]">.</span>
            </span>
          </span>
        </h1>
        <p
          data-intro
          style={order(2)}
          className="mt-8 max-w-xl text-xl leading-snug text-text/90 sm:text-2xl"
        >
          {profile.pitch}
        </p>

        <div data-intro style={order(3)} className="mt-10 flex flex-wrap gap-3">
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

        <ul data-intro style={order(4)} aria-label="Main technologies" className="mt-10 flex flex-wrap gap-2">
          {heroChips.map((c) => (
            <li key={c}>
              <Chip label={c} size="sm" />
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x relative flex items-end justify-between gap-6 pb-28 sm:pb-32">
        <a
          data-intro
          style={order(5)}
          href="#stats"
          className="eyebrow group flex items-center gap-3 transition-colors hover:text-text"
        >
          <span className="relative h-10 w-px overflow-hidden bg-line-strong" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_1.8s_ease-in-out_infinite] bg-accent" />
          </span>
          Scroll
        </a>
        <div data-intro style={order(5)}>
          <GestureButton />
        </div>
      </div>
    </section>
  );
}
