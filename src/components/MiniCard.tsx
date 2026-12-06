import type { MiniProject } from '../data/content';
import { isTodo } from '../data/content';
import { FiArrowUpRight } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { ProjectCover } from './ProjectCover';

/** Smaller project card for the "More projects" grid. */
export function MiniCard({ project }: { project: MiniProject }) {
  const links = [
    !isTodo(project.demo) && { href: project.demo, label: 'Live', icon: FiArrowUpRight },
    !isTodo(project.github) && { href: project.github, label: 'Code', icon: SiGithub },
  ].filter(Boolean) as { href: string; label: string; icon: typeof SiGithub }[];

  return (
    <article className="group border-line bg-surface hover:border-accent/30 flex h-full flex-col overflow-hidden rounded-3xl border transition-[border-color,box-shadow] duration-300 hover:shadow-[0_30px_80px_-40px_rgb(60_232_255/0.4)]">
      <div className="border-line relative aspect-[16/10] overflow-hidden border-b">
        {project.video ? (
          <video
            className="size-full object-cover"
            src={project.video}
            poster={project.image}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        ) : project.image ? (
          <img
            className="size-full object-cover"
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectCover seed={project.title + project.description} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="text-muted mt-2">{project.description}</p>
        <ul
          aria-label="Tags"
          className="text-muted mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px]"
        >
          {project.tags.map((t) => (
            <li key={t}>#{t.toLowerCase().replace(/\s+/g, '-')}</li>
          ))}
        </ul>
        {links.length > 0 && (
          <div className="mt-auto flex gap-5 pt-6">
            {links.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${label === 'Live' ? 'live demo' : 'source code'} (opens in a new tab)`}
                className="text-text hover:text-accent inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              >
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
