'use client';
import { useEffect, useRef } from 'react';
import { usePreferences } from './preferences';
type Group = { title: string; skills: { name: string; level: number }[] };
export function Skills({ groups, th }: { groups: Group[]; th: boolean }) {
  const { meter, setMeter } = usePreferences();
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!meter || !grid.current || !window.IntersectionObserver) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const viewport = matchMedia('(max-width: 767px)');
    const bars = grid.current.querySelectorAll<HTMLElement>('[role="meter"]');
    const completed = new Set<Element>();
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      if (media.matches) {
        bars.forEach((bar) => {
          bar.removeAttribute('data-pending');
          completed.add(bar);
        });
        return;
      }
      const dock = document.querySelector('.dock')?.getBoundingClientRect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.intersectionRatio < 0.15) continue;
            entry.target.removeAttribute('data-pending');
            completed.add(entry.target);
            observer.unobserve(entry.target);
          }
        },
        {
          root: viewport.matches ? null : document.querySelector('.reader'),
          rootMargin:
            viewport.matches && dock
              ? `0px 0px -${Math.max(0, window.innerHeight - dock.top)}px 0px`
              : '0px',
          threshold: 0.15,
        },
      );
      bars.forEach((bar) => {
        if (!completed.has(bar)) {
          bar.dataset.pending = '';
          observer.observe(bar);
        }
      });
    }
    observe();
    media.addEventListener('change', observe);
    viewport.addEventListener('change', observe);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', observe);
      viewport.removeEventListener('change', observe);
    };
  }, [meter]);
  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={meter}
        className="meter-switch"
        onClick={() => setMeter(!meter)}
      >
        <i />
        <span>{th ? 'แสดงแถบทักษะ' : 'Skill Meter'}</span>
      </button>
      <div className="skill-grid" ref={grid}>
        {groups.map((g, groupIndex) => (
          <section className="panel" key={g.title}>
            <h2>{g.title}</h2>
            <ul className={meter ? 'meter-list' : 'tags'}>
              {g.skills.map((s, index) => (
                <li key={s.name}>
                  {s.name}
                  {meter && (
                    <span
                      className="skill-track"
                      role="meter"
                      aria-label={s.name}
                      aria-valuemin={0}
                      aria-valuemax={5}
                      aria-valuenow={s.level}
                      aria-valuetext={th ? `${s.level} จาก 5` : `${s.level} out of 5`}
                    >
                      <i
                        style={{
                          width: s.level * 20 + '%',
                          animationDelay: index * 75 + groupIndex * 35 + 'ms',
                        }}
                      />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
