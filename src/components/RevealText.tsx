import { useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { cn } from '../lib/cn';

interface Props {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Extra node appended after the last word (e.g. an accent full stop). It reveals with that word. */
  suffix?: ReactNode;
  /** Seconds between words. */
  stagger?: number;
}

/**
 * Heading that reveals word by word as it scrolls into view.
 * Each word rises out of its own clipping mask. Words stay real text for screen readers and search.
 */
export function RevealText({ text, as: Tag = 'h2', id, className, suffix, stagger = 0.05 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-word]', {
        yPercent: 115,
        rotate: 4,
        duration: 0.7,
        ease: 'expo.out',
        // keep the whole heading inside the 0.8s budget, however many words it has
        stagger: Math.min(stagger, 0.3 / words.length),
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [stagger, words.length]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span data-word className={cn('inline-block origin-bottom-left will-change-transform')}>
              {word}
              {i === words.length - 1 && suffix}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
