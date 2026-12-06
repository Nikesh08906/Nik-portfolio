import type { MiniProject } from '../data/content';
import { isTodo } from '../data/content';
import { FiArrowUpRight } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type PointerEvent } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectCover } from './ProjectCover';

const MAX_TILT = 7; // degrees

/** Smaller project card for the "More projects" grid. */
export function MiniCard({ project }: { project: MiniProject }) {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const tilt = finePointer && !reduced;
  const video = useRef<HTMLVideoElement>(null);

  // Pointer position over the card, -0.5 … 0.5 on each axis, smoothed by a spring.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]), spring);
  const glareX = useTransform(px, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(py, [-0.5, 0.5], ['0%', '100%']);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgb(60 232 255 / 0.10), transparent 60%)`,
  );

  function onMove(e: PointerEvent<HTMLElement>) {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onEnter() {
    video.current?.play().catch(() => {});
  }
  function onLeave() {
    px.set(0);
    py.set(0);
    video.current?.pause();
  }

  const links = [
    !isTodo(project.demo) && { href: project.demo, label: 'Live', icon: FiArrowUpRight },
    !isTodo(project.github) && { href: project.github, label: 'Code', icon: SiGithub },
  ].filter(Boolean) as { href: string; label: string; icon: typeof SiGithub }[];

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-[0_30px_80px_-40px_rgb(60_232_255/0.4)]"
    >
      {tilt && (
        <motion.div
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {project.video ? (
          <video
            ref={video}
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
        <p className="mt-2 text-muted">{project.description}</p>
        <ul
          aria-label="Tags"
          className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted"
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-text transition-colors hover:text-accent"
              >
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
