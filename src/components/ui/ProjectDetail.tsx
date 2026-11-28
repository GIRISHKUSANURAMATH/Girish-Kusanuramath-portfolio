import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, CircleDashed, X } from 'lucide-react';
import type { Project } from '../../content/types';
import { projects, repoUrl } from '../../content/projects';
import { formatMonth } from '../../lib/explorer';
import { GitHubIcon } from './BrandIcons';

type Ctx = { open: (slug: string) => void };
const DetailContext = createContext<Ctx>({ open: () => {} });
// eslint-disable-next-line react-refresh/only-export-components
export const useProjectDetail = () => useContext(DetailContext);

export function ProjectDetailProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((slug: string) => {
    const p = projects.find((x) => x.slug === slug && x.status === 'verified');
    if (!p) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setProject(p);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d || !project) return;
    if (typeof d.showModal === 'function' && !d.open) d.showModal();
    else d.setAttribute('open', '');
  }, [project]);

  const close = () => {
    const d = dialogRef.current;
    if (d?.open && typeof d.close === 'function') d.close();
    else d?.removeAttribute('open');
    setProject(null);
    returnFocus.current?.focus?.();
  };

  const url = project ? repoUrl(project) : null;

  return (
    <DetailContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-detail-title"
        onClose={() => project && close()}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[88svh] w-[min(760px,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border hairline bg-ink-900 p-0 text-fg shadow-2xl"
      >
        {project && (
          <article className="p-6 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">{project.category}{project.release && <> · {project.release}</>}</p>
                <h3 id="project-detail-title" className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {project.name}
                </h3>
              </div>
              <button type="button" onClick={close} aria-label="Close project details" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border hairline hover:bg-white/[0.06]">
                <X size={18} aria-hidden />
              </button>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-muted">{project.tagline}</p>

            {project.image && (
              <img src={project.image.src} alt={project.image.alt} loading="lazy" className="mt-6 w-full rounded-xl border hairline" />
            )}

            <div className="mt-7 grid gap-7">
              <section>
                <h4 className="eyebrow mb-2">Problem</h4>
                <p className="leading-relaxed text-fg/90">{project.problem}</p>
              </section>
              {project.pipeline && project.image && (
                <section>
                  <h4 className="eyebrow mb-3">Workflow</h4>
                  <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[0.78rem]">
                    {project.pipeline.map((stage, i) => (
                      <li key={stage} className="flex items-center gap-1.5">
                        <span className="rounded-lg border hairline bg-white/[0.03] px-2.5 py-1.5 text-fg/85">{stage}</span>
                        {i < project.pipeline!.length - 1 && <span aria-hidden className="text-faint">→</span>}
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              <section>
                <h4 className="eyebrow mb-3">What I built</h4>
                <ul className="space-y-2">
                  {project.built.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-fg/90">
                      <span aria-hidden className="mt-2.5 h-1 w-3 shrink-0 bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
              </section>
              {project.engineering.length > 0 && (
                <section>
                  <h4 className="eyebrow mb-3">Engineering notes</h4>
                  <ul className="space-y-2 text-muted">
                    {project.engineering.map((b) => <li key={b} className="leading-relaxed">— {b}</li>)}
                  </ul>
                </section>
              )}
              {project.metrics && (
                <section>
                  <h4 className="eyebrow mb-3">Measured results</h4>
                  <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl border hairline bg-white/[0.02] p-3.5">
                        <dt className="text-xs text-muted">{m.label}</dt>
                        <dd className="mt-1 font-display text-2xl font-semibold tracking-tight">{m.value}</dd>
                        {m.note && <dd className="text-xs text-faint">{m.note}</dd>}
                      </div>
                    ))}
                  </dl>
                  {project.metricsSource && <p className="mt-3 text-sm leading-relaxed text-muted">{project.metricsSource}</p>}
                </section>
              )}
              {project.details?.map((d) => (
                <section key={d.title}>
                  <h4 className="eyebrow mb-3">{d.title}</h4>
                  <ul className="space-y-2 text-muted">
                    {d.points.map((b) => <li key={b} className="leading-relaxed">— {b}</li>)}
                  </ul>
                </section>
              ))}
              {project.testing && <TestBadge testing={project.testing} />}
              {project.limitations && (
                <p className="rounded-xl border hairline bg-white/[0.02] p-4 text-sm leading-relaxed text-muted">
                  <span className="font-medium text-fg">Limitations: </span>
                  {project.limitations}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
              {project.gallery && (
                <section>
                  <h4 className="eyebrow mb-3">Screenshots</h4>
                  <div className="grid gap-5">
                    {project.gallery.map((g) => (
                      <figure key={g.src}>
                        <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full rounded-xl border hairline" />
                        <figcaption className="mt-2 text-xs text-faint">{g.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6">
              <p className="font-mono text-xs text-faint">
                First commit {formatMonth(project.firstCommit)} · Updated {formatMonth(project.lastPushed)}
              </p>
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <GitHubIcon size={16} /> View repository
                </a>
              )}
            </div>
          </article>
        )}
      </dialog>
    </DetailContext.Provider>
  );
}

export function TestBadge({ testing }: { testing: NonNullable<Project['testing']> }) {
  return (
    <p className="flex items-start gap-2.5 text-sm leading-relaxed">
      {testing.executedDuringAudit ? (
        <CheckCircle2 size={17} aria-hidden className="mt-0.5 shrink-0 text-ok" />
      ) : (
        <CircleDashed size={17} aria-hidden className="mt-0.5 shrink-0 text-faint" />
      )}
      <span className={testing.executedDuringAudit ? 'text-fg/90' : 'text-muted'}>
        <span className="sr-only">{testing.executedDuringAudit ? 'Verified: ' : 'Not re-run: '}</span>
        {testing.summary}
      </span>
    </p>
  );
}
