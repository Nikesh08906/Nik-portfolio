import { FaLinkedinIn } from 'react-icons/fa6';
import { SiGithub, SiYoutube } from 'react-icons/si';
import type { Social } from '../data/content';

const icons = { github: SiGithub, linkedin: FaLinkedinIn, youtube: SiYoutube } as const;

export function SocialIcon({ icon, className }: { icon: Social['icon']; className?: string }) {
  const Icon = icons[icon];
  return <Icon aria-hidden="true" className={className} />;
}
