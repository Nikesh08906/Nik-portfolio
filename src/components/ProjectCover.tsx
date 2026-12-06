import { useMemo } from 'react';

/** Small deterministic PRNG so each project always gets the same cover. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

/**
 * Generated cover art used until a real preview image/video exists:
 * a landmark-style constellation of points and joints, unique per title.
 */
export function ProjectCover({ seed }: { seed: string }) {
  const { points, edges, hot } = useMemo(() => {
    const rand = mulberry32(hash(seed));
    const points = Array.from({ length: 13 }, () => ({ x: 40 + rand() * 320, y: 30 + rand() * 190 }));
    points.sort((a, b) => a.x - b.x);
    const edges: [number, number][] = points.slice(1).map((_, i) => [i, i + 1]);
    for (let i = 0; i < 5; i++) {
      const a = Math.floor(rand() * points.length);
      const b = Math.floor(rand() * points.length);
      if (a !== b) edges.push([a, b]);
    }
    return { points, edges, hot: Math.floor(rand() * points.length) };
  }, [seed]);

  return (
    <svg viewBox="0 0 400 250" className="bg-schematic size-full bg-surface-2" aria-hidden="true">
      <defs>
        <radialGradient id={`g-${hash(seed)}`}>
          <stop offset="0" stopColor="#3ce8ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3ce8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={points[hot].x} cy={points[hot].y} r="70" fill={`url(#g-${hash(seed)})`} />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a].x}
          y1={points[a].y}
          x2={points[b].x}
          y2={points[b].y}
          stroke="#e8eaf0"
          strokeOpacity="0.16"
        />
      ))}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === hot ? 4.5 : 2.5}
          fill={i === hot ? '#3ce8ff' : '#8a90a0'}
        />
      ))}
    </svg>
  );
}
