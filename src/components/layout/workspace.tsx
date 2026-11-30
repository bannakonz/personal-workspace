'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { navigationCopy } from '@/content';
import { sections, parseRoute, routeFor, alternateRoute } from '@/lib/routes';
import { Icon } from '@/components/ui/icon';
import {
  themes,
  usePreferences,
  scrollArea,
  type Theme,
} from '@/components/interactive/preferences';
import type { Locale, Section } from '@/types/route.types';
const files = {
  home: 'welcome.html',
  experience: 'experience.log',
  skills: 'skills.json',
  projects: 'projects/',
  resume: 'resume.pdf',
  contact: 'contact.txt',
};
function Portrait({ alt = '', expanded = false }: { alt?: string; expanded?: boolean }) {
  return (
    <Image
      className={`portrait-art${expanded ? ' portrait-art-expanded' : ''}`}
      src="/images/profile/bannakon-profile.jpg"
      width={1614}
      height={2153}
      sizes={expanded ? '(max-width: 480px) 82vw, 396px' : '(max-width: 767px) 48px, 146px'}
      alt={alt}
      priority
    />
  );
}
function Profile({ th }: { th: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="profile">
      <button
        className="portrait"
        aria-label={th ? 'ขยายรูปโปรไฟล์' : 'Enlarge profile photo'}
        onClick={() => dialog.current?.showModal()}
      >
        <Portrait />
      </button>
      <div>
        <strong>Bannakon.</strong>
        <small>Software Engineer</small>
      </div>
      <dialog
        ref={dialog}
        aria-label={th ? 'รูปโปรไฟล์' : 'Profile photo'}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-bar">
          Bannakon.
          <button
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label={th ? 'ปิด' : 'Close'}
          >
            ×
          </button>
        </div>
        <Portrait
          expanded
          alt={th ? 'รูปโปรไฟล์ของ Bannakon Phangatunat' : 'Profile photo of Bannakon Phangatunat'}
        />
      </dialog>
    </div>
  );
}
function ThemePicker({ th }: { th: boolean }) {
  const { theme, setTheme } = usePreferences(),
    [open, setOpen] = useState(false),
    box = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return (
    <div
      className="theme-box"
      ref={box}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
          return;
        }
        if (!open) return;
        const items = Array.from(
          box.current!.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'),
        );
        const i = items.indexOf(document.activeElement as HTMLButtonElement);
        const target: Record<string, number> = {
          ArrowDown: (i + 1) % 5,
          ArrowUp: (i + 4) % 5,
          Home: 0,
          End: 4,
        };
        if (e.key in target) {
          e.preventDefault();
          items[target[e.key]].focus();
        }
      }}
    >
      <button
        className="theme-trigger"
        ref={trigger}
        aria-label={th ? 'เลือกธีม' : 'Choose theme'}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="theme-options"
        onClick={() => setOpen(!open)}
      >
        <i className="sample active-sample" />
      </button>
      {open && (
        <div
          className="theme-menu"
          id="theme-options"
          role="menu"
          aria-label={th ? 'ธีม' : 'Themes'}
        >
          {(Object.keys(themes) as Theme[]).map((t) => (
            <button
              key={t}
              role="menuitemradio"
              aria-checked={t === theme}
              tabIndex={-1}
              onClick={() => {
                setTheme(t);
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              <i className={'sample sample-' + t} />
              {themes[t]}
              {theme === t && <b>✓</b>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function Workspace({ locale, children }: { locale: Locale; children: ReactNode }) {
  const pathname = usePathname(),
    section = parseRoute(pathname)?.section ?? 'home',
    th = locale === 'th',
    labels = navigationCopy[locale];
  const { theme, handoff } = usePreferences(),
    [progress, setProgress] = useState(100),
    [fits, setFits] = useState(false);
  const last = useRef(pathname),
    more = useRef<HTMLDetailsElement>(null),
    dock = useRef<HTMLElement>(null);
  useEffect(() => {
    const reader = document.querySelector<HTMLElement>('.reader')!,
      content = document.querySelector<HTMLElement>('.page-body')!;
    if (last.current !== pathname) {
      last.current = pathname;
      if (more.current) more.current.open = false;
      const area = scrollArea();
      if (area) area.scrollTop = 0;
      content.querySelector('h1')?.focus({ preventScroll: true });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        content.animate(
          [
            { opacity: 0, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 240, easing: 'cubic-bezier(.2,.75,.25,1)' },
        );
    }
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = scrollArea();
        if (!el) return;
        const range = el.scrollHeight - el.clientHeight;
        setFits(range <= 1);
        setProgress(
          range <= 1 ? 100 : Math.max(0, Math.min(100, Math.round((100 * el.scrollTop) / range))),
        );
      });
    }
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty(
        '--dock-height',
        dock.current?.offsetHeight + 'px',
      );
      update();
    });
    ro.observe(content);
    ro.observe(reader);
    if (dock.current) ro.observe(dock.current);
    update();
    reader.addEventListener('scroll', update);
    window.addEventListener('scroll', update);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      reader.removeEventListener('scroll', update);
      window.removeEventListener('scroll', update);
    };
  }, [pathname]);
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      if (more.current && !more.current.contains(e.target as Node)) more.current.open = false;
    };
    const media = matchMedia('(min-width:768px)');
    const resize = () => {
      if (media.matches && more.current) more.current.open = false;
    };
    document.addEventListener('pointerdown', dismiss);
    media.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      media.removeEventListener('change', resize);
    };
  }, []);
  const navLink = (s: Section) => (
    <Link
      key={s}
      href={routeFor(locale, s)}
      aria-current={section === s ? 'page' : undefined}
      onClick={() => {
        if (more.current) more.current.open = false;
      }}
    >
      <Icon name={s} />
      <span>{labels[s]}</span>
    </Link>
  );
  return (
    <>
      <a className="skip" href="#content">
        {th ? 'ข้ามไปเนื้อหา' : 'Skip to content'}
      </a>
      <header className="top">
        <div className="brand">
          <span className="brandmark">B_</span>
          <div>
            <strong>Personal Workspace</strong>
            <small>SOFTWARE ENGINEER</small>
          </div>
        </div>
        <div className="controls">
          <ThemePicker th={th} />
          <div className="locales">
            {(['en', 'th'] as const).map((l, i) => (
              <span key={l}>
                {i === 1 && <i>/</i>}
                <a
                  href={routeFor(l, section)}
                  lang={l}
                  hrefLang={l}
                  data-locale-switch={l !== locale ? true : undefined}
                  className={locale === l ? 'selected' : ''}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                    if (l === locale) e.preventDefault();
                    else handoff(alternateRoute(locale, section));
                  }}
                >
                  {l.toUpperCase()}
                </a>
              </span>
            ))}
          </div>
        </div>
      </header>
      <div className="stage">
        <div className="window">
          <div className="titlebar">
            <span>
              <Icon name={section} />
              {files[section]}
            </span>
            <i aria-hidden="true">─　□　×</i>
          </div>
          <div className="path">
            <Icon name="projects" />
            workspace <i>/</i> {files[section]}
          </div>
          <div className="work-area">
            <aside>
              <Profile th={th} />
              <nav className="side-links" aria-label={th ? 'เมนูหลัก' : 'Main navigation'}>
                {sections.map(navLink)}
              </nav>
              <span className="location">
                <Icon name="pin" />
                Bangkok, Thailand
              </span>
            </aside>
            <div className="reader">
              <div
                className="progress"
                role="progressbar"
                aria-label={th ? 'ตำแหน่งการเลื่อน' : 'Scroll position'}
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <i style={{ width: progress + '%' }} />
              </div>
              <div className="mobile-profile">
                <Profile th={th} />
              </div>
              <main id="content" className="page-body" tabIndex={-1}>
                {children}
              </main>
            </div>
          </div>
          <footer>
            <span>
              <i /> {themes[theme]}
            </span>
            <span>
              {fits
                ? th
                  ? 'แสดงเนื้อหาครบแล้ว'
                  : 'ALL CONTENT VISIBLE'
                : (th ? 'เลื่อนแล้ว ' : 'SCROLL ') + progress + '%'}
            </span>
          </footer>
        </div>
      </div>
      <nav ref={dock} className="dock" aria-label={th ? 'เมนูหลัก' : 'Mobile navigation'}>
        {(['home', 'experience', 'projects'] as const).map(navLink)}
        <details
          ref={more}
          className={['skills', 'resume', 'contact'].includes(section) ? 'child-active' : ''}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && more.current) {
              more.current.open = false;
              more.current.querySelector('summary')?.focus();
            }
          }}
        >
          <summary>
            <Icon name="more" />
            {th ? 'เพิ่มเติม' : 'More'}
          </summary>
          <div className="more-menu">{(['skills', 'resume', 'contact'] as const).map(navLink)}</div>
        </details>
      </nav>
    </>
  );
}
