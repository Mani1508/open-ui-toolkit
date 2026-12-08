# Getting started

Open UI Toolkit is in early development. The package API may change before its first stable release.

## Requirements

- Node.js 20 or newer
- pnpm 9.15.0

## Install dependencies

From the repository root:

```bash
pnpm install
```

## Run the component demo

```bash
pnpm dev:demo
```

Open the local URL printed by Vite. The demo shows the Button variants, disabled state, and click feedback.

## Use the Button in a consuming app

Once the package is published, install it with:

```bash
pnpm add @open-ui-toolkit/react
```

Import the component and its stylesheet:

```tsx
import { Button } from '@open-ui-toolkit/react';
import '@open-ui-toolkit/react/styles.css';

export function SaveAction() {
  return <Button variant="primary">Save changes</Button>;
}
```

## Validate the workspace

```bash
pnpm test
pnpm typecheck
pnpm build
```
