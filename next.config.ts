import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Multiple locale roots require a global 404. Verify this experimental flag in DEV01.
  experimental: { globalNotFound: true },
};

export default config;
