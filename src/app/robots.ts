import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Never index the initialization scaffold. DEV08 must explicitly revise this policy.
  return { rules: { userAgent: '*', disallow: '/' } };
}
