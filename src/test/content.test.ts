import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { featuredProjects, inProgressRepoUrl, projects, repoUrl, upcomingProjects, verifiedProjects } from '../content/projects';
import { skillGroups } from '../content/skills';
import { journey } from '../content/journey';
import { MAX_CERTIFICATIONS, certifications, site } from '../content/site';

/** Forks reported by the GitHub API (`fork: true`) during the audit — must never appear. */
const KNOWN_FORKS = [
  'hoppscotch', 'hello-algo', 'leetcode-company-wise-problems', 'ai-engineering-from-scratch', 'agent-skills',
  'OpenBB', 'APIS', 'AI-Project-Gallery', 'build-your-own-x', 'public-api-list', 'coding-interview-university',
  'developer-portfolios', 'AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code',
  'Several-Coding-Patterns-for-Solving-Data-Structures-and-Algorithms-Problems-during-Interviews', 'algorithm-visualizer',
];
/** Public originals excluded for documented reasons (see docs/RESEARCH_INVENTORY.md). */
const EXCLUDED = ['AI-Virtual-Assistant', 'GIRISHKUSANURAMATH', 'Bus-pass-and-route-management-system'];

describe('portfolio content integrity', () => {
  it('never lists a fork or an excluded repository', () => {
    const repos = projects.map((p) => p.repo?.toLowerCase());
    for (const r of [...KNOWN_FORKS, ...EXCLUDED]) expect(repos).not.toContain(r.toLowerCase());
  });

  it('gives every verified project a repository under the owner account', () => {
    for (const p of verifiedProjects) {
      expect(p.repo, p.slug).toBeTruthy();
      expect(repoUrl(p)).toMatch(/^https:\/\/github\.com\/GIRISHKUSANURAMATH\/[\w.-]+$/);
    }
  });

  it('keeps unpublished projects out of verified links and statistics', () => {
    for (const p of upcomingProjects) {
      expect(repoUrl(p)).toBeNull();
      expect(inProgressRepoUrl(p)).toBe(`https://github.com/GIRISHKUSANURAMATH/${p.repo}`);
      expect(p.demoUrl).toBeUndefined();
      expect(p.featuredRank).toBeUndefined();
      expect(p.testing).toBeUndefined();
      expect(p.metrics).toBeUndefined();
    }
    expect(verifiedProjects.some((p) => p.status !== 'verified')).toBe(false);
  });

  it('shows the threat-detection project with only the reproduced metrics and real screenshots', () => {
    const p = projects.find((x) => x.slug === 'ai-threat-detection')!;
    expect(p.status).toBe('verified');
    expect(repoUrl(p)).toBe('https://github.com/GIRISHKUSANURAMATH/AI-Driven-Threat-Detection-System');
    expect(p.demoUrl).toBeUndefined();
    expect(Object.fromEntries(p.metrics!.map((m) => [m.label, m.value]))).toEqual({
      'Attack recall': '98.06%',
      'False-positive rate': '27.83%',
      'Binary F1': '88.83%',
      'ROC-AUC': '0.9817',
      '10-class macro-F1': '52.62%',
      '10-class accuracy': '71.88%',
    });
    expect(p.metricsSource).toMatch(/UNSW-NB15 test partition/);
    expect(p.limitations).toMatch(/provisional/);
    for (const g of p.gallery!) expect(existsSync(`public${g.src}`), g.src).toBe(true);
    expect(existsSync(`public${p.image!.src}`)).toBe(true);
  });

  it('only shows metrics with a stated source', () => {
    for (const p of projects) if (p.metrics) expect(p.metricsSource, p.slug).toBeTruthy();
  });

  it('features 4–7 projects with unique ranks', () => {
    expect(featuredProjects.length).toBeGreaterThanOrEqual(4);
    expect(featuredProjects.length).toBeLessThanOrEqual(7);
    expect(new Set(featuredProjects.map((p) => p.featuredRank)).size).toBe(featuredProjects.length);
  });

  it('has unique slugs and valid dates', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of verifiedProjects) {
      expect(p.firstCommit).toMatch(/^2\d{3}-\d{2}-\d{2}$/);
      expect(p.lastPushed! >= p.firstCommit!).toBe(true);
    }
  });

  it('backs every skill and journey reference with a verified project', () => {
    const ok = new Set(verifiedProjects.map((p) => p.slug));
    for (const g of skillGroups) for (const s of g.skills) {
      expect(s.evidence.length, s.name).toBeGreaterThan(0);
      for (const e of s.evidence) expect(ok.has(e), `${s.name} → ${e}`).toBe(true);
    }
    for (const j of journey) for (const slug of j.projects ?? []) expect(ok.has(slug), slug).toBe(true);
  });

  it('does not invent contact details or credential links', () => {
    expect(site.email).toBeNull();
    expect(site.resumeUrl).toBe('/resume/Girish_Kusanuramath_Resume.pdf');
    expect(site.resumeDocxUrl).toBe('/resume/Girish_Kusanuramath_Resume.docx');
    expect(certifications.length).toBeLessThanOrEqual(MAX_CERTIFICATIONS);
    for (const c of certifications) {
      expect(c.name.trim(), 'title').not.toBe('');
      expect(c.issuer.trim(), 'issuer').not.toBe('');
      expect(c.issued.trim(), 'date').not.toBe('');
      if (c.credentialUrl) expect(c.credentialUrl).toMatch(/^https:\/\//);
    }
  });

  it('uses the real social profile URLs', () => {
    expect(site.links).toEqual({
      github: 'https://github.com/GIRISHKUSANURAMATH',
      linkedin: 'https://www.linkedin.com/in/girish-kusanuramath/',
      instagram: 'https://www.instagram.com/girish__kusanuramath/',
    });
  });

  it('never puts a private resume or a phone number in public/', async () => {
    const { readdirSync, readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
    for (const f of walk('public')) {
      expect(f, 'private file in public/').not.toMatch(/private/i);
      // Any Indian mobile number (optionally +91-prefixed); the real number is deliberately not written in this repo.
      if (/\.(txt|xml|html|json|svg|webmanifest)$/.test(f)) expect(readFileSync(f, 'utf8')).not.toMatch(/(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/);
    }
  });

  it('only links resume files that actually exist in public/', async () => {
    const { existsSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    for (const url of [site.resumeUrl, site.resumeDocxUrl]) {
      if (url) expect(existsSync(resolve('public' + url)), url).toBe(true);
    }
    if (site.resumeDocxUrl) expect(site.resumeUrl, 'DOCX without the PDF').toBeTruthy();
  });

  it('only shows preview images that exist in public/', async () => {
    const { existsSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    for (const p of projects) if (p.image) expect(existsSync(resolve('public' + p.image.src)), p.image.src).toBe(true);
  });
});
