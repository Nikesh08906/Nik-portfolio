import { featuredProjects } from '../data/content';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="container-x section-y">
      <SectionHeading
        id="work-heading"
        index="01"
        eyebrow="Selected work"
        intro="Three projects, each shown as the problem it solves and the pipeline behind it."
      >
        Software that reacts to people, not just clicks.
      </SectionHeading>
      <div className="flex flex-col gap-24 md:gap-32">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
