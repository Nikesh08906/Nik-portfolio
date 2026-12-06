import { useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react';
import { milestones, nextMilestone, type Milestone } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/cn';
import { gsap, ScrollTrigger } from '../lib/gsap';

const ITEM_W = 340; // px per milestone on desktop
const PATH_H = 120; // px height of the path band
const TIP_AT = 0.62; // the path's drawn tip sits at 62% of the viewport width

type Item = Milestone & { isNext?: boolean };

/** Node positions + a smooth wave through them (horizontal tangents at each node). */
function buildPath(count: number) {
  const nodes = Array.from({ length: count }, (_, i) => ({ x: i * ITEM_W + 8, y: i % 2 ? 84 : 36 }));
  const half = ITEM_W / 2;
  let d = `M${nodes[0].x} ${nodes[0].y}`;
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    d += ` C${a.x + half} ${a.y} ${b.x - half} ${b.y} ${b.x} ${b.y}`;
  }
  const last = nodes[nodes.length - 1];
  d += ` C${last.x + half} ${last.y} ${last.x + ITEM_W - half} 60 ${last.x + ITEM_W - 40} 60`;
  return { nodes, d, width: count * ITEM_W };
}

function MilestoneText({ item }: { item: Item }) {
  return (
    <>
      <p className="font-mono text-xs tracking-wider text-accent uppercase">{item.date}</p>
      <h3 className={cn('mt-2 text-2xl font-semibold', item.isNext && 'text-accent')}>{item.title}</h3>
      <p className="mt-2 text-muted">{item.description}</p>
    </>
  );
}

/** Desktop: the section pins and the timeline scrolls sideways while the path draws itself. */
function HorizontalTimeline({ items, animate }: { items: Item[]; animate: boolean }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const glow = useRef<SVGPathElement>(null);
  const core = useRef<SVGPathElement>(null);
  const { nodes, d, width } = useMemo(() => buildPath(items.length), [items.length]);

  useLayoutEffect(() => {
    if (!animate || !section.current || !track.current || !core.current || !glow.current) return;
    const trackEl = track.current;
    const paths = [core.current, glow.current];
    const total = core.current.getTotalLength();

    // x → path length lookup, so the drawn tip follows the viewport exactly.
    const samples = Array.from({ length: 241 }, (_, i) => {
      const l = (total * i) / 240;
      return { l, x: core.current!.getPointAtLength(l).x };
    });
    const lengthAtX = (x: number) => {
      if (x <= samples[0].x) return 0;
      const j = samples.findIndex((s) => s.x >= x);
      if (j === -1) return total;
      const a = samples[j - 1];
      const b = samples[j];
      return a.l + ((x - a.x) / (b.x - a.x || 1)) * (b.l - a.l);
    };

    const nodeEls = gsap.utils.toArray<HTMLElement>('[data-node]', trackEl);
    const itemEls = gsap.utils.toArray<HTMLElement>('[data-item]', trackEl);
    paths.forEach((p) => {
      p.style.strokeDasharray = `${total}`;
    });

    const svg = trackEl.querySelector('svg')!;
    const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
    const render = (progress: number) => {
      const x = -progress * distance();
      gsap.set(trackEl, { x });
      // tip in path coordinates = viewport point minus where the SVG starts on screen
      const svgLeft = svg.getBoundingClientRect().left;
      const tip = window.innerWidth * TIP_AT - svgLeft;
      const drawn = lengthAtX(tip);
      paths.forEach((p) => (p.style.strokeDashoffset = `${total - drawn}`));
      nodes.forEach((n, i) => {
        const lit = n.x <= tip;
        nodeEls[i].dataset.lit = String(lit);
        itemEls[i].dataset.lit = String(lit);
      });
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });
      render(0);
    });

    return () => {
      ctx.revert();
      gsap.set(trackEl, { clearProps: 'transform' });
      paths.forEach((p) => {
        p.style.strokeDasharray = '';
        p.style.strokeDashoffset = '';
      });
    };
  }, [animate, nodes]);

  // Without motion every node is lit and the path is fully drawn; the row scrolls natively instead.
  const staticLit = String(!animate);

  return (
    <div ref={section} className="flex min-h-screen flex-col justify-center overflow-hidden py-24">
      <div className="container-x">
        <SectionHeading
          id="journey-heading"
          index="03"
          eyebrow="Journey"
          title="How I got here, one build at a time."
          className="mb-12 md:mb-16"
        />
      </div>
      <div
        className={cn(!animate && 'overflow-x-auto pb-6')}
        {...(!animate && { role: 'region', 'aria-label': 'Timeline', tabIndex: 0 })}
      >
        <div
          ref={track}
          className="relative w-max will-change-transform"
          style={
            {
              '--pl': 'calc(max(0px, (100vw - 78rem) / 2) + clamp(1.25rem, 4vw, 3rem))',
              paddingLeft: 'var(--pl)',
              paddingRight: 'clamp(1.25rem, 4vw, 3rem)',
            } as CSSProperties
          }
        >
          <svg
            aria-hidden="true"
            width={width}
            height={PATH_H}
            viewBox={`0 0 ${width} ${PATH_H}`}
            fill="none"
            className="overflow-visible"
          >
            <path d={d} stroke="rgb(255 255 255 / 0.08)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path ref={glow} d={d} stroke="rgb(60 232 255 / 0.22)" strokeWidth="8" strokeLinecap="round" />
            <path ref={core} d={d} stroke="#3ce8ff" strokeWidth="2" strokeLinecap="round" />
          </svg>

          {nodes.map((n, i) => (
            <span
              key={i}
              data-node
              data-lit={staticLit}
              aria-hidden="true"
              className="journey-node absolute"
              style={{ left: `calc(${n.x}px + var(--pl))`, top: n.y }}
            />
          ))}

          <ol className="mt-6 flex">
            {items.map((item, i) => (
              <li
                key={`${item.title}-${i}`}
                data-item
                data-lit={staticLit}
                className="journey-item pr-10"
                style={{ width: ITEM_W }}
              >
                <MilestoneText item={item} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Mobile: a vertical list whose glowing spine fills in as you scroll. */
function VerticalTimeline({ items, animate }: { items: Item[]; animate: boolean }) {
  const list = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    if (!animate || !list.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-spine]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: list.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>('[data-item]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 70%',
          onEnter: () => (el.dataset.lit = 'true'),
          onLeaveBack: () => (el.dataset.lit = 'false'),
        });
      });
    }, list);
    return () => ctx.revert();
  }, [animate]);

  return (
    <div className="container-x section-y">
      <SectionHeading
        id="journey-heading"
        index="03"
        eyebrow="Journey"
        title="How I got here, one build at a time."
      />
      <ol ref={list} className="relative flex flex-col gap-12 pl-9">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
        <span
          aria-hidden="true"
          data-spine
          className="absolute top-2 bottom-2 left-[4px] w-[3px] origin-top rounded-full bg-accent shadow-[0_0_12px_rgb(60_232_255/0.7)]"
        />
        {items.map((item, i) => (
          <li
            key={`${item.title}-${i}`}
            data-item
            data-lit={String(!animate)}
            className="journey-item relative"
          >
            <span aria-hidden="true" className="journey-node absolute top-1 -left-9" />
            <MilestoneText item={item} />
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Journey() {
  const desktop = useMediaQuery('(min-width: 768px)');
  const reduced = useReducedMotion();
  const items: Item[] = useMemo(() => [...milestones, { date: 'Now', ...nextMilestone, isNext: true }], []);

  return (
    <section id="journey" aria-labelledby="journey-heading">
      {desktop ? (
        <HorizontalTimeline items={items} animate={!reduced} />
      ) : (
        <VerticalTimeline items={items} animate={!reduced} />
      )}
    </section>
  );
}
