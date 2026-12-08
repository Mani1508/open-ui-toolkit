import type { HTMLAttributes, ReactNode } from 'react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual and semantic intent of the message. */
  variant?: AlertVariant;
  /** Optional short heading announced with the message. */
  title?: string;
  /** Optional icon. Decorative by default; the message text carries meaning. */
  icon?: ReactNode;
  /** When provided, renders a dismiss button and calls this handler. */
  onDismiss?: () => void;
  /** Accessible name for the dismiss button. */
  dismissLabel?: string;
}

const defaultIcons: Record<AlertVariant, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  error: '×',
};

/**
 * A semantic message for important page-level or in-flow feedback.
 *
 * Errors use an assertive live region by default. Other variants use a
 * polite live region. Pass role and aria-live to override those defaults.
 */
export function Alert({
  variant = 'info',
  title,
  icon,
  onDismiss,
  dismissLabel = 'Dismiss alert',
  className,
  children,
  role,
  'aria-live': ariaLive,
  ...props
}: AlertProps) {
  const classes = ['oui-alert', `oui-alert--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role={role ?? (variant === 'error' ? 'alert' : 'status')}
      aria-live={ariaLive ?? (variant === 'error' ? 'assertive' : 'polite')}
      aria-atomic="true"
      {...props}
    >
      <span className="oui-alert__icon" aria-hidden="true">
        {icon ?? defaultIcons[variant]}
      </span>
      <div className="oui-alert__content">
        {title ? <div className="oui-alert__title">{title}</div> : null}
        <div className="oui-alert__message">{children}</div>
      </div>
      {onDismiss ? (
        <button
          className="oui-alert__dismiss"
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </div>
  );
}
