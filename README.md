# Open UI Toolkit

Accessible, composable React components for SaaS products and AI-assisted interfaces.

Open UI Toolkit focuses on practical interface patterns with predictable APIs, keyboard support, clear states, and adaptable theming.

> Early development: APIs may change before the first stable release.

## Current components

| Component | Status |
| --- | --- |
| Button | Implemented with primary, secondary, and ghost variants |
| Alert | Implemented with info, success, warning, and error variants |
| Badge | Planned |
| Dialog | Planned |
| Toast | Planned |
| Tooltip | Planned |

## Quick start

Requirements: Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
pnpm dev:demo
```

## Project structure

```text
packages/react/       Reusable React components
examples/button-demo/ Runnable component playground
examples/ai-assistant/ Planned AI assistant example
examples/saas-dashboard/ Planned SaaS dashboard example
docs/                 Usage and contribution guides
.github/              CI and contribution templates
```

## Use the Button

```tsx
import { Button } from '@open-ui-toolkit/react';
import '@open-ui-toolkit/react/styles.css';

export function SaveAction() {
  return <Button variant="primary" onClick={() => console.log('Saved')}>Save changes</Button>;
}
```

## Use the Alert

```tsx
import { Alert } from '@open-ui-toolkit/react';
import '@open-ui-toolkit/react/styles.css';

export function SaveNotice() {
  return (
    <Alert variant="success" title="Changes saved">
      Your settings are up to date.
    </Alert>
  );
}
```

See [Getting started](docs/getting-started.md), [Alert API](docs/alert.md), and run the [component playground](examples/button-demo/README.md).

## Accessibility

Accessibility is part of the component contract. Components should use semantic HTML, support keyboard interaction, preserve visible focus, and respect reduced-motion preferences. See [Accessibility principles](docs/accessibility.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Bug reports and focused improvements are welcome.

## License

MIT. See [LICENSE](LICENSE).
