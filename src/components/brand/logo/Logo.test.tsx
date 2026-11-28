import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Logo } from './Logo';

describe('Logo', () => {
  it('shows the wordmark by default', () => {
    render(<Logo />);

    expect(screen.getByText('Sensnap')).toBeInTheDocument();
  });

  it('hides the decorative mark from screen readers when the wordmark is shown', () => {
    render(<Logo />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('gives the mark an accessible name when shown alone', () => {
    render(<Logo withWordmark={false} />);

    expect(screen.getByRole('img', { name: 'Sensnap' })).toBeInTheDocument();
  });

  it('uses the requested size', () => {
    render(<Logo withWordmark={false} size={64} />);

    expect(screen.getByRole('img')).toHaveAttribute('width', '64');
  });
});
