import { FaLinkedin } from 'react-icons/fa6';
import { FiMail } from 'react-icons/fi';
import { SiGithub, SiYoutube } from 'react-icons/si';
import type { Social } from '../data/content';

const map = { github: SiGithub, linkedin: FaLinkedin, youtube: SiYoutube, email: FiMail };

export function SocialIcon({ icon, className }: { icon: Social['icon']; className?: string }) {
  const Icon = map[icon];
  return <Icon aria-hidden="true" className={className} />;
}
