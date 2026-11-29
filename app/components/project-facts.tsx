import type { Project } from '../projects/data';

export type ProjectFactsData = Pick<Project, 'problem' | 'solution' | 'audience' | 'services' | 'tech' | 'toolsNote' | 'outcome' | 'awards' | 'links' | 'document'>;

export default function ProjectFacts({ project: p }: { project: ProjectFactsData }) {
  return <div className="project-facts">
    <dl className="project-facts-grid">
      <div><dt>المشكلة</dt><dd>{p.problem}</dd></div>
      <div><dt>الحل</dt><dd>{p.solution}</dd></div>
      <div><dt>الخدمات والوظائف</dt><dd><ul className="project-services">{p.services.map(service => <li key={service}>{service}</li>)}</ul></dd></div>
      <div><dt>الفئة المستهدفة</dt><dd>{p.audience}</dd></div>
      <div><dt>أدوات وتقنيات البناء</dt><dd>{p.tech.length > 0 && <ul className="project-tools">{p.tech.map(tool => <li key={tool} dir="auto">{tool}</li>)}</ul>}{p.toolsNote && <p className="tools-note">{p.toolsNote}</p>}</dd></div>
      <div className="project-outcome"><dt>الإنجاز المحقق</dt><dd>{p.awards.length > 0 ? <ul className="project-awards-list">{p.awards.map(award => <li key={award.event}><b>{award.title}</b><span>{award.event}</span></li>)}</ul> : p.outcome}</dd></div>
    </dl>
    {(p.links.length > 0 || p.document) && <nav className="project-resource-links" aria-label="روابط المشروع">{p.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span className="sr-only"> — يفتح في نافذة جديدة</span></a>)}{p.document && <><a href={p.document} target="_blank" rel="noopener noreferrer">عرض الدراسة PDF<span className="sr-only"> — يفتح في نافذة جديدة</span></a><a href={p.document} download>تحميل الدراسة</a></>}</nav>}
  </div>;
}
