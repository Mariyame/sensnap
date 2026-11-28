import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2');
  });

  it('ignores falsy values', () => {
    expect(cn('px-4', false, null, undefined, '')).toBe('px-4');
  });

  it('keeps the last conflicting Tailwind class', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6');
  });
});
