import type { CSSProperties, ElementType, ReactNode } from 'react';

interface Props {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Extra node appended after the last word (e.g. an accent full stop). It reveals with that word. */
  suffix?: ReactNode;
}

/**
 * Heading that reveals word by word as it scrolls into view (CSS transitions, see globals.css).
 * Each word rises out of its own mask. Words stay real text for screen readers and search.
 */
export function RevealText({ text, as: Tag = 'h2', id, className, suffix }: Props) {
  const words = text.split(' ');
  // keep the whole heading inside the 0.8s budget, however many words it has
  const stagger = Math.min(50, Math.round(300 / words.length));
  return (
    <Tag
      id={id}
      className={className}
      data-reveal-text=""
      style={{ '--stagger': `${stagger}ms` } as CSSProperties}
    >
      {words.map((word, i) => (
        <span key={i}>
          <span className="reveal-mask">
            <span className="reveal-word" style={{ '--i': i } as CSSProperties}>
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
