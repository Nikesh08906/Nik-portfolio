import { FiGithub } from 'react-icons/fi';
import { ExtLink } from '../../components/ExtLink';
import { liveDemo, type DemoLine } from '../../data/content';
import { cn } from '../../lib/cn';

const tone: Record<NonNullable<Extract<DemoLine, { kind: 'out' }>['tone']>, string> = {
  ok: 'text-text',
  muted: 'text-muted',
  accent: 'text-accent',
};

/** One terminal line. Phase 2 plays them in order, with typing dots, when the demo scrolls into view. */
function Line({ line }: { line: DemoLine }) {
  if (line.kind === 'typing') return null; // the "…" indicator only exists while the demo plays
  if (line.kind === 'cmd')
    return (
      <p>
        <span className="text-accent">❯</span> <span className="text-text">{line.text}</span>
      </p>
    );
  return <p className={cn('pl-4 whitespace-pre', tone[line.tone ?? 'ok'])}>{line.text}</p>;
}

/** 04 — the featured project as a working terminal session, not a screenshot. */
export function LiveDemo() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
      <div>
        <p className="font-mono text-xs text-muted">
          <span className="text-accent">Featured</span> · {liveDemo.project}
        </p>
        <h3 className="mt-3 text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.02]">{liveDemo.title}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{liveDemo.caption}</p>
        <ExtLink href={liveDemo.github} className="btn btn-ghost btn-sm mt-6 aria-disabled:opacity-40">
          <FiGithub aria-hidden="true" /> Source
        </ExtLink>
      </div>

      <figure className="panel overflow-hidden shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
        <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
          <figcaption className="ml-3 font-mono text-xs text-muted">{liveDemo.window}</figcaption>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" /> replay
          </span>
        </div>
        <div
          className="flex min-h-[18rem] flex-col gap-1.5 overflow-x-auto bg-bg/60 p-5 font-mono text-[13px] leading-relaxed sm:p-6"
          aria-label={`${liveDemo.project} terminal session`}
          role="log"
        >
          {liveDemo.script.map((line, i) => (
            <Line key={i} line={line} />
          ))}
        </div>
      </figure>
    </div>
  );
}
