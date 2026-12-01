import type { Section } from '@/types/route.types';
const paths = {
  home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
  experience: 'M3 7h18v14H3z M8 7V4h8v3M3 13h18m-10 0v2h2v-2',
  skills: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  projects: 'M2 6h8l3 3h9v12H2z',
  resume: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8m-8 4h8',
  contact: 'M2 5h20v14H2z M2 5l10 8L22 5',
  more: 'M3 12h2m6 0h2m6 0h2',
  arrow: 'M5 19 19 5M6 5h13v13',
  download: 'M12 3v12m-5-5 5 5 5-5M5 21h14',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
};
export function Icon({ name }: { name: Section | 'more' | 'arrow' | 'download' | 'pin' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="icon"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
