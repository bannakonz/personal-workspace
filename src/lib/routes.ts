import type { Locale, Section } from '../types/route.types';

export const locales = ['en', 'th'] as const satisfies readonly Locale[];
export const sections = [
  'home',
  'experience',
  'skills',
  'projects',
  'resume',
  'contact',
] as const satisfies readonly Section[];

export function routeFor(locale: Locale, section: Section): string {
  const prefix = locale === 'th' ? '/th' : '';
  const suffix = section === 'home' ? '' : `/${section}`;
  return `${prefix}${suffix}` || '/';
}

export const routes = locales.flatMap((locale) =>
  sections.map((section) => ({ locale, section, path: routeFor(locale, section) })),
);

export function parseRoute(pathname: string) {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return routes.find((route) => route.path === normalized) ?? null;
}

export function alternateRoute(locale: Locale, section: Section): string {
  return routeFor(locale === 'en' ? 'th' : 'en', section);
}
