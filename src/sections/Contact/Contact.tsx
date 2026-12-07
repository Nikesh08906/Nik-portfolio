import { FiArrowUpRight, FiCopy } from 'react-icons/fi';
import { ExtLink } from '../../components/ExtLink';
import { SocialIcon } from '../../components/SocialIcon';
import { useToast } from '../../components/toast-context';
import { contact, isTodo, profile, socials } from '../../data/content';
import { copyText } from '../../lib/clipboard';
import { NoticeBoard } from './NoticeBoard';

/** 07 — contact: the ways to reach me on the left, the notice board on the right. */
export function Contact() {
  const toast = useToast();
  const emailSet = !isTodo(profile.email);
  const [lead, last] = contact.heading;

  const copy = async () => {
    const ok = await copyText(profile.email);
    toast(ok ? `Copied ${profile.email}` : `Couldn’t copy. My email is ${profile.email}`);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="container-x section-y">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col">
          <p className="eyebrow">
            <span className="text-accent">07</span> — Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-5 text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.9] tracking-[-0.05em]"
          >
            {lead} <em className="font-display font-bold text-accent italic">{last}</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{contact.line}</p>

          <ul className="mt-12 border-t border-line">
            <li className="flex items-center justify-between gap-4 border-b border-line py-5">
              <div className="min-w-0">
                <p className="eyebrow">Email</p>
                {emailSet ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1.5 block truncate font-display text-xl font-medium tracking-tight transition-colors hover:text-accent sm:text-2xl"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <p className="mt-1.5 font-mono text-sm text-muted">{profile.email}</p>
                )}
              </div>
              <button
                type="button"
                onClick={copy}
                disabled={!emailSet}
                className="btn btn-ghost btn-sm shrink-0 disabled:opacity-40"
              >
                <FiCopy aria-hidden="true" /> Copy
              </button>
            </li>
            {socials.map((s) => (
              <li key={s.label} className="border-b border-line">
                <ExtLink
                  href={s.href}
                  className="group flex items-center gap-4 py-5 transition-colors hover:text-accent aria-disabled:opacity-50"
                >
                  <SocialIcon icon={s.icon} className="size-5 text-muted group-hover:text-accent" />
                  <span className="text-lg font-medium">{s.label}</span>
                  <span className="truncate font-mono text-xs text-muted">
                    {isTodo(s.handle) ? '' : s.handle}
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </ExtLink>
              </li>
            ))}
          </ul>
        </div>
        <NoticeBoard />
      </div>
    </section>
  );
}
