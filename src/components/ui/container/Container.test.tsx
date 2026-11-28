import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Container } from './Container';

describe('Container', () => {
  it('renders a div with the default width', () => {
    render(<Container data-testid="box">Content</Container>);

    expect(screen.getByTestId('box').tagName).toBe('DIV');
    expect(screen.getByTestId('box')).toHaveClass('max-w-6xl');
  });

  it('can render as another element', () => {
    render(<Container as="section" aria-label="Steps" />);

    expect(screen.getByRole('region', { name: 'Steps' })).toBeInTheDocument();
  });

  it('supports the narrow and wide widths', () => {
    const { rerender } = render(<Container data-testid="box" width="narrow" />);
    expect(screen.getByTestId('box')).toHaveClass('max-w-3xl');

    rerender(<Container data-testid="box" width="wide" />);
    expect(screen.getByTestId('box')).toHaveClass('max-w-7xl');
  });
});
