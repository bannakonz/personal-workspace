// Build-time setting only. DEV01 stubs remain noindex even when supplied.
export function siteOrigin(): string | undefined {
  const raw = process.env.SITE_URL;
  if (!raw) return undefined;
  const url = new URL(raw);
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('SITE_URL must be an HTTPS origin without a path, credentials or query');
  }
  return url.origin;
}
