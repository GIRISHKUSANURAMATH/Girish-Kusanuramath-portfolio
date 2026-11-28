import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

const setup = () => {
  const user = userEvent.setup();
  render(<App />);
  return user;
};

describe('App', () => {
  it('renders the hero with a single h1, portrait and real profile links', () => {
    setup();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByAltText(/Portrait of Girish Kusanuramath/)).toBeInTheDocument();
    const gh = screen.getAllByRole('link', { name: /GitHub/ }).map((a) => a.getAttribute('href'));
    expect(gh).toContain('https://github.com/GIRISHKUSANURAMATH');
    const li = screen.getAllByRole('link', { name: /LinkedIn/ }).map((a) => a.getAttribute('href'));
    expect(li).toContain('https://www.linkedin.com/in/girish-kusanuramath/');
  });

  it('uses the static background when WebGL is unavailable (jsdom)', () => {
    setup();
    expect(screen.getByTestId('hero-fallback')).toBeInTheDocument();
    expect(screen.queryByTestId('hero-webgl')).not.toBeInTheDocument();
  });

  it('has no dead in-page links, placeholder hrefs or email affordances', () => {
    const { container } = render(<App />);
    for (const a of container.querySelectorAll('a[href]')) {
      const href = a.getAttribute('href')!;
      expect(href).not.toBe('#');
      expect(href).not.toMatch(/example\.|javascript:/);
      if (href.startsWith('#')) expect(container.querySelector(href), href).not.toBeNull();
      if (/^https?:/.test(href)) expect(a.getAttribute('rel')).toContain('noopener');
    }
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    // Only the public resume files may be downloadable; never the private version.
    for (const a of container.querySelectorAll('a[download]')) {
      expect(a.getAttribute('href')).toMatch(/^\/resume\/Girish_Kusanuramath_Resume\.(pdf|docx)$/);
    }
    expect(container.querySelector('a[href*="_Private" i]')).toBeNull();
  });

  it('features the threat-detection project with its repository and honest limits', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const card = container.querySelector('#project-ai-threat-detection') as HTMLElement;
    expect(card).not.toBeNull();
    expect(within(card).getAllByText(/UNSW-NB15/).length).toBeGreaterThan(0);
    const repo = within(card).getByRole('link', { name: /Repository for AI-Driven Threat Detection System/ });
    expect(repo).toHaveAttribute('href', 'https://github.com/GIRISHKUSANURAMATH/AI-Driven-Threat-Detection-System');
    expect(repo).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByTestId('in-progress-project')).toBeNull();
    expect(container.textContent).not.toMatch(/Code not yet published/);
    await user.click(within(card).getByRole('button', { name: /Full details/ }));
    const dialog = screen.getByRole('dialog', { name: 'AI-Driven Threat Detection System' });
    expect(within(dialog).getByText('27.83%')).toBeInTheDocument();
    expect(within(dialog).getByText(/provisional research model/)).toBeInTheDocument();
    expect(within(dialog).getAllByRole('img').length).toBeGreaterThanOrEqual(6);
    expect(within(dialog).queryByText(/live demo/i)).toBeNull();
  });

  it('filters the explorer by search and category, and clears filters', async () => {
    const user = setup();
    const list = screen.getByTestId('explorer-results');
    const initial = within(list).getAllByRole('listitem').length;
    await user.type(screen.getByLabelText('Search projects'), 'opacus');
    expect(within(list).getAllByRole('listitem')).toHaveLength(1);
    expect(within(list).getByText('Privora')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Clear filters/ }));
    expect(within(list).getAllByRole('listitem')).toHaveLength(initial);
    await user.click(screen.getByRole('button', { name: 'Systems from Scratch' }));
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Systems from Scratch' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('opens and closes a project detail dialog with a repository link', async () => {
    const user = setup();
    const list = screen.getByTestId('explorer-results');
    await user.click(within(list).getByRole('button', { name: /PyDB/ }));
    const dialog = await screen.findByRole('dialog', { hidden: true });
    expect(within(dialog).getByRole('heading', { name: 'PyDB' })).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /View repository/ })).toHaveAttribute(
      'href',
      'https://github.com/GIRISHKUSANURAMATH/PyDB-Database-From-Scratch',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Close project details' }));
    expect(within(dialog).queryByRole('heading', { name: 'PyDB' })).toBeNull();
  });

  it('toggles the mobile menu with correct ARIA state and closes on Escape', async () => {
    const user = setup();
    const btn = screen.getByRole('button', { name: 'Open menu' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await user.click(btn);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('links Instagram in Connect and footer with safe new-tab attributes', () => {
    setup();
    const ig = screen.getAllByRole('link', { name: /Instagram/ });
    expect(ig).toHaveLength(2);
    for (const a of ig) {
      expect(a).toHaveAttribute('href', 'https://www.instagram.com/girish__kusanuramath/');
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toMatch(/noopener/);
      expect(a.getAttribute('rel')).toMatch(/noreferrer/);
    }
  });

  it('renders the curated certifications with honest kinds and no invented verify links', () => {
    setup();
    const block = screen.getByTestId('selected-certifications');
    const items = within(block).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(within(block).queryByText(/Professional certification/)).toBeNull();
    expect(within(block).queryByRole('link', { name: /^Verify/ })).toBeNull();
    expect(within(block).getByRole('link', { name: 'Listed on LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/girish-kusanuramath/details/certifications/',
    );
  });

  it('offers the public resume in the hero and Connect section', () => {
    const { container } = render(<App />);
    const pdfLinks = container.querySelectorAll('a[href="/resume/Girish_Kusanuramath_Resume.pdf"][download]');
    expect(pdfLinks.length).toBe(2); // hero + Connect
    const downloads = screen.getByTestId('resume-downloads');
    expect(within(downloads).getByRole('link', { name: /Editable Word version/ })).toHaveAttribute(
      'href',
      '/resume/Girish_Kusanuramath_Resume.docx',
    );
  });

  it('shows university and years for education, without college name or CGPA', () => {
    render(<App />);
    expect(screen.getAllByText('Visvesvaraya Technological University (VTU)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('2024–2028 (Expected)').length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/CGPA|7\.89|SKSVMACET/i);
  });

  it('gives repository links a clean accessible name', () => {
    render(<App />);
    const repoLinks = screen.getAllByRole('link', { name: /^Repository for / });
    expect(repoLinks.length).toBeGreaterThan(0);
    for (const a of repoLinks) expect(a.getAttribute('aria-label')).not.toMatch(/\s{2}/);
  });

  it('renders the dynamic copyright year', () => {
    setup();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Girish Kusanuramath`))).toBeInTheDocument();
  });
});
