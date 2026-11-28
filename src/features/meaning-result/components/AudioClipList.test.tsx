import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { AudioClipList } from './AudioClipList';

const clips = [
  { source: 'Podcast', line: 'First line.', duration: '0:05' },
  { source: 'Radio', line: 'Second line.', duration: '0:07' },
];

describe('AudioClipList', () => {
  it('lists every clip with its line and length', () => {
    render(<AudioClipList clips={clips} />);

    expect(screen.getByText('“First line.”')).toBeInTheDocument();
    expect(screen.getByText('0:07')).toBeInTheDocument();
  });

  it('plays one clip at a time', async () => {
    render(<AudioClipList clips={clips} />);

    await userEvent.click(screen.getByRole('button', { name: 'Play clip: Podcast' }));
    await userEvent.click(screen.getByRole('button', { name: 'Play clip: Radio' }));

    expect(screen.getByRole('button', { name: 'Play clip: Podcast' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pause clip: Radio' })).toBeInTheDocument();
  });

  it('pauses the clip that is playing', async () => {
    render(<AudioClipList clips={clips} />);

    await userEvent.click(screen.getByRole('button', { name: 'Play clip: Podcast' }));
    await userEvent.click(screen.getByRole('button', { name: 'Pause clip: Podcast' }));

    expect(screen.queryByText(/Playing ·/)).not.toBeInTheDocument();
  });
});
