# Open UI Toolkit

Accessible, composable React components for SaaS products and AI-assisted interfaces.

Open UI Toolkit is an open-source component library focused on practical interface patterns: predictable APIs, keyboard support, clear states, and theming that works across product surfaces.

> Early development: APIs may change before the first stable release.

## Goals

- Build accessible components with sensible defaults.
- Keep APIs small, composable, and easy to adopt.
- Document keyboard behavior and implementation decisions.
- Provide examples for common SaaS and AI product workflows.

## Planned components

| Component | Status |
| --- | --- |
| Button | Initial implementation |
| Alert | Planned |
| Badge | Planned |
| Dialog | Planned |
| Toast | Planned |
| Tooltip | Planned |

## Development

Requirements: Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm typecheck
pnpm build
```

## Project structure

```text
packages/ui/       Reusable React components
examples/          Product interface examples
docs/              Usage and contribution guides
.github/           CI and contribution templates
```

## Accessibility

Accessibility is a core requirement, not a follow-up task. Components should support keyboard interaction, visible focus, semantic HTML, and assistive technologies. See [Accessibility](docs/accessibility.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Bug reports and focused improvements are welcome.

## License

MIT. See [LICENSE](LICENSE).
