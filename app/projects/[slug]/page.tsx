import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LabFilm from '../../components/lab-film';
import ProjectFacts from '../../components/project-facts';
import MamarBrand from '../../components/mamar-brand';
import { projects } from '../data';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return { title: project ? `${project.name} | أفنان أحمد الدحيم` : 'المشروع غير موجود', description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find(project => project.slug === slug);
  if (!p) notFound();
  return <main className="study">
    <a className="skip-link" href="#overview">تجاوز إلى تفاصيل المشروع</a>
    <header className="study-header"><Link className="brand" href="/"><b>أفنان أحمد الدحيم</b><span>ENGINEERING & INNOVATION</span></Link><Link href="/#work">جميع الأعمال</Link></header>
    <section className="study-hero">
      <p className="eyebrow" dir="ltr">{p.field}</p><span className="maturity">{p.status}</span>
      <h1>{p.name}</h1><p className="study-intro">{p.summary}</p>
      <nav className="study-jump" aria-label="أقسام دراسة الحالة"><a href="#overview">المشروع في دقيقة</a><a href="#development">رحلة التطوير</a><a href="#evidence">الأدلة والروابط</a></nav>
      {p.image ? <figure className="study-cover"><div><Image src={p.image} alt={p.imageCaption || p.name} fill sizes="(max-width: 768px) 100vw, 88vw" priority /></div><figcaption>{p.imageCaption}</figcaption></figure> : <div className="navigation-visual" aria-label="مخطط توضيحي لفكرة مَمَرّ، وليس خريطة تشغيلية"><MamarBrand/><div className="map-route"><b>الزائر</b><i/><b>مسار متاح</b><i/><b>الوجهة</b></div><small>مخطط الفكرة · ملاحة تستجيب لاحتياجات الوصول والإغلاق</small></div>}
    </section>
    <section id="overview" className="study-section"><div className="study-section-title"><p>PROJECT PROFILE</p><h2>البطاقة التعريفية</h2></div><ProjectFacts project={p}/><article className="project-role"><h3>دوري في المشروع</h3><p>{p.role}</p></article></section>
    <section className="study-section"><div className="study-section-title"><p>SYSTEM VIEW</p><h2>كيف تتصل مكونات الحل؟</h2></div><ol className="system-flow" aria-label="تسلسل مفاهيمي لمكونات الحل">{p.architecture.map(step => <li key={step}>{step}</li>)}</ol><p className="supporting-copy">رسم مبسط للبنية المقترحة؛ تُبيّن حالة التنفيذ أدناه ما اكتمل وما يحتاج تطويرًا.</p><ul className="tech-list" aria-label="مجالات وتقنيات المشروع">{p.tech.map(t => <li key={t} dir="ltr">{t}</li>)}</ul></section>
    <section className="study-section"><div className="study-section-title"><p>MATURITY & SCOPE</p><h2>ما الذي نُفّذ؟ وما التالي؟</h2></div><div className="scope-grid"><article><span>النطاق الحالي</span><h3>المتاح اليوم</h3><ul>{p.built.map(item => <li key={item}>{item}</li>)}</ul></article><article><span>التطوير والتحقق</span><h3>الخطوات التالية</h3><ul>{p.planned.map(item => <li key={item}>{item}</li>)}</ul></article></div></section>
    <section id="development" className="study-section"><div className="study-section-title"><p>DEVELOPMENT JOURNEY</p><h2>من السؤال إلى النموذج</h2></div><ol className="development-journey">{p.journey.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></section>
    {p.slug === 'nawwsaj' && <section className="study-section"><LabFilm /></section>}
    {p.awards.length > 0 && <section className="study-section"><div className="study-section-title"><p>RECOGNITION</p><h2>إنجازات المشروع</h2></div><div className="study-awards">{p.awards.map(a => <article key={a.event}><p>{a.event}</p><h3>{a.title}</h3>{a.certificate && <a href={a.certificate} target="_blank" rel="noopener noreferrer">عرض الشهادة</a>}</article>)}</div><p className="supporting-copy">النتائج وفق المعلومات المقدمة من صاحبة المشروع. تُضاف صور الشهادات عند توفرها.</p></section>}
    <section id="evidence" className="study-section evidence"><div className="study-section-title"><p>EXPLORE THE EVIDENCE</p><h2>تعمّق في المشروع</h2></div><div className="evidence-links">{p.links.map(link => <a className="button secondary" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span className="sr-only">يفتح في نافذة جديدة</span></a>)}</div>
      {p.document && <><figure className="evidence-preview"><Image src={`/projects/${p.slug}/evidence.png`} alt={`مقتطف من وثيقة ${p.name}: ${p.slug === 'safezone' ? 'البرمجة المرئية للنموذج' : p.slug === 'mamar' ? 'محرك الملاحة وحالة مكونات الذكاء المكاني' : 'تصور الحل ومكوناته'}`} width={1400} height={800} sizes="(max-width: 768px) 100vw, 80vw" /><figcaption>مقتطف من الوثيقة المرفقة — استكشف الملف الكامل للتفاصيل والسياق.</figcaption></figure><article className="document-card"><div><span>PROJECT DOCUMENT / PDF</span><h3>وثيقة المشروع</h3><p>وثيقة أصلية للمشروع؛ ليست شهادة اعتماد رسمي. تُفتح عند الطلب دون تحميل تلقائي داخل الصفحة.</p></div><div className="document-actions"><a className="button primary" href={p.document} target="_blank" rel="noopener noreferrer">عرض الدراسة</a><a className="button secondary" href={p.document} download>تحميل PDF</a></div></article></>}
      {p.documentNote && <p className="study-note">{p.documentNote}</p>}
    </section>
    <nav className="related-projects study-section" aria-label="استكشف مشاريع أخرى"><h2>استكشف أعمالًا أخرى</h2><div>{projects.filter(other => other.slug !== p.slug).map(other => <Link key={other.slug} href={`/projects/${other.slug}`}>{other.name}</Link>)}</div></nav>
    <footer className="study-footer"><Link href="/#work">العودة إلى البورتفوليو</Link><a href="mailto:afnan.aldohime@gmail.com">لنتحدث عن مشروعك</a></footer>
  </main>;
}
