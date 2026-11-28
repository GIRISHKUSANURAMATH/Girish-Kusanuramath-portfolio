import { ArrowUpRight, Award } from 'lucide-react';
import type { Certification } from '../../content/types';
import { Reveal } from './Reveal';

/**
 * Compact "Selected Certifications" list. Renders nothing for an empty list, so an
 * unverified section can never appear. Verification links are shown only when a real
 * credential URL is configured.
 */
export default function Certifications({
  items,
  max,
  source,
}: {
  items: Certification[];
  max: number;
  source?: { label: string; url: string };
}) {
  const shown = items.slice(0, max);
  if (shown.length === 0) return null;
  return (
    <div className="mb-16" data-testid="selected-certifications">
      <h3 className="eyebrow mb-6 flex items-center gap-3">
        <Award size={14} aria-hidden className="text-accent-2" />
        Selected certifications
      </h3>
      <ol className="grid gap-px overflow-hidden rounded-2xl border hairline bg-white/[0.06]">
        {shown.map((c, i) => (
          <Reveal
            as="li"
            key={`${c.issuer}-${c.name}`}
            delay={i * 0.05}
            className="group grid gap-4 bg-ink-950 p-6 transition-colors hover:bg-ink-900 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-6 sm:p-8"
          >
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl border hairline bg-white/[0.03]">
              {c.issuerLogo ? (
                <img src={c.issuerLogo} alt="" width={32} height={32} loading="lazy" className="h-8 w-8 object-contain" />
              ) : (
                <span aria-hidden className="font-display text-lg font-semibold text-muted">{c.issuer.charAt(0)}</span>
              )}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-2">{c.kind}</p>
              <p className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight">{c.name}</p>
              <p className="mt-1 text-sm text-muted">
                {c.issuer} <span aria-hidden>·</span> <span className="sr-only">issued </span>{c.issued}
                {c.credentialId && (
                  <span className="block break-all font-mono text-xs text-faint sm:inline sm:before:content-['_·_']">
                    Credential ID {c.credentialId}
                  </span>
                )}
              </p>
            </div>
            {c.credentialUrl ? (
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${c.name} (${c.issuer}), opens in a new tab`}
                className="inline-flex min-h-11 items-center gap-1.5 justify-self-start rounded-full border hairline px-4 text-sm text-muted transition-colors hover:text-fg sm:justify-self-end"
              >
                Verify <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : null}
          </Reveal>
        ))}
      </ol>
      {source && (
        <p className="mt-4 text-sm text-faint">
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-muted">
            {source.label}
          </a>
          {' '}— issuer and date as shown on each record.
        </p>
      )}
    </div>
  );
}
