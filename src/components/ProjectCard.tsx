import type { FeaturedProject } from '../data/content';
import { cn } from '../lib/cn';
import { Chip } from './Chip';
import { PipelineDiagram } from './PipelineDiagram';
import { ProjectLinks } from './ProjectLinks';

/** Large case-study card for a featured project. Alternates sides on desktop. */
export function ProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const flipped = index % 2 === 1;
  const headingId = `project-${project.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="border-line grid gap-10 border-t pt-10 md:pt-14 lg:grid-cols-12 lg:gap-14"
    >
      <div className={cn('flex flex-col lg:col-span-6', flipped && 'lg:order-2')}>
        <p className="eyebrow mb-6 flex flex-wrap items-center gap-3">
          <span className="font-display text-accent text-2xl tracking-normal normal-case">{number}</span>
          <span>{project.category}</span>
        </p>
        <h3 id={headingId} className="text-4xl leading-none font-semibold sm:text-5xl lg:text-6xl">
          {project.title}
        </h3>
        <p className="text-muted mt-5 max-w-lg text-lg leading-relaxed">{project.problem}</p>

        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
          {project.outcomes.map((o) => (
            <div key={o.label} className="border-accent/30 flex flex-col gap-1 border-l pl-4">
              <dt className="text-muted text-sm">{o.label}</dt>
              <dd className="font-display text-text order-first text-3xl font-semibold">{o.value}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label="Tech used" className="mt-9 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t}>
              <Chip label={t} size="sm" />
            </li>
          ))}
        </ul>

        <div className="mt-9">
          <ProjectLinks github={project.github} demo={project.demo} title={project.title} />
        </div>
      </div>

      <div className={cn('lg:col-span-6', flipped && 'lg:order-1')}>
        <PipelineDiagram steps={project.pipeline} label={project.title} />
      </div>
    </article>
  );
}
