import { journey } from '../../content/journey';
import { projects } from '../../content/projects';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { useProjectDetail } from '../ui/ProjectDetail';

export default function Journey() {
  const { open } = useProjectDetail();
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="journey-title"
          index="05"
          eyebrow="Engineering journey"
          title={<>From internals <span className="text-muted">to intelligent systems.</span></>}
          intro="Dates come from first commits in the public repositories — they show when work was published, not when the learning began."
        />
        <ol className="relative ml-2 border-l hairline md:ml-[calc(33.333%-1px)]">
          {journey.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 0.05} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ${
                  j.upcoming ? 'border border-dashed border-accent-2 bg-ink-950' : 'bg-accent-2 shadow-[0_0_14px_var(--color-accent-2)]'
                }`}
              />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint md:absolute md:-left-[calc(50%+2rem)] md:top-1 md:w-[calc(50%-1rem)] md:text-right">
                {j.period}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:mt-0">
                {j.title}
                {j.upcoming && <span className="chip ml-3 align-middle !text-accent-2">In progress</span>}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{j.body}</p>
              {j.projects && (
                <p className="mt-4 flex flex-wrap gap-2">
                  {j.projects.map((slug) => {
                    const p = projects.find((x) => x.slug === slug && x.status === 'verified');
                    return p ? (
                      <button key={slug} type="button" onClick={() => open(slug)} className="chip min-h-8 hover:border-accent-2/50 hover:text-fg">
                        {p.name}
                      </button>
                    ) : null;
                  })}
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
