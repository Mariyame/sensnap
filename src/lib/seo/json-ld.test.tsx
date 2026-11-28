import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { createWebApplicationSchema, JsonLd } from './json-ld';

describe('JsonLd', () => {
  it('renders the data as a JSON-LD script', () => {
    const { container } = render(<JsonLd data={{ '@type': 'Thing', name: 'Sensnap' }} />);
    const script = container.querySelector('script[type="application/ld+json"]');

    expect(JSON.parse(script?.innerHTML ?? '')).toEqual({ '@type': 'Thing', name: 'Sensnap' });
  });

  it('escapes "<" so the script cannot be closed early', () => {
    const { container } = render(<JsonLd data={{ name: '</script>' }} />);

    expect(container.innerHTML).not.toContain('</script></script>');
  });
});

describe('createWebApplicationSchema', () => {
  it('describes an educational web application', () => {
    expect(createWebApplicationSchema()).toMatchObject({
      '@type': 'WebApplication',
      applicationCategory: 'EducationalApplication',
    });
  });
});
