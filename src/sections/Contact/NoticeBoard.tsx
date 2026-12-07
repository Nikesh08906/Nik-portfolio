import type { CSSProperties, ReactNode } from 'react';
import { FiDownload } from 'react-icons/fi';
import { ExtLink } from '../../components/ExtLink';
import { HandGlyph } from '../../components/HandGlyph';
import { SocialIcon } from '../../components/SocialIcon';
import { contact, isTodo, profile, socials } from '../../data/content';
import { cn } from '../../lib/cn';
import { downloadVCard } from '../../lib/vcard';

type Spot = { top?: string; right?: string; bottom?: string; left?: string; r: string };
/** Position and tilt of an item on the board (large screens only; see .board-item in globals.css). */
const at = (s: Spot) =>
  ({
    '--top': s.top,
    '--right': s.right,
    '--bottom': s.bottom,
    '--left': s.left,
    '--r': s.r,
  }) as CSSProperties;

const github = socials.find((s) => s.icon === 'github')!;
const linkedin = socials.find((s) => s.icon === 'linkedin')!;

function Pin() {
  return <span aria-hidden="true" className="pin" />;
}

/** The ID badge: downloads a contact card. */
function Badge() {
  return (
    <button
      type="button"
      onClick={downloadVCard}
      className="board-item relative flex w-full flex-col overflow-hidden rounded-[12px] border border-line-strong bg-surface text-left lg:w-[13.5rem]"
      aria-label={`${contact.board.badgeCta}: download ${profile.name}'s contact card`}
    >
      <span className="flex items-center justify-between bg-accent px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-accent-ink uppercase">
        Lab access <span>001</span>
      </span>
      <span className="flex items-center gap-3 p-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line bg-bg text-accent">
          <HandGlyph className="size-9" />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-lg leading-tight font-bold tracking-tight">
            {profile.name}
          </span>
          <span className="block text-[11px] leading-snug text-muted">{profile.title}</span>
        </span>
      </span>
      <span className="truncate px-3.5 font-mono text-[11px] text-muted">{profile.email}</span>
      <span
        aria-hidden="true"
        className="mx-3.5 mt-3 h-6 bg-[repeating-linear-gradient(90deg,var(--text)_0_2px,transparent_2px_4px,var(--text)_4px_5px,transparent_5px_8px)] opacity-60"
      />
      <span className="mt-3 flex items-center gap-1.5 border-t border-line px-3.5 py-2.5 text-xs font-medium text-accent">
        <FiDownload aria-hidden="true" /> {contact.board.badgeCta}
      </span>
    </button>
  );
}

function Folder() {
  return (
    <ExtLink
      href={profile.resume}
      label="Open my résumé (PDF)"
      className="board-item relative block w-full lg:w-[14rem]"
    >
      <span aria-hidden="true" className="block h-4 w-20 rounded-t-md bg-[#c8a265]" />
      <span className="flex h-36 flex-col justify-between rounded-tr-md rounded-b-md bg-[#d9b679] p-4 text-[#2a2113]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">File · PDF</span>
        <span>
          <span className="block font-display text-2xl font-bold tracking-tight">
            {contact.board.folderLabel}
          </span>
          <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium">
            {contact.board.folderCta}
          </span>
        </span>
      </span>
    </ExtLink>
  );
}

function Polaroid() {
  const { polaroidPhoto, polaroidCaption, polaroidHref } = contact.board;
  return (
    <ExtLink
      href={polaroidHref}
      className="board-item relative block w-full bg-[#f3f1ec] p-2.5 pb-3 lg:w-[12rem]"
    >
      <Pin />
      <span className="block aspect-[4/5] overflow-hidden bg-[#0b0e15]">
        {isTodo(polaroidPhoto) ? (
          <span className="grid size-full place-items-center text-[#3ce8ff]">
            <HandGlyph className="size-2/3" />
          </span>
        ) : (
          <img src={polaroidPhoto} alt={`${profile.name} at the bench`} className="size-full object-cover" />
        )}
      </span>
      <span className="mt-2 block text-center font-hand text-xl leading-none text-[#262626]">
        {polaroidCaption}
      </span>
    </ExtLink>
  );
}

function Sticker({ social, round }: { social: typeof github; round?: boolean }) {
  const todo = isTodo(social.href);
  return (
    <ExtLink
      href={social.href}
      label={`${social.label}${todo ? '' : `: ${social.handle}`}`}
      className={cn(
        'board-item flex flex-col items-center justify-center gap-1.5 border-4 border-white text-center',
        round
          ? 'size-32 rounded-full bg-[#0d1117] text-white'
          : 'size-28 rounded-[18px] bg-[#0a66c2] text-white',
        todo && 'opacity-50',
      )}
    >
      <SocialIcon icon={social.icon} className="size-8" />
      <span className="max-w-[90%] truncate font-mono text-[10px]">
        {todo ? social.label : social.handle}
      </span>
    </ExtLink>
  );
}

function StickyNote() {
  const [lead, ...rest] = contact.board.note;
  return (
    <ExtLink
      href={isTodo(profile.email) ? 'TODO' : `mailto:${profile.email}`}
      label="Email me about a role"
      className="board-item relative block w-full bg-[#f6e27a] p-4 pt-5 text-[#2b2410] lg:w-[11.5rem]"
    >
      <Pin />
      <span className="block font-hand text-2xl leading-none font-semibold">{lead}</span>
      {rest.map((line) => (
        <span key={line} className="mt-1.5 block font-hand text-xl leading-tight">
          {line}
        </span>
      ))}
    </ExtLink>
  );
}

/** Wraps an item so it sits at its spot on large screens. */
function Spot({ spot, children, className }: { spot: Spot; children: ReactNode; className?: string }) {
  return (
    <li className={cn('board-item-wrap flex justify-center lg:contents', className)}>
      <div style={at(spot)} className="board-item-pos w-full lg:w-auto">
        {children}
      </div>
    </li>
  );
}

/**
 * The lab notice board: badge, résumé folder, polaroid, stickers and a sticky note.
 * Every item is a link or button. Phase 5 makes them draggable (constrained to the board) on desktop.
 */
export function NoticeBoard() {
  return (
    <div className="board relative rounded-[12px] border border-line p-5 sm:p-6 lg:aspect-[5/4.4] lg:p-0">
      <p className="mb-5 font-mono text-[10px] tracking-[0.2em] text-muted uppercase lg:absolute lg:top-4 lg:left-1/2 lg:mb-0 lg:-translate-x-1/2">
        Notice board · take what you need
      </p>
      <ul className="grid grid-cols-2 items-start gap-5 sm:gap-6 lg:block">
        <Spot spot={{ top: '9%', left: '5%', r: '-4deg' }} className="col-span-2 sm:col-span-1">
          <Badge />
        </Spot>
        <Spot spot={{ top: '8%', right: '6%', r: '3deg' }} className="col-span-2 sm:col-span-1">
          <Folder />
        </Spot>
        <Spot spot={{ top: '43%', left: '35%', r: '-3deg' }}>
          <Polaroid />
        </Spot>
        <Spot spot={{ bottom: '6%', right: '5%', r: '4deg' }}>
          <StickyNote />
        </Spot>
        <Spot spot={{ bottom: '9%', left: '7%', r: '8deg' }}>
          <Sticker social={github} round />
        </Spot>
        <Spot spot={{ top: '41%', right: '7%', r: '-7deg' }}>
          <Sticker social={linkedin} />
        </Spot>
      </ul>
    </div>
  );
}
