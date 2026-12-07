/**
 * The "SN" monogram, drawn as one continuous circuit-style stroke plus an accent "LED".
 * Strokes (not fills) so Phase 2 can draw it in with stroke-dashoffset.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 24" className={className} aria-hidden="true" fill="none">
      <path
        data-logo-stroke
        d="M14 4H5.5A1.5 1.5 0 0 0 4 5.5v5A1.5 1.5 0 0 0 5.5 12h7a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-logo-stroke
        d="M20 20V4l12 16V4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle data-logo-led cx="39" cy="18" r="2.4" className="fill-accent" />
    </svg>
  );
}
