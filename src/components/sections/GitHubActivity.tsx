import { ArrowUpRight } from 'lucide-react';
import { AUDIT_DATE, repoUrl, verifiedProjects } from '../../content/projects';
import { site } from '../../content/site';
import { formatMonth } from '../../lib/explorer';
import { GitHubIcon } from '../ui/BrandIcons';
import { Reveal, SectionHeader } from '../ui/Reveal';


export default function GitHubActivity() {
  const recent = [...verifiedProjects].sort((a, b) => (b.lastPushed ?? '').localeCompare(a.lastPushed ?? '')).slice(0, 6);
  const withPython = verifiedProjects.filter((p) => p.stack.includes('Python')).length;
  const withTS = verifiedProjects.filter((p) => p.stack.includes('TypeScript')).length;
  const rerun = verifiedProjects.filter((p) => p.testing?.executedDuringAudit).length;

  const stats = [
    { value: verifiedProjects.length, label: 'Public, original repositories' },
    { value: withPython, label: 'Projects using Python' },
    { value: withTS, label: 'Projects using TypeScript' },
    { value: rerun, label: 'Test suites re-run in the audit' },
  ];

  return (
    <section id="github" aria-labelledby="github-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="github-title"
          index="06"
          eyebrow="On GitHub"
          title={<>Recent public activity.</>}
          intro={<>Counted from the repositories shown on this site only — forks and private repositories excluded. Snapshot from the audit on {AUDIT_DATE}; the live profile is always more current.</>}
        />
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-white/[0.06] lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-950 p-6 sm:p-8">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-2 font-display text-5xl font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h3 className="eyebrow mb-4">Most recently updated</h3>
            <ul className="divide-y divide-white/[0.07] border-y hairline">
              {recent.map((p) => (
                <li key={p.slug}>
                  <a href={repoUrl(p) ?? site.links.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                    <span className="font-mono text-sm text-fg/90 group-hover:text-accent-2">
                      <span className="text-faint">GIRISHKUSANURAMATH/</span>{p.repo}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-faint">
                      {formatMonth(p.lastPushed)} <ArrowUpRight size={14} aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="glass flex h-full flex-col justify-between rounded-2xl p-7">
              <p className="leading-relaxed text-muted">
                Contribution history, stars and the full repository list live on my GitHub profile — I don’t reproduce them here so nothing on this page can go stale or be inflated.
              </p>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 self-start">
                <GitHubIcon size={16} /> Open GitHub profile
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
