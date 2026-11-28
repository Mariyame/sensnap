import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FinalCta } from './FinalCta';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';

describe('Landing page sections', () => {
  it('has one main heading and a call to action to the app', () => {
    render(<Hero />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Start learning' })).toHaveAttribute('href', '/learn');
  });

  it('explains the three steps in order', () => {
    render(<HowItWorks />);

    const steps = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    expect(steps).toEqual(['Bring your text', 'Select the word', 'Get the meaning that fits']);
  });

  it('ends with a link to start learning', () => {
    render(<FinalCta />);

    expect(screen.getByRole('link', { name: 'Start learning' })).toHaveAttribute('href', '/learn');
  });
});
