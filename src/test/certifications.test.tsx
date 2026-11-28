import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Certifications from '../components/ui/Certifications';
import type { Certification } from '../content/types';

/** Test fixtures only — clearly fake, never imported by the site. */
const fixture: Certification[] = [
  { name: 'Fixture Course A', issuer: 'Issuer One', kind: 'Course completion', issued: 'Jan 2026', credentialId: 'ABC-123', credentialUrl: 'https://verify.test/a' },
  { name: 'Fixture Cert B', issuer: 'Issuer Two', kind: 'Professional certification', issued: 'Feb 2026' },
  { name: 'C', issuer: 'I3', kind: 'Specialization', issued: 'Mar 2026' },
];

describe('Certifications', () => {
  it('renders nothing for an empty list', () => {
    const { container } = render(<Certifications items={[]} max={5} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('labels kind, issuer, date and credential ID, and links only real verification URLs', () => {
    render(<Certifications items={fixture} max={5} />);
    const items = within(screen.getByTestId('selected-certifications')).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(within(items[0]).getByText('Course completion')).toBeInTheDocument();
    expect(within(items[0]).getByText(/Credential ID ABC-123/)).toBeInTheDocument();
    const verify = within(items[0]).getByRole('link', { name: /Verify Fixture Course A/ });
    expect(verify).toHaveAttribute('href', 'https://verify.test/a');
    expect(verify).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(items[1]).queryByRole('link')).toBeNull();
  });

  it('caps the list at the configured maximum', () => {
    render(<Certifications items={fixture} max={2} />);
    expect(within(screen.getByTestId('selected-certifications')).getAllByRole('listitem')).toHaveLength(2);
  });
});
