import type { MetadataRoute } from 'next';
import { routes } from '@/lib/routes';
import { siteOrigin } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  return origin ? routes.map(({ path }) => ({ url: new URL(path, origin).href })) : [];
}
