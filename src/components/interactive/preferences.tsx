'use client';
import { createContext, useContext, useState, useLayoutEffect, type ReactNode } from 'react';
import { parseRoute, alternateRoute } from '@/lib/routes';
export const themes = {
  analog: 'Analog Studio',
  digital: 'Digital Classic',
  terminal: 'Terminal Studio',
  mono: 'Monochrome Studio',
  pop: 'Pop Circuit',
} as const;
export type Theme = keyof typeof themes;
type Preferences = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  meter: boolean;
  setMeter: (v: boolean) => void;
  handoff: (to: string) => void;
};
const Context = createContext<Preferences | null>(null);
export function usePreferences() {
  const state = useContext(Context);
  if (!state) throw new Error('Missing workspace');
  return state;
}
const handoffKey = 'personal-workspace:locale-handoff:v1';
export function scrollArea() {
  return (
    matchMedia('(max-width:767px)').matches
      ? document.scrollingElement
      : document.querySelector('.reader')
  ) as HTMLElement | null;
}
export function Preferences({ children }: { children: ReactNode }) {
  const [theme, changeTheme] = useState<Theme>('pop'),
    [meter, setMeter] = useState(false);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const initial = document.documentElement.dataset.theme;
      if (initial && Object.hasOwn(themes, initial)) changeTheme(initial as Theme);
      try {
        const raw = sessionStorage.getItem(handoffKey);
        sessionStorage.removeItem(handoffKey);
        if (!raw) return;
        const h = JSON.parse(raw),
          from = typeof h.from === 'string' ? parseRoute(h.from) : null;
        if (
          !from ||
          h.to !== location.pathname ||
          h.to !== alternateRoute(from.locale, from.section) ||
          h.v !== 1 ||
          !Number.isFinite(h.at) ||
          Date.now() - h.at < 0 ||
          Date.now() - h.at > 30000
        )
          return;
        setMeter(h.meter === true);
        if (Number.isFinite(h.ratio) && h.ratio >= 0 && h.ratio <= 1)
          requestAnimationFrame(() => {
            const el = scrollArea();
            if (el) el.scrollTop = h.ratio * (el.scrollHeight - el.clientHeight);
          });
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  function setTheme(t: Theme) {
    document.documentElement.dataset.theme = t;
    changeTheme(t);
    try {
      localStorage.setItem('personal-workspace:theme:v2', t);
    } catch {}
  }
  function handoff(to: string) {
    const el = scrollArea();
    const range = el ? el.scrollHeight - el.clientHeight : 0;
    try {
      sessionStorage.setItem(
        handoffKey,
        JSON.stringify({
          v: 1,
          from: location.pathname,
          to,
          at: Date.now(),
          meter,
          ratio: range && el ? el.scrollTop / range : 0,
        }),
      );
      localStorage.setItem('personal-workspace:language', parseRoute(to)?.locale ?? 'en');
    } catch {}
  }
  return (
    <Context.Provider
      value={{
        theme,
        setTheme,
        meter,
        setMeter,
        handoff,
      }}
    >
      {children}
    </Context.Provider>
  );
}
