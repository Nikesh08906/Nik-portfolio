import type { FeaturedProject } from '../data/content';
import { cn } from '../lib/cn';
import { Chip } from './Chip';
import { RevealText } from './RevealText';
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
      className="grid gap-10 border-t border-line pt-10 md:pt-14 lg:grid-cols-12 lg:gap-14"
    >
      <div className={cn('flex flex-col lg:col-span-6', flipped && 'lg:order-2')}>
        <p data-reveal className="eyebrow mb-6 flex flex-wrap items-center gap-3">
          <span className="font-display text-2xl tracking-normal text-accent normal-case">{number}</span>
          <span>{project.category}</span>
        </p>
        <RevealText
          as="h3"
          id={headingId}
          text={project.title}
          className="text-4xl leading-none font-semibold sm:text-5xl lg:text-6xl"
        />
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{project.problem}</p>

        <dl data-reveal="stagger" className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
          {project.outcomes.map((o) => (
            <div key={o.label} className="flex flex-col gap-1 border-l border-accent/30 pl-4">
              <dt className="text-sm text-muted">{o.label}</dt>
              <dd className="order-first font-display text-3xl font-semibold text-text">{o.value}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label="Tech used" data-reveal="stagger" className="mt-9 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t}>
              <Chip label={t} size="sm" />
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-9">
          <ProjectLinks github={project.github} demo={project.demo} title={project.title} />
        </div>
      </div>

      <div className={cn('lg:col-span-6', flipped && 'lg:order-1')}>
        <PipelineDiagram steps={project.pipeline} label={project.title} />
      </div>
    </article>
  );
}
