import type { ReactNode } from 'react';
import { LocaleRootLayout } from '@/components/layout/locale-root-layout';

export default function Layout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="en">{children}</LocaleRootLayout>;
}

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
