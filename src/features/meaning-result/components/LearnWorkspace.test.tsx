import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { demoStory } from '../data/demo-story';
import { LearnWorkspace } from './LearnWorkspace';

describe('LearnWorkspace', () => {
  it('opens on the first expression of the story', () => {
    render(<LearnWorkspace story={demoStory} />);

    expect(screen.getByRole('heading', { level: 2, name: 'pitch' })).toBeInTheDocument();
  });

  it('shows the meaning of the expression the learner selects', async () => {
    render(<LearnWorkspace story={demoStory} />);

    await userEvent.click(screen.getByRole('button', { name: 'fell through' }));

    expect(screen.getByRole('heading', { level: 2, name: 'fell through' })).toBeInTheDocument();
    expect(
      screen.getByText('Failed to happen; was cancelled before it was completed.'),
    ).toBeInTheDocument();
  });

  it('saves and unsaves an expression', async () => {
    render(<LearnWorkspace story={demoStory} />);
    const saveButton = screen.getByRole('button', { name: 'Save' });

    await userEvent.click(saveButton);
    expect(screen.getByRole('button', { name: 'Saved' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Saved' }));
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('stops the audio when another expression is selected', async () => {
    render(<LearnWorkspace story={demoStory} />);

    await userEvent.click(screen.getByRole('button', { name: 'Play clip: Phone call · Work' }));
    await userEvent.click(screen.getByRole('button', { name: 'keep her chin up' }));

    expect(screen.queryByText(/Playing ·/)).not.toBeInTheDocument();
  });
});
