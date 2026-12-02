import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { Input } from './input';

describe('Input', () => {
  it('should render an input with an associated label', () => {
    render(<Input label="Email address" type="email" />);

    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
  });

  it('should display helper text', () => {
    render(
      <Input
        label="Email address"
        helperText="Enter your registered email address."
      />,
    );

    expect(
      screen.getByText('Enter your registered email address.'),
    ).toBeInTheDocument();
  });

  it('should display an accessible validation error', () => {
    render(
      <Input
        label="Email address"
        error="Please enter a valid email address."
      />,
    );

    const input = screen.getByLabelText('Email address');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(
      'Please enter a valid email address.',
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
