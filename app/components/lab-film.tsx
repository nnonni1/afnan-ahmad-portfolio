'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function LabFilm() {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [eligible, setEligible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => setEligible(visible && !media.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.1 });
    if (container.current) observer.observe(container.current);
    media.addEventListener('change', update);
    return () => { observer.disconnect(); media.removeEventListener('change', update); };
  }, []);

  return <figure className="lab-film">
    <div ref={container} className="lab-film-frame">
      <Image src="/media/Nawwsaj_Lab_Poster.jpg" alt="غلاف فيلم معمل نوسج للابتكار" fill sizes="(max-width: 768px) 100vw, 88vw" />
      {eligible && !failed && <video ref={video} autoPlay muted loop playsInline preload="metadata"
        poster="/media/Nawwsaj_Lab_Poster.jpg" aria-label="فيلم تعريفي صامت بمعمل نوسج"
        onError={() => setFailed(true)} onPlay={() => setPaused(false)} onPause={() => setPaused(true)}
        onCanPlay={() => { if (!paused) video.current?.play().catch(() => setPaused(true)); }}>
        <source src="/media/Nawwsaj_Lab_Silent.mp4" type="video/mp4" />
      </video>}
      <div className="lab-film-caption"><span>NAWWSAJ / INNOVATION LAB</span><p>مساحة للأفكار التي تستحق أن تُبنى.</p></div>
      {eligible && !failed && <button className="film-toggle" type="button" aria-label={paused ? 'تشغيل فيديو المعمل' : 'إيقاف فيديو المعمل مؤقتًا'} onClick={() => {
        if (!video.current) return;
        if (video.current.paused) video.current.play().catch(() => setFailed(true));
        else video.current.pause();
      }}>{paused ? 'تشغيل الفيديو' : 'إيقاف مؤقت'}</button>}
    </div>
    <figcaption>فيلم تعريفي صامت من المواد المرفقة. تُعرض صورة الغلاف عند تقليل الحركة أو تعذّر التشغيل.</figcaption>
  </figure>;
}
