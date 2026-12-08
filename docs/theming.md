# Theming

The initial release uses CSS custom properties so consuming applications can adapt the visual language without replacing component behavior.

The library should avoid hard-coded brand colors in component logic. Prefer semantic tokens such as surface, foreground, border, accent, and focus ring.

As components are added, document each public token and provide sensible defaults. Keep contrast and visible focus requirements intact when themes are customized.
