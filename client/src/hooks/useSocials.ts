import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';

type IconComponent = LucideIcon | typeof GitHubIcon;

const iconMap: Record<string, IconComponent> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

export interface SocialLink {
  icon: IconComponent;
  label: string;
  href: string;
  handle: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function useSocials() {
  const [socials, setSocials] = useState<SocialLink[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/api/portfolio/socials`)
      .then((res) => res.json())
      .then((data: Array<{ platform: string; href: string; handle: string }>) => {
        setSocials(
          data.map((s) => ({
            icon: iconMap[s.platform] || Mail,
            label: s.platform,
            href: s.href,
            handle: s.handle,
          }))
        );
      })
      .catch((err) => console.error('Failed to load socials:', err));
  }, []);

  return socials;
}
