import { isTodo, profile, socials } from '../data/content';

/** Builds a contact card (.vcf) from content.ts and downloads it. Fields still TODO are left out. */
export function downloadVCard(): void {
  const esc = (v: string) => v.replace(/[\\,;]/g, (c) => `\\${c}`);
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${esc(profile.name)}`,
    `N:${esc(profile.lastName)};${esc(profile.firstName)};;;`,
    `TITLE:${esc(profile.title)}`,
    !isTodo(profile.email) && `EMAIL;TYPE=INTERNET:${profile.email}`,
    ...socials.filter((s) => !isTodo(s.href)).map((s) => `URL;TYPE=${s.label}:${s.href}`),
    !isTodo(profile.siteUrl) && `URL:${profile.siteUrl}`,
    'END:VCARD',
  ].filter(Boolean);
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/vcard' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.toLowerCase().replace(/\s+/g, '-')}.vcf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
