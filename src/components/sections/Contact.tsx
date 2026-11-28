import type { ReactNode } from 'react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { site } from '../../content/site';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';

type Channel = { href: string; label: string; handle: string; icon: ReactNode; hint: string };

const external = (href: string) =>
  href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' as const };

export default function Contact() {
  /** Primary professional channels — large cards. */
  const primary: Channel[] = [
    { href: site.links.linkedin, label: 'LinkedIn', handle: 'in/girish-kusanuramath', icon: <LinkedInIcon size={22} />, hint: 'Best for opportunities and introductions' },
    { href: site.links.github, label: 'GitHub', handle: '@GIRISHKUSANURAMATH', icon: <GitHubIcon size={22} />, hint: 'Code, issues and project discussions' },
    ...(site.email
      ? [{ href: `mailto:${site.email}`, label: 'Email', handle: site.email, icon: <Mail size={22} aria-hidden />, hint: 'Direct contact' }]
      : []),
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent-2">08</span>
            <span aria-hidden className="h-px w-8 bg-white/15" />
            Connect
          </p>
          <h2 id="contact-title" className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            Let’s build something <span className="text-muted">you can measure.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Open to internships, research collaborations and conversations about AI/ML and backend engineering.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 md:grid-cols-2" aria-label="Professional profiles">
          {primary.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.06}>
              <a
                href={c.href}
                {...external(c.href)}
                aria-label={c.href.startsWith('mailto:') ? `Email ${c.handle}` : `${c.label} profile (opens in a new tab)`}
                className="glass group flex items-center justify-between gap-6 rounded-2xl p-6 transition-colors hover:bg-white/[0.06] sm:p-8"
              >
                <span className="flex min-w-0 items-center gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border hairline text-fg transition-colors group-hover:border-accent/50">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-2xl font-semibold tracking-tight">{c.label}</span>
                    <span className="block truncate font-mono text-xs text-muted">{c.handle}</span>
                    <span className="mt-1 block text-sm text-faint">{c.hint}</span>
                  </span>
                </span>
                <ArrowUpRight aria-hidden className="shrink-0 text-muted transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg" />
              </a>
            </Reveal>
          ))}
        </ul>

        {site.resumeUrl && (
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap items-center gap-3" data-testid="resume-downloads">
              <a href={site.resumeUrl} download type="application/pdf" className="btn btn-primary">
                <Download aria-hidden size={16} /> Download resume (PDF)
              </a>
              {site.resumeDocxUrl && (
                <a
                  href={site.resumeDocxUrl}
                  download
                  type="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="link-underline inline-flex min-h-11 items-center text-sm text-muted hover:text-fg"
                >
                  Editable Word version (.docx)
                </a>
              )}
            </div>
          </Reveal>
        )}

        {/* Secondary, personal channel — deliberately quieter than the professional cards. */}
        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col gap-4 border-t hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-faint">Outside of code</p>
            <a
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile @girish__kusanuramath (opens in a new tab)"
              className="group inline-flex min-h-11 items-center gap-3 self-start rounded-full border hairline py-2 pl-2 pr-5 text-sm text-muted transition-colors hover:bg-white/[0.04] hover:text-fg sm:self-auto"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border hairline text-fg transition-colors group-hover:border-violet/60">
                <InstagramIcon size={15} />
              </span>
              <span>
                <span className="text-fg">Instagram</span>
                <span className="ml-2 font-mono text-xs">@girish__kusanuramath</span>
              </span>
              <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
