import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/useEnvironment';

/** Fade/rise into view once. Content is fully visible with reduced motion. */
export function Reveal({ children, delay = 0, className, as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
  const reduced = usePrefersReducedMotion();
  const Comp = motion[as];
  if (reduced) return <Comp className={className}>{children}</Comp>;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

export function SectionHeader({ index, eyebrow, title, intro, id }: { index: string; eyebrow: string; title: ReactNode; intro?: ReactNode; id: string }) {
  return (
    <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent-2">{index}</span>
          <span aria-hidden className="h-px w-8 bg-white/15" />
          {eyebrow}
        </p>
      </div>
      <div className="md:col-span-8">
        <h2 id={id} className="section-title">{title}</h2>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </Reveal>
  );
}
