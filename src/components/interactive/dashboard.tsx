'use client';
import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import { usePreferences } from './preferences';
import { Icon } from '@/components/ui/icon';
import type { Section } from '@/types/route.types';
export function Tile({
  section,
  href,
  children,
}: {
  section: Section;
  href: string;
  children: ReactNode;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const { theme } = usePreferences();
  function reset() {
    inner.current?.style.removeProperty('transform');
  }
  useEffect(() => {
    reset();
    window.addEventListener('scroll', reset, true);
    return () => window.removeEventListener('scroll', reset, true);
  }, [theme]);
  return (
    <Link
      className={'tile tile-' + section}
      href={href}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches)
          return;
        const r = e.currentTarget.getBoundingClientRect();
        if (inner.current)
          inner.current.style.transform = `perspective(650px) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 8}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 8}deg)`;
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={inner} className="tile-face">
        <Icon name="arrow" />
        {children}
      </div>
    </Link>
  );
}
