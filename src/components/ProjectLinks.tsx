import { FiArrowUpRight } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { isTodo } from '../data/content';
import { ButtonLink } from './Button';

/** GitHub + Live demo buttons. Any link still marked TODO is hidden. */
export function ProjectLinks({ github, demo, title }: { github: string; demo: string; title: string }) {
  const showGithub = !isTodo(github);
  const showDemo = !isTodo(demo);
  if (!showGithub && !showDemo) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {showDemo && (
        <ButtonLink href={demo} aria-label={`${title}: live demo (opens in a new tab)`}>
          Live demo
          <FiArrowUpRight
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </ButtonLink>
      )}
      {showGithub && (
        <ButtonLink
          href={github}
          variant="ghost"
          aria-label={`${title}: source on GitHub (opens in a new tab)`}
        >
          <SiGithub aria-hidden="true" />
          GitHub
        </ButtonLink>
      )}
    </div>
  );
}
