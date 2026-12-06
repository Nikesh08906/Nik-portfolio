import { moreProjects } from '../data/content';
import { MiniCard } from '../components/MiniCard';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="container-x section-y pt-0">
      <SectionHeading
        id="projects-heading"
        index="02"
        eyebrow="More projects"
        title="Smaller builds and experiments."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p, i) => (
          <li key={`${p.title}-${i}`} data-reveal>
            <MiniCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
