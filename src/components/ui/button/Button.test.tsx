import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button, buttonVariants } from './Button';

describe('Button', () => {
  it('renders its label', () => {
    render(<Button>Start learning</Button>);

    expect(screen.getByRole('button', { name: 'Start learning' })).toBeInTheDocument();
  });

  it('is a plain button by default, so it never submits a form by accident', () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await userEvent.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );

    await userEvent.click(screen.getByRole('button'));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('applies the chosen variant', () => {
    render(<Button variant="highlight">Try it</Button>);

    expect(screen.getByRole('button')).toHaveClass('bg-highlight');
  });

  it('lets a custom class override the defaults', () => {
    render(<Button className="px-10">Wide</Button>);

    expect(screen.getByRole('button')).toHaveClass('px-10');
    expect(screen.getByRole('button')).not.toHaveClass('px-5');
  });
});

describe('buttonVariants', () => {
  it('can style a link like a button', () => {
    expect(buttonVariants({ variant: 'secondary' })).toContain('border-line-strong');
  });
});
