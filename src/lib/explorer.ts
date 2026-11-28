import type { Project, ProjectCategory } from '../content/types';

export type SortKey = 'featured' | 'recent' | 'name';

export interface ExplorerQuery {
  search: string;
  category: ProjectCategory | 'All';
  tech: string | 'All';
  sort: SortKey;
}

export const defaultQuery: ExplorerQuery = { search: '', category: 'All', tech: 'All', sort: 'featured' };

const haystack = (p: Project) =>
  [p.name, p.tagline, p.problem, p.category, ...p.stack, ...p.built].join(' ').toLowerCase();

/** Pure filtering + sorting so it can be unit-tested without the UI. */
export function queryProjects(list: Project[], q: ExplorerQuery): Project[] {
  const terms = q.search.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = list.filter((p) => {
    if (p.status !== 'verified') return false;
    if (q.category !== 'All' && p.category !== q.category) return false;
    if (q.tech !== 'All' && !p.stack.includes(q.tech)) return false;
    if (terms.length) {
      const h = haystack(p);
      if (!terms.every((t) => h.includes(t))) return false;
    }
    return true;
  });

  const byName = (a: Project, b: Project) => a.name.localeCompare(b.name);
  switch (q.sort) {
    case 'name':
      return [...filtered].sort(byName);
    case 'recent':
      return [...filtered].sort(
        (a, b) => (b.lastPushed ?? '').localeCompare(a.lastPushed ?? '') || byName(a, b),
      );
    case 'featured':
    default:
      return [...filtered].sort(
        (a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99) || (b.lastPushed ?? '').localeCompare(a.lastPushed ?? ''),
      );
  }
}

/** Technologies that appear in at least `min` verified projects — keeps the filter list useful. */
export function techOptions(list: Project[], min = 2): string[] {
  const counts = new Map<string, number>();
  for (const p of list) if (p.status === 'verified') for (const t of p.stack) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .filter(([, n]) => n >= min)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
}

export function categoryOptions(list: Project[]): ProjectCategory[] {
  return [...new Set(list.filter((p) => p.status === 'verified').map((p) => p.category))];
}

export function formatMonth(iso?: string): string {
  if (!iso) return '';
  const [y, m] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
