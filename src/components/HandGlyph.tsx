import { HAND_CONNECTIONS } from '../gestures/classifyGesture';
import { OPEN } from '../three/handPoses';

/** The holo-hand as a tiny standalone SVG (points + bones), for stickers, photos and the footer. */
export function HandGlyph({ className }: { className?: string }) {
  // OPEN spans x ≈ -1…0.7 and y ≈ 0…2 (y up); map it into a 100×100 box.
  const x = (i: number) => 58 + OPEN[i][0] * 30;
  const y = (i: number) => 88 - OPEN[i][1] * 38;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.7" strokeLinecap="round">
        {HAND_CONNECTIONS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={x(a)} y1={y(a)} x2={x(b)} y2={y(b)} />
        ))}
      </g>
      <g fill="currentColor">
        {OPEN.map((_, i) => (
          <circle key={i} cx={x(i)} cy={y(i)} r={2.4} />
        ))}
      </g>
    </svg>
  );
}
