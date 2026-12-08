# Accessibility principles

Accessibility is part of the component contract.

## Expectations

- Use semantic HTML before adding custom ARIA.
- Preserve visible keyboard focus.
- Ensure interactive controls are keyboard operable.
- Provide accessible names for controls whose purpose is not clear from text.
- Do not communicate state through color alone.
- Respect reduced-motion preferences.
- Keep focus behavior predictable when overlays open and close.

## Component-specific behavior

Each interactive component should document its keyboard interactions, focus management, and any required accessible naming.

Automated checks can help find issues, but they do not replace manual keyboard and screen-reader testing.
