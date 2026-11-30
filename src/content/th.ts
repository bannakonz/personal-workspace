import type { Section } from '@/types/route.types';

export const th = {
  home: 'หน้าแรก',
  experience: 'การทำงาน',
  skills: 'ทักษะ',
  projects: 'ผลงาน',
  resume: 'เรซูเม่',
  contact: 'ติดต่อ',
} as const satisfies Record<Section, string>;
