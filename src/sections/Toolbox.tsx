import { toolbox } from '../data/content';
import { Chip } from '../components/Chip';
import { SectionHeading } from '../components/SectionHeading';
import { skillIcons } from '../lib/icons';

export function Toolbox() {
  return (
    <section id="toolbox" aria-labelledby="toolbox-heading" className="container-x section-y pt-0">
      <SectionHeading id="toolbox-heading" index="04" eyebrow="Toolbox" title="The tools I reach for." />
      <div className="flex flex-col">
        {toolbox.map(({ group, skills }) => (
          <div key={group} className="grid gap-5 border-t border-line py-8 md:grid-cols-12 md:py-10">
            <h3
              data-reveal
              className="font-mono text-sm tracking-widest text-muted uppercase md:col-span-3 md:pt-2.5"
            >
              {group}
            </h3>
            <ul data-reveal="stagger" className="flex flex-wrap gap-2.5 md:col-span-9" aria-label={group}>
              {skills.map((s) => (
                <li key={s.name}>
                  <Chip label={s.name} icon={s.icon ? skillIcons[s.icon] : undefined} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
