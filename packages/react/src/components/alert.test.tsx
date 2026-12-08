import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Alert } from './alert.js';

afterEach(() => cleanup());

describe('Alert', () => {
  it('renders a message with the default info treatment', () => {
    render(<Alert>Profile updated.</Alert>);
    const alert = screen.getByRole('status');
    expect(alert).toHaveClass('oui-alert', 'oui-alert--info');
    expect(alert).toHaveTextContent('Profile updated.');
    expect(alert).toHaveAttribute('aria-live', 'polite');
  });

  it.each(['info', 'success', 'warning'] as const)(
    'uses a polite status role for %s messages',
    (variant) => {
      render(<Alert variant={variant}>Everything is okay.</Alert>);
      expect(screen.getByRole('status')).toHaveClass(`oui-alert--${variant}`);
    },
  );

  it('uses an assertive alert role for errors', () => {
    render(<Alert variant="error">Payment failed.</Alert>);
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
  });

  it('renders an optional title', () => {
    render(<Alert title="Saved">Your changes are ready.</Alert>);
    expect(screen.getByText('Saved')).toHaveClass('oui-alert__title');
  });

  it('supports a custom icon without exposing it to assistive technology', () => {
    render(<Alert icon={<svg data-testid="custom-icon" />}>Notice</Alert>);
    expect(screen.getByTestId('custom-icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a dismiss control only when a handler is provided', () => {
    render(<Alert>Persistent message.</Alert>);
    expect(screen.queryByRole('button', { name: 'Dismiss alert' })).not.toBeInTheDocument();
  });

  it('calls the dismiss handler', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Alert onDismiss={onDismiss}>Dismissible message.</Alert>);
    await user.click(screen.getByRole('button', { name: 'Dismiss alert' }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });

  it('allows the live-region behavior to be overridden', () => {
    render(<Alert role="status" aria-live="off" variant="error">Quiet error.</Alert>);
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'off');
  });
});
