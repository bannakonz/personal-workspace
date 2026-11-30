import type { ReactNode } from 'react';
import type { Locale } from '@/types/route.types';
import { Preferences } from '@/components/interactive/preferences';
import { Workspace } from './workspace';
import '@/styles/globals.css';
const restoreTheme = `try{var t=localStorage.getItem('personal-workspace:theme:v2');if(['analog','digital','terminal','mono','pop'].includes(t))document.documentElement.dataset.theme=t}catch{}`;
export function LocaleRootLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-theme="pop" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />

        <Preferences>
          <Workspace locale={locale}>{children}</Workspace>
        </Preferences>
      </body>
    </html>
  );
}
