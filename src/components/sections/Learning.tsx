import { MAX_CERTIFICATIONS, certifications, certificationsSource, learningFocus } from '../../content/site';
import Certifications from '../ui/Certifications';
import { Reveal, SectionHeader } from '../ui/Reveal';

/**
 * Learning & development. When curated certifications are configured in
 * `content/site.ts`, a compact "Selected certifications" list leads the section;
 * while the list is empty it is not rendered at all.
 */
export default function Learning() {
  const hasCerts = certifications.length > 0;
  return (
    <section id="learning" aria-labelledby="learning-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="learning-title"
          index="07"
          eyebrow={hasCerts ? 'Certifications & learning' : 'Learning & development'}
          title={<>What I’m <span className="text-muted">learning next.</span></>}
        />
        <Certifications items={certifications} max={MAX_CERTIFICATIONS} source={certificationsSource} />
        <ul className="grid gap-px overflow-hidden rounded-2xl border hairline bg-white/[0.06] md:grid-cols-2">
          {learningFocus.map((l, i) => (
            <Reveal as="li" key={l.title} delay={(i % 2) * 0.06} className="bg-ink-950 p-7 sm:p-9">
              <h3 className="font-display text-xl font-semibold tracking-tight">{l.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{l.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
