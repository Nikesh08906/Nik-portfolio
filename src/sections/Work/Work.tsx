import { SectionHeading } from '../../components/SectionHeading';
import { caseStudies } from '../../data/content';
import { CaseCard } from './CaseCard';

/**
 * 03 — selected work. Cards stack in order; Phase 2 pins the section and slides each card over
 * the last as you scroll (this plain stack stays as the reduced-motion layout).
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="container-x section-y">
      <SectionHeading
        index="03"
        label="Selected work"
        id="work-heading"
        title="Three builds, each a problem solved."
        intro="The problem, the pipeline behind the fix, and the numbers it moved."
      />
      <ol className="mt-14 flex flex-col gap-6 md:mt-20">
        {caseStudies.map((study, i) => (
          <li key={study.id}>
            <CaseCard study={study} index={i} total={caseStudies.length} />
          </li>
        ))}
      </ol>
    </section>
  );
}
