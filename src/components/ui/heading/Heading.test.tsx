import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Heading } from './Heading';

describe('Heading', () => {
  it('renders the requested level', () => {
    render(<Heading level={2}>How it works</Heading>);

    expect(screen.getByRole('heading', { level: 2, name: 'How it works' })).toBeInTheDocument();
  });

  it('uses the display font', () => {
    render(<Heading level={1}>Sensnap</Heading>);

    expect(screen.getByRole('heading')).toHaveClass('font-display');
  });

  it('can look bigger or smaller than its level', () => {
    render(
      <Heading level={3} size="display">
        Big h3
      </Heading>,
    );

    expect(screen.getByRole('heading', { level: 3 }).className).toContain('clamp(2.5rem');
  });
});
