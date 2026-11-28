import { ArrowUp } from 'lucide-react';
import { site } from '../../content/site';
import { usePrefersReducedMotion } from '../../hooks/useEnvironment';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../ui/BrandIcons';

export default function Footer() {
  const reduced = usePrefersReducedMotion();
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.getElementById('hero-title')?.focus({ preventScroll: true });
  };
  return (
    <footer className="border-t hairline py-12">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{site.name}</p>
          <p className="text-sm text-muted">{site.role} · {site.secondary}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-11 w-11 place-items-center rounded-full border hairline text-muted hover:text-fg">
            <GitHubIcon />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-full border hairline text-muted hover:text-fg">
            <LinkedInIcon />
          </a>
          <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram profile" className="grid h-11 w-11 place-items-center rounded-full border hairline text-muted hover:text-fg">
            <InstagramIcon />
          </a>
          <button type="button" onClick={toTop} className="group ml-2 inline-flex min-h-11 items-center gap-2 rounded-full border hairline px-4 text-sm text-muted hover:text-fg">
            Back to top <ArrowUp size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
      <p className="container-x mt-10 font-mono text-xs text-faint">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
