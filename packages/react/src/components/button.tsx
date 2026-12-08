import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment of the button. */
  variant?: ButtonVariant;
  /** Optional content placed before the label. */
  leadingIcon?: ReactNode;
  /** Optional content placed after the label. */
  trailingIcon?: ReactNode;
}

/**
 * A semantic button with a small, typed API.
 *
 * Native button attributes are preserved, including disabled, type, and
 * accessibility attributes. Consumers should provide an explicit type when
 * the button is rendered inside a form.
 */
export function Button({
  variant = 'primary',
  leadingIcon,
  trailingIcon,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = ['oui-button', `oui-button--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} type={type} {...props}>
      {leadingIcon ? <span className="oui-button__icon" aria-hidden="true">{leadingIcon}</span> : null}
      <span>{children}</span>
      {trailingIcon ? <span className="oui-button__icon" aria-hidden="true">{trailingIcon}</span> : null}
    </button>
  );
}
