import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { SelectablePassage } from './SelectablePassage';

const segments = [
  { text: 'The deal ' },
  { text: 'fell through', meaningId: 'fell-through' },
  { text: '.' },
];

describe('SelectablePassage', () => {
  it('shows the whole text', () => {
    render(<SelectablePassage segments={segments} selectedId={null} onSelect={vi.fn()} />);

    expect(screen.getByText(/The deal/)).toBeInTheDocument();
  });

  it('makes only the expressions selectable', () => {
    render(<SelectablePassage segments={segments} selectedId={null} onSelect={vi.fn()} />);

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'fell through' })).toBeInTheDocument();
  });

  it('tells which expression was selected', async () => {
    const onSelect = vi.fn();
    render(<SelectablePassage segments={segments} selectedId={null} onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: 'fell through' }));

    expect(onSelect).toHaveBeenCalledWith('fell-through');
  });

  it('marks the selected expression as pressed', () => {
    render(
      <SelectablePassage segments={segments} selectedId="fell-through" onSelect={vi.fn()} />,
    );

    expect(screen.getByRole('button', { name: 'fell through' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
