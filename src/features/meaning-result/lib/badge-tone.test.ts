import { describe, expect, it } from 'vitest';

import { badgeToneFor } from './badge-tone';

describe('badgeToneFor', () => {
  it('gives each type of expression its own colour', () => {
    expect(badgeToneFor('noun')).toBe('accent');
    expect(badgeToneFor('phrasal verb')).toBe('success');
    expect(badgeToneFor('idiom')).toBe('highlight');
  });
});
