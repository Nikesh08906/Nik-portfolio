import { useState, type FormEvent } from 'react';
import { FiCopy, FiDownload, FiArrowUpRight } from 'react-icons/fi';
import { isTodo, profile, socials } from '../data/content';
import { ButtonLink } from '../components/Button';
import { buttonClass } from '../lib/buttonClass';
import { SocialIcon } from '../components/SocialIcon';
import { useToast } from '../components/toast-context';
import { copyText } from '../lib/clipboard';

type Status = { state: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

const field =
  'w-full rounded-2xl border border-line bg-bg/70 px-4 py-3.5 text-text placeholder:text-muted/60 transition-colors focus:border-accent/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent';

function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot: bots fill hidden fields

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    // 1) Formspree, when configured
    if (!isTodo(profile.formspreeId)) {
      setStatus({ state: 'sending' });
      try {
        const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ state: 'sent', message: 'Thanks! Your message is on its way. I’ll reply soon.' });
      } catch {
        setStatus({ state: 'error', message: 'Something went wrong. Please email me directly instead.' });
      }
      return;
    }

    // 2) mailto: fallback
    if (isTodo(profile.email)) {
      setStatus({ state: 'error', message: 'The contact email hasn’t been set up yet.' });
      return;
    }
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({ state: 'sent', message: 'Your email app should open with the message ready to send.' });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border-line bg-surface flex flex-col gap-4 rounded-3xl border p-6 sm:p-8"
      aria-describedby="form-status"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-muted flex flex-col gap-2 text-sm">
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="text-muted flex flex-col gap-2 text-sm">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="text-muted flex flex-col gap-2 text-sm">
        Message
        <textarea
          name="message"
          required
          rows={5}
          minLength={10}
          className={field + ' resize-y'}
          placeholder="What are you building?"
        />
      </label>
      {/* Honeypot: hidden from people and screen readers, tempting to bots */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button type="submit" className={buttonClass('primary')} disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
          <FiArrowUpRight aria-hidden="true" />
        </button>
        <p
          id="form-status"
          role="status"
          aria-live="polite"
          className={'text-sm ' + (status.state === 'error' ? 'text-red-300' : 'text-muted')}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  const toast = useToast();
  const hasEmail = !isTodo(profile.email);
  const links = socials.filter((s) => !isTodo(s.href));

  async function copyEmail() {
    const ok = await copyText(profile.email);
    toast(ok ? 'Email copied to clipboard' : 'Couldn’t copy. Please select the address instead.');
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="container-x section-y">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">05</span>
        <span aria-hidden="true" className="bg-line-strong h-px w-8" />
        Contact
      </p>
      <h2
        id="contact-heading"
        className="text-[clamp(4rem,14vw,11rem)] leading-[0.88] font-bold tracking-[-0.05em]"
      >
        Let’s talk<span className="text-accent">.</span>
      </h2>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <p className="text-muted max-w-md text-lg">
            Hiring, collaborating, or just curious about gesture interfaces? My inbox is open. I usually reply
            within a day (IST).
          </p>

          <div>
            <p className="eyebrow mb-3">Email</p>
            <div className="flex flex-wrap items-center gap-3">
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="text-text hover:text-accent font-mono text-lg break-all transition-colors sm:text-xl"
                >
                  {profile.email}
                </a>
              ) : (
                <span className="text-muted font-mono text-lg">{profile.email}</span>
              )}
              <button
                type="button"
                onClick={copyEmail}
                disabled={!hasEmail}
                className="border-line-strong text-muted hover:border-accent/60 hover:text-accent inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors disabled:opacity-40"
              >
                <FiCopy aria-hidden="true" />
                Copy
              </button>
            </div>
          </div>

          {links.length > 0 && (
            <div>
              <p className="eyebrow mb-3">Elsewhere</p>
              <ul className="flex flex-col">
                {links.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-line hover:text-accent flex items-center justify-between border-b py-4 text-lg transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <SocialIcon icon={s.icon} className="text-muted group-hover:text-accent" />
                        {s.label}
                      </span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="text-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <ButtonLink href={profile.resume} variant="ghost" download>
              <FiDownload aria-hidden="true" />
              Download résumé (PDF)
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
