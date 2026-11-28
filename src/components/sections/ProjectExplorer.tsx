import { useId, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { projects, repoUrl } from '../../content/projects';
import { categoryOptions, defaultQuery, formatMonth, queryProjects, techOptions, type ExplorerQuery, type SortKey } from '../../lib/explorer';
import { SectionHeader } from '../ui/Reveal';
import { useProjectDetail } from '../ui/ProjectDetail';

export default function ProjectExplorer() {
  const [q, setQ] = useState<ExplorerQuery>(defaultQuery);
  const { open } = useProjectDetail();
  const ids = { search: useId(), tech: useId(), sort: useId() };

  const results = useMemo(() => queryProjects(projects, q), [q]);
  const categories = useMemo(() => ['All' as const, ...categoryOptions(projects)], []);
  const techs = useMemo(() => techOptions(projects), []);
  const dirty = q.search !== '' || q.category !== 'All' || q.tech !== 'All';

  return (
    <section id="explorer" aria-labelledby="explorer-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="explorer-title"
          index="03"
          eyebrow="Project explorer"
          title={<>Every public, original repository.</>}
          intro="Search and filter the full set. Forks and private repositories are excluded by design."
        />

        <div className="glass rounded-2xl p-4 sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <label htmlFor={ids.search} className="sr-only">Search projects</label>
              <Search size={17} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint" />
              <input
                id={ids.search}
                type="search"
                value={q.search}
                onChange={(e) => setQ({ ...q, search: e.target.value })}
                placeholder="Search: RAG, BM25, FastAPI, privacy…"
                className="h-12 w-full rounded-xl border hairline bg-ink-950/60 pl-11 pr-4 text-[0.95rem] text-fg placeholder:text-faint focus:border-accent/60 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor={ids.tech} className="sr-only">Filter by technology</label>
              <select
                id={ids.tech}
                value={q.tech}
                onChange={(e) => setQ({ ...q, tech: e.target.value })}
                className="h-12 w-full rounded-xl border hairline bg-ink-950/60 px-4 text-sm text-fg lg:w-48"
              >
                <option value="All">All technologies</option>
                {techs.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={ids.sort} className="sr-only">Sort projects</label>
              <select
                id={ids.sort}
                value={q.sort}
                onChange={(e) => setQ({ ...q, sort: e.target.value as SortKey })}
                className="h-12 w-full rounded-xl border hairline bg-ink-950/60 px-4 text-sm text-fg lg:w-44"
              >
                <option value="featured">Sort: Featured</option>
                <option value="recent">Sort: Recently updated</option>
                <option value="name">Sort: Name (A–Z)</option>
              </select>
            </div>
          </div>

          <div role="group" aria-label="Filter by category" className="mt-3 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={q.category === c}
                onClick={() => setQ({ ...q, category: c })}
                className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${
                  q.category === c ? 'border-fg bg-fg text-ink-950' : 'hairline text-muted hover:text-fg'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p aria-live="polite" className="font-mono text-xs text-muted">
            {results.length} {results.length === 1 ? 'project' : 'projects'}
          </p>
          {dirty && (
            <button type="button" onClick={() => setQ({ ...defaultQuery, sort: q.sort })} className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-fg">
              <X size={14} aria-hidden /> Clear filters
            </button>
          )}
        </div>

        <ul className="mt-3 divide-y divide-white/[0.07] border-y hairline" data-testid="explorer-results">
          {results.map((p) => {
            const url = repoUrl(p);
            return (
              <li key={p.slug} className="group grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6">
                <div className="sm:col-span-5">
                  <button
                    type="button"
                    onClick={() => open(p.slug)}
                    className="text-left font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent-2"
                  >
                    {p.name}
                    <span className="sr-only"> — open details</span>
                  </button>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{p.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:col-span-4">
                  {p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
                <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                  <span className="font-mono text-xs text-faint">{formatMonth(p.lastPushed)}</span>
                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Repository for ${p.name} (opens GitHub)`}
                      className="inline-flex min-h-10 items-center gap-1 text-sm text-muted hover:text-fg"
                    >
                      Repo <ArrowUpRight size={14} aria-hidden />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className="py-14 text-center text-muted">
              No projects match those filters.{' '}
              <button type="button" className="text-fg underline underline-offset-4" onClick={() => setQ(defaultQuery)}>
                Reset
              </button>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
