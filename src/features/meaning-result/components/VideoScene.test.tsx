import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { VideoScene } from './VideoScene';

const scenario = {
  title: 'The cancelled trip',
  duration: '0:28',
  shots: [
    { time: '0:00', scene: 'Two friends pack.', line: 'Here we come!' },
    { time: '0:09', scene: 'A phone buzzes.', line: 'They cancelled.' },
  ],
};

describe('VideoScene', () => {
  it('starts on the first scene', () => {
    render(<VideoScene scenario={scenario} />);

    expect(screen.getByText('Scene 1 of 2 · 0:00')).toBeInTheDocument();
    expect(screen.getByText('Two friends pack.')).toBeInTheDocument();
  });

  it('shows the scene the learner picks', async () => {
    render(<VideoScene scenario={scenario} />);

    await userEvent.click(screen.getByRole('button', { name: /Scene 2/ }));

    expect(screen.getByText('Scene 2 of 2 · 0:09')).toBeInTheDocument();
    expect(screen.getByText('A phone buzzes.')).toBeInTheDocument();
  });

  it('switches between play and pause', async () => {
    render(<VideoScene scenario={scenario} />);

    await userEvent.click(screen.getByRole('button', { name: 'Play video' }));

    expect(screen.getByRole('button', { name: 'Pause video' })).toBeInTheDocument();
  });
});
