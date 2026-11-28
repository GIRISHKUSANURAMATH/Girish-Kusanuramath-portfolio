import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '../../content/site';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'explorer', label: 'Explorer' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Connect' },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: Escape closes, focus moves into the panel, body scroll locks.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-500 ${
        scrolled || open ? 'border-b hairline bg-ink-950/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-[0.95rem] font-semibold tracking-tight">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg border hairline bg-white/[0.04] font-mono text-[0.7rem] text-accent-2">
            GK
          </span>
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === item.id ? 'bg-white/[0.07] text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 lg:flex">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-white/[0.06] hover:text-fg">
            <GitHubIcon />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-white/[0.06] hover:text-fg">
            <LinkedInIcon />
          </a>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border hairline lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto border-t hairline bg-ink-950 lg:hidden"
      >
        <ul className="container-x flex flex-col py-6">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.id} className="border-b hairline">
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-5 font-display text-3xl font-semibold tracking-tight"
              >
                {item.label}
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x flex gap-3 pb-10">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
            <GitHubIcon size={16} /> GitHub
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
            <LinkedInIcon size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}
