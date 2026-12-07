import { SectionHeading } from '../../components/SectionHeading';
import { LiveDemo } from './LiveDemo';
import { ProjectGrid } from './ProjectGrid';

/** 04 — projects: one live demo, then the smaller builds. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="container-x section-y">
      <SectionHeading
        index="04"
        label="Projects"
        id="projects-heading"
        title="Don’t take a screenshot’s word for it."
        intro="The featured build runs right here. Smaller experiments below."
      />
      <div className="mt-14 md:mt-20">
        <LiveDemo />
      </div>
      <div className="mt-20 md:mt-28">
        <ProjectGrid />
      </div>
    </section>
  );
}
