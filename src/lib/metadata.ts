import type { Metadata } from 'next';
import { navigationCopy } from '@/content';
import { routeFor } from '@/lib/routes';
import { siteOrigin } from '@/lib/site';
import type { Locale, Section } from '@/types/route.types';

export function pageMetadata(locale: Locale, section: Section): Metadata {
  const origin = siteOrigin();
  return {
    title: `${navigationCopy[locale][section]} | Personal Workspace`,
    description:
      locale === 'th'
        ? 'ประสบการณ์ ทักษะ และผลงานของ Bannakon Phangatunat วิศวกรซอฟต์แวร์ในกรุงเทพฯ'
        : 'Experience, skills and selected work by Bannakon Phangatunat, software engineer in Bangkok.',
    openGraph: {
      type: 'website',
      title: `${navigationCopy[locale][section]} | Personal Workspace`,
      locale: locale === 'th' ? 'th_TH' : 'en_US',
      ...(origin ? { url: new URL(routeFor(locale, section), origin).href } : {}),
    },
    robots: { index: false, follow: false },
    ...(origin
      ? {
          metadataBase: new URL(origin),
          alternates: {
            canonical: routeFor(locale, section),
            languages: {
              en: routeFor('en', section),
              th: routeFor('th', section),
              'x-default': routeFor('en', section),
            },
          },
        }
      : {}),
  };
}
