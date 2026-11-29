import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects } from '../app/projects/data.ts';

assert.equal(projects.length, 6);
assert.equal(new Set(projects.map(p => p.slug)).size, 6);
const get = slug => projects.find(p => p.slug === slug);
assert.equal(get('suhail').awards.length, 0, 'Life Signal awards must not appear on Suhail');
assert.deepEqual(get('next-stable').awards.map(a => a.event), ['ELO · فئة الخدمة المجتمعية', 'Codeavour 2025']);
assert.deepEqual(get('gravityx').awards.map(a => a.event), ['WRO', 'GRC']);
assert.equal(get('safezone').awards[0].event, 'Codeavour');
assert.ok(get('safezone').document.endsWith('SafeZone_Study_Public_Redacted.pdf'));
assert.equal(get('gravityx').document, undefined);
assert.ok(!existsSync('public/projects/gravityx/GravityX_Research_Document.pdf'));
for (const p of projects) {
  for (const asset of [p.document, p.image].filter(Boolean)) assert.ok(existsSync(`public${asset}`), asset);
  if (p.document) {
    assert.ok(readFileSync(`public${p.document}`).subarray(0,5).toString() === '%PDF-');
    assert.ok(existsSync(`public/projects/${p.slug}/evidence.png`));
  }
  for (const a of p.awards) assert.equal(a.certificate, undefined, 'Do not invent certificate assets');
}
for (const slug of ['mamar','safezone','next-stable']) {
  assert.ok(!get(slug).links.some(link => link.href.includes('github.com')));
}
const source = readFileSync('app/components/lab-film.tsx','utf8');
for (const attribute of ['autoPlay','muted','loop','playsInline','preload="metadata"','prefers-reduced-motion','IntersectionObserver']) assert.ok(source.includes(attribute),attribute);
const movie = readFileSync('public/media/Nawwsaj_Lab_Silent.mp4');
assert.ok(movie.indexOf('moov') < movie.indexOf('mdat'), 'Fast start metadata precedes video payload');
assert.ok(movie.includes(Buffer.from('avc1')), 'H.264 video');
assert.ok(!movie.includes(Buffer.from('soun')), 'No audio handler in supplied video');
console.log('PASS: project assets, award ownership, restricted research, certificate placeholders, and media settings');
