import { about } from '../../content/site';
import { Reveal, SectionHeader } from '../ui/Reveal';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="about-title"
          index="01"
          eyebrow="About"
          title={<>Learning AI by building the <span className="text-muted">machinery underneath it.</span></>}
        />
        <div className="grid gap-14 md:grid-cols-12">
          <div className="space-y-6 text-[1.075rem] leading-[1.75] text-fg/85 md:col-span-7 md:col-start-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border hairline bg-white/[0.06] md:grid-cols-3">
          {about.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-ink-950 p-7 md:p-9">
              <p className="font-mono text-xs text-accent-2">0{i + 1}</p>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
