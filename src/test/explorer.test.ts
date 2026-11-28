import { describe, expect, it } from 'vitest';
import { projects } from '../content/projects';
import { defaultQuery, formatMonth, queryProjects, techOptions } from '../lib/explorer';

describe('project explorer logic', () => {
  it('returns only verified projects by default', () => {
    const r = queryProjects(projects, defaultQuery);
    expect(r.length).toBe(projects.filter((p) => p.status === 'verified').length);
    expect(r.every((p) => p.status === 'verified')).toBe(true);
  });

  it('puts featured projects first, in rank order', () => {
    const r = queryProjects(projects, defaultQuery);
    expect(r[0].slug).toBe('ai-threat-detection');
    expect(r[1].slug).toBe('privora');
  });

  it('searches across name, stack and description (all terms must match)', () => {
    expect(queryProjects(projects, { ...defaultQuery, search: 'bm25' }).map((p) => p.slug)).toEqual(
      expect.arrayContaining(['hybridrag', 'pysearch']),
    );
    expect(queryProjects(projects, { ...defaultQuery, search: 'opacus' }).map((p) => p.slug)).toEqual(['privora']);
    expect(queryProjects(projects, { ...defaultQuery, search: 'bm25 chroma' }).map((p) => p.slug)).toEqual(['hybridrag']);
    expect(queryProjects(projects, { ...defaultQuery, search: 'zzzz-no-match' })).toHaveLength(0);
  });

  it('filters by category and technology', () => {
    const sys = queryProjects(projects, { ...defaultQuery, category: 'Systems from Scratch' });
    expect(sys.map((p) => p.slug).sort()).toEqual(['pydb', 'pyredis', 'pysearch']);
    const ts = queryProjects(projects, { ...defaultQuery, tech: 'TypeScript' });
    expect(ts.every((p) => p.stack.includes('TypeScript'))).toBe(true);
  });

  it('sorts by name and by recency', () => {
    const byName = queryProjects(projects, { ...defaultQuery, sort: 'name' }).map((p) => p.name);
    expect(byName).toEqual([...byName].sort((a, b) => a.localeCompare(b)));
    const recent = queryProjects(projects, { ...defaultQuery, sort: 'recent' });
    for (let i = 1; i < recent.length; i++) expect(recent[i - 1].lastPushed! >= recent[i].lastPushed!).toBe(true);
  });

  it('offers only technologies used by 2+ projects', () => {
    const t = techOptions(projects);
    expect(t).toContain('Python');
    expect(t).not.toContain('Opacus');
  });

  it('formats months', () => {
    expect(formatMonth('2026-11-08')).toBe('Nov 2026');
    expect(formatMonth(undefined)).toBe('');
  });
});
