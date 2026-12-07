import { useId } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { toolbox, type Tool } from '../data/content';
import { skillIcons } from '../lib/icons';

/** A tool chip. Where it's been used, hovering or focusing it shows "used in: …". */
function Chip({ tool }: { tool: Tool }) {
  const tipId = useId();
  const Icon = tool.icon ? skillIcons[tool.icon] : undefined;
  const body = (
    <>
      {Icon ? (
        <Icon aria-hidden="true" className="size-4 shrink-0" />
      ) : (
        <span aria-hidden="true" className="font-mono text-[10px]">
          {tool.name.slice(0, 2)}
        </span>
      )}
      {tool.name}
    </>
  );
  const base =
    'tool-chip relative inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-muted transition-[border-color,color,box-shadow] duration-200';

  if (!tool.usedIn?.length) return <span className={base}>{body}</span>;
  return (
    <button type="button" className={base} aria-describedby={tipId}>
      {body}
      <span
        id={tipId}
        role="tooltip"
        className="tool-chip__tip pointer-events-none absolute bottom-full left-1/2 mb-2 w-max max-w-[16rem] rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-mono text-[11px] text-muted shadow-xl"
      >
        used in: <span className="text-accent">{tool.usedIn.join(', ')}</span>
      </span>
    </button>
  );
}

/** 06 — what's on the bench, grouped. */
export function Toolbox() {
  return (
    <section id="toolbox" aria-labelledby="toolbox-heading" className="container-x section-y">
      <SectionHeading
        index="06"
        label="Toolbox"
        id="toolbox-heading"
        title="What’s on the bench."
        intro="Hover a tool to see where I’ve used it."
      />
      <div className="mt-14 border-t border-line md:mt-20">
        {toolbox.map((group) => (
          <div
            key={group.group}
            className="grid gap-4 border-b border-line py-7 md:grid-cols-[12rem_minmax(0,1fr)] md:items-center md:gap-8"
          >
            <h3 className="eyebrow font-normal">{group.group}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <Chip tool={tool} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
