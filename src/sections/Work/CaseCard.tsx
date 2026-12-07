import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { ExtLink } from '../../components/ExtLink';
import { Pipeline } from '../../components/Pipeline';
import { isTodo, type CaseStudy } from '../../data/content';

/** One case study: outcome, problem, two numbers, the pipeline, tags and links. */
export function CaseCard({ study, index, total }: { study: CaseStudy; index: number; total: number }) {
  const n = String(index + 1).padStart(2, '0');
  return (
    <article
      aria-labelledby={`case-${study.id}`}
      className="panel relative overflow-hidden p-6 shadow-[0_-24px_60px_-30px_rgb(0_0_0/0.7)] sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        <p>
          <span className="text-accent">{n}</span> · {study.category}
        </p>
        <p aria-hidden="true">
          {n} / {String(total).padStart(2, '0')}
        </p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <p className="font-mono text-xs text-muted">{study.name}</p>
          <h3 id={`case-${study.id}`} className="mt-2 text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.02]">
            {study.title}
          </h3>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{study.problem}</p>
        </div>
        <dl className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-[12px] border border-line bg-line">
          {study.metrics.map((m) => (
            <div key={m.label} className="flex flex-col gap-2 bg-surface p-5">
              <dt className="order-last text-xs leading-snug text-muted">{m.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.04em]">
                {m.value}
                {m.unit && !isTodo(m.value) && <span className="ml-1 text-lg text-accent">{m.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Pipeline steps={study.pipeline} className="mt-8" />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <ul aria-label="Built with" className="flex flex-wrap gap-2">
          {study.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <ExtLink
            href={study.github}
            label={`${study.name} source on GitHub`}
            className="btn btn-ghost btn-sm aria-disabled:opacity-40"
          >
            <FiGithub aria-hidden="true" /> GitHub
          </ExtLink>
          <ExtLink
            href={study.live}
            label={`${study.name} live`}
            className="btn btn-ghost btn-sm aria-disabled:opacity-40"
          >
            Live <FiArrowUpRight aria-hidden="true" />
          </ExtLink>
        </div>
      </div>
    </article>
  );
}
