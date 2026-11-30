import type { Section } from '@/types/route.types';

export const en = {
  home: 'Home',
  experience: 'Experience',
  skills: 'Skills',
  projects: 'Projects',
  resume: 'Resume',
  contact: 'Contact',
} as const satisfies Record<Section, string>;
