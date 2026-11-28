import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Highlight } from './Highlight';

describe('Highlight', () => {
  it('renders a <mark> element', () => {
    render(<Highlight>pitch</Highlight>);

    expect(screen.getByText('pitch').tagName).toBe('MARK');
  });

  it('uses the marker style by default', () => {
    render(<Highlight>pitch</Highlight>);

    expect(screen.getByText('pitch')).toHaveClass('bg-highlight');
  });

  it('supports the underline style', () => {
    render(<Highlight variant="underline">your sentence</Highlight>);

    expect(screen.getByText('your sentence')).not.toHaveClass('bg-highlight');
  });
});
