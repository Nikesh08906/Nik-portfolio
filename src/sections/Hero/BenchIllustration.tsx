import { terminalIntro } from '../../data/content';
import { HAND_CONNECTIONS } from '../../gestures/classifyGesture';
import { OPEN } from '../../three/handPoses';

// Where the holo-hand floats in the drawing, and its size (px per hand unit).
const HAND = { x: 196, y: 222, scale: 62 };
const hx = (i: number) => HAND.x + OPEN[i][0] * HAND.scale;
const hy = (i: number) => HAND.y - OPEN[i][1] * HAND.scale; // hand y is up, SVG y is down

/**
 * A line drawing of the lab bench at night: monitor with the intro typed as code, webcam on a
 * tripod, the holographic hand over its projector, lamp, mug, servo and cables.
 * It is the hero until the 3D bench loads (Phase 3), and stays as the fallback where WebGL can't run.
 * Colours come from the theme tokens, so it follows the lab lights.
 */
export function BenchIllustration() {
  return (
    <svg
      viewBox="0 0 640 480"
      className="h-full w-full"
      role="img"
      aria-label="A lab bench at night: a monitor showing code, a webcam on a tripod, a desk lamp, a mug, and a glowing holographic hand made of points and lines floating above the bench."
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="bench-lamp-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bench-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.3" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bench-hand-glow">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* lamp light cone (behind everything) */}
      <path d="M498 150 L432 334 H604 L540 150 Z" fill="url(#bench-lamp-cone)" />

      {/* bench: top, front edge and legs */}
      <g stroke="var(--line-strong)" strokeWidth="1.5">
        <path d="M24 334 H616 L600 350 H40 Z" fill="var(--surface)" />
        <path d="M40 350 V362 H600 V350" />
        <path d="M70 362 V452 M570 362 V452 M86 362 V440 M554 362 V440" />
        <path d="M70 420 H570" strokeDasharray="2 6" />
      </g>

      {/* cables: monitor to the bench edge, webcam to monitor */}
      <g stroke="var(--line-strong)" strokeWidth="2">
        <path d="M420 316 C 430 346, 470 342, 488 362 S 500 400, 492 452" />
        <path d="M138 252 C 150 300, 250 300, 318 318" />
      </g>

      {/* monitor */}
      <g>
        <rect
          x="300"
          y="150"
          width="232"
          height="152"
          rx="10"
          fill="var(--surface)"
          stroke="var(--line-strong)"
          strokeWidth="1.5"
        />
        <rect x="312" y="162" width="208" height="128" rx="4" fill="var(--bg)" stroke="var(--line)" />
        <path
          d="M404 302 V322 M386 334 H440 L430 322 H396 Z"
          stroke="var(--line-strong)"
          strokeWidth="1.5"
          fill="var(--surface)"
        />
        <g className="font-mono" fontSize="9.5">
          <text x="322" y="180" fill="var(--muted)">
            ~/lab $ cat me.ts
          </text>
          {terminalIntro.map((line, i) => (
            <text key={i} x="322" y={198 + i * 15} fill="var(--accent)" xmlSpace="preserve">
              {line}
            </text>
          ))}
          <rect x="322" y={198 + terminalIntro.length * 15 - 8} width="6" height="10" fill="var(--accent)" />
        </g>
      </g>

      {/* webcam on a tripod */}
      <g stroke="var(--line-strong)" strokeWidth="1.5">
        <path d="M134 262 L112 334 M134 262 L156 334 M134 262 V334" />
        <rect x="110" y="232" width="48" height="30" rx="8" fill="var(--surface)" />
        <circle cx="134" cy="247" r="9" fill="var(--bg)" />
        <circle cx="134" cy="247" r="4" stroke="var(--accent)" />
      </g>
      <circle cx="151" cy="238" r="2.2" fill="#ff4d5e" />

      {/* hologram projector disc + beam up to the hand */}
      <path d="M170 330 L150 150 H262 L242 330 Z" fill="url(#bench-beam)" />
      <ellipse
        cx="206"
        cy="330"
        rx="38"
        ry="6"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeOpacity="0.6"
      />

      {/* the holographic hand: MediaPipe's 21 landmarks and their connections */}
      <circle cx={HAND.x - 14} cy={HAND.y - 62} r="92" fill="url(#bench-hand-glow)" />
      <g stroke="var(--accent)" strokeWidth="1.6" strokeOpacity="0.75">
        {HAND_CONNECTIONS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={hx(a)} y1={hy(a)} x2={hx(b)} y2={hy(b)} />
        ))}
      </g>
      <g fill="var(--accent)">
        {OPEN.map((_, i) => (
          <circle key={i} cx={hx(i)} cy={hy(i)} r={[4, 8, 12, 16, 20].includes(i) ? 4 : 3} />
        ))}
      </g>

      {/* mug with steam */}
      <g stroke="var(--line-strong)" strokeWidth="1.5">
        <path d="M262 296 H296 V326 a6 6 0 0 1 -6 6 H268 a6 6 0 0 1 -6 -6 Z" fill="var(--surface)" />
        <path d="M296 304 h6 a8 8 0 0 1 0 16 h-6" />
      </g>
      <g stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="1.5">
        <path d="M272 286 c -6 -8, 6 -12, 0 -20" />
        <path d="M284 284 c -6 -8, 6 -12, 0 -20" />
      </g>

      {/* servo + a loose robot arm part */}
      <g stroke="var(--line-strong)" strokeWidth="1.5">
        <rect x="40" y="306" width="44" height="26" rx="4" fill="var(--surface)" />
        <circle cx="72" cy="319" r="6" />
        <path d="M72 319 L96 300" stroke="var(--muted)" />
        <rect
          x="226"
          y="320"
          width="22"
          height="10"
          rx="2"
          fill="var(--surface)"
          transform="rotate(-8 237 325)"
        />
      </g>

      {/* desk lamp: base, two arm segments, head with bulb */}
      <g stroke="var(--line-strong)" strokeWidth="2">
        <ellipse cx="584" cy="331" rx="26" ry="5" fill="var(--surface)" />
        <path d="M584 326 L566 238 L522 150" />
        <circle cx="566" cy="238" r="4" fill="var(--surface)" />
        <path d="M498 150 L540 150 L530 126 L508 126 Z" fill="var(--surface)" />
      </g>
      <ellipse cx="519" cy="152" rx="14" ry="3" fill="var(--accent)" />

      {/* dust in the lamp light */}
      <g fill="var(--accent)">
        <circle cx="486" cy="220" r="1.2" opacity="0.7" />
        <circle cx="520" cy="250" r="1" opacity="0.5" />
        <circle cx="548" cy="214" r="1.4" opacity="0.6" />
        <circle cx="500" cy="290" r="1" opacity="0.4" />
        <circle cx="566" cy="300" r="1.2" opacity="0.5" />
      </g>
    </svg>
  );
}
