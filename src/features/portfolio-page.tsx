import Link from 'next/link';
import { Resume } from './resume';
import data from '@/data/portfolio.json';
import { Tile } from '@/components/interactive/dashboard';
import { Skills } from '@/components/interactive/skills';
import { Icon } from '@/components/ui/icon';
import { routeFor } from '@/lib/routes';
import type { Locale, Section } from '@/types/route.types';
type Props = { locale: Locale; section: Section };
function JobList({ locale }: { locale: Locale }) {
  return (
    <ol className="career-timeline">
      {data.jobs.map((j) => (
        <li className="career-entry" key={j.company}>
          <p className="career-date">{j.dates[locale]}</p>
          <article className="career-content">
            <header>
              <h2>{j.company}</h2>
              <p className="role">{j.role}</p>
            </header>
            {j.work.map((w) => (
              <section className="career-work" key={w.title.en}>
                <h3>{w.title[locale]}</h3>
                <ul className="contributions">
                  {w.details.map((d) => (
                    <li key={d.en}>{d[locale]}</li>
                  ))}
                </ul>
              </section>
            ))}
          </article>
        </li>
      ))}
    </ol>
  );
}
function Project({
  item,
  locale,
  personal,
}: {
  item: (typeof data.projects)[number];
  locale: Locale;
  personal: boolean;
}) {
  return (
    <article className="panel">
      <h2>{item.title[locale]}</h2>
      <ul className="contributions">
        {item.details.map((d) => (
          <li key={d.en}>{d[locale]}</li>
        ))}
      </ul>
      {personal && (
        <div className="actions">
          <a className="button" href={data.links.repo}>
            GitHub <Icon name="arrow" />
          </a>
          <a className="button" href={data.links.demo}>
            {locale === 'th' ? 'เปิดเดโม' : 'Live demo'} <Icon name="arrow" />
          </a>
        </div>
      )}
    </article>
  );
}
function Contacts() {
  return (
    <div className="contact-list">
      {[
        ['Email', 'mailto:' + data.links.email, data.links.email],
        ['GitHub', data.links.github, 'github.com/bannakonz'],
      ].map(([label, href, text]) => (
        <a className="panel contact-item" key={label} href={href}>
          <div>
            <h2>{label}</h2>
            <span>{text}</span>
          </div>
          <Icon name="arrow" />
        </a>
      ))}
    </div>
  );
}
export function PortfolioPage({ locale, section }: Props) {
  const th = locale === 'th',
    t = (en: string, thai: string) => (th ? thai : en),
    path = (s: Section) => routeFor(locale, s);
  if (section === 'resume')
    return (
      <div data-workspace-route={path(section)}>
        <Resume locale={locale} />
      </div>
    );
  const groups = data.skills.map((g) => ({ title: g.title[locale], skills: g.skills }));
  const tiles = [
    [
      'experience',
      t('EXPERIENCE', 'เส้นทางการทำงาน'),
      '6+',
      t('Years of experience', 'ปีแห่งการเรียนรู้และลงมือทำ'),
    ],
    ['skills', t('TECH STACK', 'เทคโนโลยี'), 'Dev.', 'Frontend & Backend'],
    [
      'projects',
      t('SELECTED WORK', 'ผลงาน'),
      'Projects',
      t('Explore my work', 'จากแนวคิดสู่การใช้งานจริง'),
    ],
    ['contact', t('CONTACT', 'พูดคุยกัน'), 'Hello.', t('Let’s connect', 'ทุกโอกาสเริ่มจากการทักทาย')],
  ] as const;
  const headings = {
    experience: t('Work experience.', 'เส้นทางการทำงานของผม'),
    projects: t('Selected work.', 'ผลงานที่ผมได้ลงมือทำ'),
    resume: t('Curriculum vitae.', 'ประวัติและเส้นทางอาชีพ'),
    skills: t('Technical skills.', 'เครื่องมือที่ผมใช้สร้างซอฟต์แวร์'),
    contact: t('Let’s connect.', 'ยินดีที่ได้รู้จักครับ'),
  };
  return (
    <div data-workspace-route={path(section)}>
      {section === 'home' ? (
        <>
          <div className="dashboard">
            <section className="hero">
              <small>{t('INTRODUCTION', 'ทำความรู้จักกัน')}</small>
              <h1 tabIndex={-1}>
                {t('Hello, I’m', 'สวัสดีครับ')}
                <br />
                {t('Bannakon.', 'ผม Bannakon.')}
              </h1>
              <b>Software Engineer</b>
              <div className="actions">
                <Link className="button primary" href={path('experience')}>
                  {t('View experience', 'รู้จักผมให้มากขึ้น')} <span>→</span>
                </Link>
                <a
                  className="button"
                  href="/documents/Bannakon-Phangatunat-Resume.pdf"
                  download="Bannakon-Phangatunat-Resume.pdf"
                >
                  <Icon name="download" />
                  {t('Download résumé', 'ดาวน์โหลดเรซูเม่')}
                </a>
              </div>
              <div className="core-stack" aria-label={t('Core stack', 'ทักษะหลัก')}>
                <small>{t('CORE STACK', 'ทักษะหลัก')}</small>
                <ul>
                  {['React', 'Next.js', 'TypeScript', 'Go'].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </section>
            {tiles.map(([s, label, title, caption]) => (
              <Tile key={s} section={s} href={path(s)}>
                <small>{label}</small>
                <strong>{title}</strong>
                <span>{caption}</span>
              </Tile>
            ))}
          </div>
          <section className="panel">
            <h2>{t('Engineering with purpose.', 'มากกว่าการเขียนโค้ด')}</h2>
            <p>
              {t(
                'Software Engineer with 6+ years of experience building enterprise web applications, specializing in React, Next.js and TypeScript with complex workflows, micro-frontends and hands-on Go backend development.',
                'ผมเป็น Software Engineer ที่มีประสบการณ์กว่า 6 ปีในการพัฒนาเว็บแอปพลิเคชันสำหรับองค์กร ถนัด React, Next.js และ TypeScript โดยเฉพาะระบบที่มีกระบวนการซับซ้อน Micro Frontend และต่อยอด Backend ด้วย Go',
              )}
            </p>
          </section>
          <section className="panel business-domains">
            <h2>{t('Business domains', 'กลุ่มธุรกิจที่มีประสบการณ์')}</h2>
            <p>
              {t(
                'Banking · Insurance · Automotive · Healthcare',
                'ธนาคาร · ประกันภัย · ยานยนต์ · สุขภาพ',
              )}
            </p>
          </section>
        </>
      ) : (
        <>
          <h1 tabIndex={-1}>{headings[section]}</h1>
          {section === 'experience' && <JobList locale={locale} />}
          {section === 'projects' &&
            data.projects.map((p, i) => (
              <Project
                key={p.title.en}
                item={p}
                locale={locale}
                personal={i === data.projects.length - 1}
              />
            ))}
          {section === 'skills' && <Skills groups={groups} th={th} />}
          {section === 'contact' && (
            <>
              <p className="place">
                <Icon name="pin" /> {t('Bangkok, Thailand', 'กรุงเทพฯ ประเทศไทย')}
              </p>
              <Contacts />
            </>
          )}
        </>
      )}
    </div>
  );
}
