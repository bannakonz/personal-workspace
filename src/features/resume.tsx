import data from '@/data/portfolio.json';
import type { Locale } from '@/types/route.types';

export function Resume({ locale }: { locale: Locale }) {
  const thai = locale === 'th';
  const project = data.projects[data.projects.length - 1];
  return (
    <article className="cv">
      <header className="cv-intro">
        <h1 tabIndex={-1}>Bannakon Phangatunat</h1>
        <p className="cv-byline">
          <strong>Software Engineer</strong>
          <span aria-hidden="true"> · </span>
          {thai ? 'กรุงเทพฯ ประเทศไทย' : 'Bangkok, Thailand'}
        </p>
        <address>
          <a href={'mailto:' + data.links.email}>{data.links.email}</a>
          <a href={data.links.github}>GitHub</a>
        </address>
        <p className="cv-summary">{data.summary[locale]}</p>
      </header>
      <section>
        <h2>{thai ? 'ประสบการณ์ทำงาน' : 'Professional experience'}</h2>
        {data.jobs.map((job) => (
          <article className="cv-entry" key={job.company}>
            <header>
              <p className="cv-date">{job.dates[locale]}</p>
              <h3>{job.company}</h3>
              <p className="cv-role">{job.role}</p>
            </header>
            {job.work.map((work) => (
              <div key={work.title.en}>
                <h4>{work.title[locale]}</h4>
                <ul className="contributions">
                  {work.details.map((detail) => (
                    <li key={detail.en}>{detail[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </section>
      <section>
        <h2>{thai ? 'ทักษะและเทคโนโลยี' : 'Technical skills'}</h2>
        <dl className="cv-skills">
          {data.skills.map((group) => (
            <div key={group.title.en}>
              <dt>{group.title[locale]}</dt>
              <dd>{group.skills.map((skill) => skill.name).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>{thai ? 'ผลงานที่เลือก' : 'Selected project'}</h2>
        <h3>{project.title[locale]}</h3>
        <ul className="contributions">
          {project.details.map((d) => (
            <li key={d.en}>{d[locale]}</li>
          ))}
        </ul>
        <div className="cv-links">
          <a href={data.links.repo}>GitHub</a>
          <a href={data.links.demo}>{thai ? 'เปิดเดโม' : 'Live demo'}</a>
        </div>
      </section>
      <section>
        <h2>{thai ? 'การศึกษา' : 'Education'}</h2>
        <p>{data.education[locale]}</p>
      </section>
    </article>
  );
}
