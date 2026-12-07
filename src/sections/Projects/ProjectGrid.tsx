import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { ExtLink } from '../../components/ExtLink';
import { isTodo, moreProjects, type MiniProject } from '../../data/content';

/** A project's preview: its still/video if provided, otherwise a schematic card with its initial. */
function Preview({ project }: { project: MiniProject }) {
  if (project.poster)
    return <img src={project.poster} alt="" loading="lazy" className="size-full object-cover" />;
  const letter = isTodo(project.title) ? '?' : project.title.replace(/^The /, '')[0];
  return (
    <div className="bg-grid relative grid size-full place-items-center">
      <span className="font-display text-7xl font-bold tracking-tight text-line-strong">{letter}</span>
      <span className="absolute right-3 bottom-3 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
        {isTodo(project.video) ? 'preview soon' : 'hover to play'}
      </span>
    </div>
  );
}

/** Smaller builds. Phase 2 adds the hover tilt and plays each preview video on hover. */
export function ProjectGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {moreProjects.map((p, i) => (
        <li key={`${p.title}-${i}`}>
          <article className="panel group flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-accent/40">
            <div className="aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
              <Preview project={p} />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.line}</p>
              <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-4 text-sm">
                <ExtLink
                  href={p.github}
                  label={`${p.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent aria-disabled:opacity-40"
                >
                  <FiGithub aria-hidden="true" /> Code
                </ExtLink>
                <ExtLink
                  href={p.live}
                  label={`${p.title} live`}
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent aria-disabled:opacity-40"
                >
                  Live <FiArrowUpRight aria-hidden="true" />
                </ExtLink>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
