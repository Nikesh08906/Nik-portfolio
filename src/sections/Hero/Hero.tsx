import { heroHint } from '../../data/content';
import { GestureButton } from '../../gestures/GestureButton';
import { BenchIllustration } from './BenchIllustration';
import { HeroCopy } from './HeroCopy';

/**
 * 01 — the lab bench. Left: who I am. Right: the bench (a drawing for now; the interactive 3D bench
 * arrives in Phase 3, and the scroll fly-in into the hologram with it).
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] flex-col">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_70%_45%,#000,transparent)]"
      />
      <div className="container-x relative grid flex-1 items-center gap-12 pt-28 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-8 lg:pt-24">
        <HeroCopy />
        <figure className="flex flex-col gap-4">
          <div className="panel relative aspect-[4/3] overflow-hidden bg-bg/40">
            <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
              Bench cam · live
            </span>
            <span
              className="absolute top-3.5 right-4 size-1.5 rounded-full bg-[#ff4d5e] shadow-[0_0_8px_#ff4d5e]"
              aria-hidden="true"
            />
            <BenchIllustration />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">{heroHint}</span>
            <GestureButton />
          </figcaption>
        </figure>
      </div>
      <a
        href="#stats"
        className="relative mx-auto mb-24 flex flex-col items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-muted uppercase transition-colors hover:text-accent md:mb-28"
      >
        Scroll to enter the hologram
        <span aria-hidden="true" className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </a>
    </section>
  );
}
