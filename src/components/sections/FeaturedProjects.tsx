import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { featuredProjects, inProgressRepoUrl, repoUrl, upcomingProjects } from '../../content/projects';
import type { Project } from '../../content/types';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { TestBadge, useProjectDetail } from '../ui/ProjectDetail';
import { GitHubIcon } from '../ui/BrandIcons';

const COUNT_WORDS: Record<number, string> = { 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };

function Pipeline({ stages, name }: { stages: string[]; name: string }) {
  return (
    <figure className="relative flex h-full min-h-[300px] flex-col justify-center overflow-hidden rounded-2xl border hairline bg-[radial-gradient(120%_90%_at_0%_0%,#141b2c,#0a0c11_65%)] p-7 sm:p-10">
      <div aria-hidden className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:28px_28px]" />
      <figcaption className="eyebrow relative mb-6">{name} · data flow</figcaption>
      <ol className="relative space-y-2.5">
        {stages.map((s, i) => (
          <li key={s} className="flex items-center gap-4">
            <span className="w-6 text-right font-mono text-[0.7rem] text-faint">{String(i + 1).padStart(2, '0')}</span>
            <span
              className={`rounded-lg border px-3.5 py-2 font-mono text-[0.8rem] ${
                i === stages.length - 1 ? 'border-accent-2/40 bg-accent-2/[0.07] text-accent-2' : 'hairline bg-white/[0.03] text-fg/85'
              }`}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Visual({ project }: { project: Project }) {
  if (project.image)
    return (
      <div className="group/vis relative overflow-hidden rounded-2xl border hairline bg-ink-900 shadow-[0_40px_120px_-40px_rgba(107,147,255,0.35)]">
        <div className="flex items-center gap-1.5 border-b hairline px-4 py-3" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
          width={1200}
          height={750}
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover/vis:scale-[1.03]"
        />
      </div>
    );
  if (project.pipeline) return <Pipeline stages={project.pipeline} name={project.name} />;
  return null;
}

function FeaturedItem({ project, index }: { project: Project; index: number }) {
  const { open } = useProjectDetail();
  const url = repoUrl(project);
  const flip = index % 2 === 1;
  return (
    <article id={`project-${project.slug}`} aria-labelledby={`fp-${project.slug}`} className="grid items-center gap-10 border-t hairline py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Visual project={project} />
      </Reveal>
      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-accent-2">{String(index + 1).padStart(2, '0')}</span>
          <span className="eyebrow">{project.category}</span>
          {project.release && <span className="chip !py-0.5 font-mono text-[0.7rem]">{project.release}</span>}
        </div>
        <h3 id={`fp-${project.slug}`} className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1] tracking-[-0.03em]">
          {project.name}
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-fg/85">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
        <ul className="mt-6 space-y-2">
          {project.built.slice(0, 3).map((b) => (
            <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/80">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
              {b}
            </li>
          ))}
        </ul>
        {project.testing && <div className="mt-6"><TestBadge testing={project.testing} /></div>}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 7).map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-ghost" onClick={() => open(project.slug)}>
            <Maximize2 size={15} aria-hidden /> Full details<span className="sr-only"> for {project.name}</span>
          </button>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Repository for ${project.name} (opens GitHub)`}
              className="btn btn-primary"
            >
              <GitHubIcon size={16} /> Repository <ArrowUpRight size={15} aria-hidden />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

/**
 * An unpublished project: clearly labelled IN PROGRESS with a "Code not yet published" notice,
 * no metrics. Its repository link is labelled as in progress so it never reads as finished work.
 */
function InProgressItem({ project }: { project: Project }) {
  const url = inProgressRepoUrl(project);
  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      data-testid="in-progress-project"
      className="mt-16 rounded-2xl border border-dashed border-white/15 p-6 sm:p-8"
    >
      <Reveal>
      <p className="flex flex-wrap items-center gap-3">
        <span className="chip !border-accent-2/50 !text-accent-2 font-mono uppercase tracking-[0.18em]">In progress</span>
        <span className="text-sm text-faint">Code not yet published</span>
      </p>
      <h3 id={`${project.slug}-title`} className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        {project.name}
      </h3>
      <p className="mt-3 max-w-3xl text-muted">{project.tagline}</p>
      {project.built.length > 0 && (
        <ul className="mt-5 max-w-3xl space-y-2 text-sm leading-relaxed text-muted">
          {project.built.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
              {b}
            </li>
          ))}
        </ul>
      )}
      {project.stack.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
      )}
      {project.limitations && <p className="mt-5 text-sm text-faint">{project.limitations}</p>}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Repository for ${project.name}, in progress, code not yet published (opens GitHub)`}
          className="btn btn-ghost mt-6"
        >
          <GitHubIcon size={16} /> Repository (in progress) <ArrowUpRight size={15} aria-hidden />
        </a>
      )}
      </Reveal>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="work-title"
          index="02"
          eyebrow="Selected work"
          title={<>{COUNT_WORDS[featuredProjects.length] ?? featuredProjects.length} projects, <span className="text-muted">chosen for depth.</span></>}
          intro="Selected from my public, original repositories after reading the code. Test results marked with a check were re-run during the audit; everything else is described exactly as the repository documents it."
        />
        <div>
          {featuredProjects.map((p, i) => <FeaturedItem key={p.slug} project={p} index={i} />)}
        </div>
        {upcomingProjects.map((p) => <InProgressItem key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
