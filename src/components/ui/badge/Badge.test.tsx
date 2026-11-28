import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its text', () => {
    render(<Badge>idiom</Badge>);

    expect(screen.getByText('idiom')).toBeInTheDocument();
  });

  it('is neutral by default', () => {
    render(<Badge>noun</Badge>);

    expect(screen.getByText('noun')).toHaveClass('bg-sand');
  });

  it('applies the chosen tone', () => {
    render(<Badge tone="highlight">idiom</Badge>);

    expect(screen.getByText('idiom')).toHaveClass('bg-highlight-tint', 'text-highlight-ink');
  });
});
