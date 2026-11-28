import { projects } from '../../content/projects';
import { skillGroups } from '../../content/skills';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { useProjectDetail } from '../ui/ProjectDetail';

const nameOf = (slug: string) => projects.find((p) => p.slug === slug && p.status === 'verified')?.name;

export default function Skills() {
  const { open } = useProjectDetail();
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="04"
          eyebrow="Technical skills"
          title={<>Skills, <span className="text-muted">with receipts.</span></>}
          intro="No percentage bars. Each skill links to the public project where I used it, so you can judge the depth yourself."
        />
        <div className="grid gap-px overflow-hidden rounded-3xl border hairline bg-white/[0.06] md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={(gi % 3) * 0.06} className="bg-ink-950 p-7 sm:p-9">
              <h3 className="font-display text-xl font-semibold tracking-tight">{g.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{g.description}</p>
              <ul className="mt-6 space-y-4">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <p className="text-[0.95rem] text-fg/90">{s.name}</p>
                    <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.7rem] text-faint">
                      <span className="sr-only">Evidence:</span>
                      {s.evidence.map((slug) => {
                        const name = nameOf(slug);
                        return name ? (
                          <button key={slug} type="button" onClick={() => open(slug)} className="link-underline min-h-6 text-faint hover:text-accent-2">
                            {name}
                          </button>
                        ) : null;
                      })}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
