import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { SourcePicker } from './SourcePicker';

describe('SourcePicker', () => {
  it('starts with the text box', () => {
    render(<SourcePicker />);

    expect(screen.getByRole('tab', { name: /Type or paste/ })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByLabelText('Your text')).toBeInTheDocument();
  });

  it('shows the camera when "Snap a page" is chosen', async () => {
    render(<SourcePicker />);

    await userEvent.click(screen.getByRole('tab', { name: /Snap a page/ }));

    expect(screen.getByRole('button', { name: 'Start camera' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Your text')).not.toBeInTheDocument();
  });

  it('shows the upload area when "Upload a photo" is chosen', async () => {
    render(<SourcePicker />);

    await userEvent.click(screen.getByRole('tab', { name: /Upload a photo/ }));

    expect(screen.getByText('Drop a photo or screenshot here')).toBeInTheDocument();
  });

  it('links Continue to the next step', () => {
    render(<SourcePicker />);

    expect(screen.getByRole('link', { name: 'Continue' })).toHaveAttribute(
      'href',
      '/learn/example',
    );
  });
});
