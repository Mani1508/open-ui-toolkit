# Alert

The `Alert` component presents important feedback in the current page flow. It supports four semantic variants, an optional heading, a custom decorative icon, and an optional dismiss action.

## Import

```tsx
import { Alert } from '@open-ui-toolkit/react';
import '@open-ui-toolkit/react/styles.css';
```

## Basic usage

```tsx
<Alert>Profile updated successfully.</Alert>
```

## Variants

```tsx
<Alert variant="info" title="Heads up">A new version is available.</Alert>
<Alert variant="success" title="Changes saved">Your settings are up to date.</Alert>
<Alert variant="warning" title="Storage almost full">You have 10% storage remaining.</Alert>
<Alert variant="error" title="Payment failed">Check your payment details and try again.</Alert>
```

## Dismissible

Provide `onDismiss` to render a close button. The parent owns visibility and should remove the Alert from the page when dismissed.

```tsx
function SavedNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <Alert variant="success" onDismiss={() => setVisible(false)}>
      Your changes have been saved.
    </Alert>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `info \| success \| warning \| error` | `info` | Visual and semantic intent |
| `title` | `string` | — | Optional short heading |
| `icon` | `ReactNode` | Variant symbol | Optional decorative icon |
| `onDismiss` | `() => void` | — | Shows the dismiss control when provided |
| `dismissLabel` | `string` | `Dismiss alert` | Accessible name for the dismiss control |
| `role` | `HTML role` | Variant-dependent | Overrides the default role |
| `aria-live` | `off \| polite \| assertive` | Variant-dependent | Overrides announcement priority |

All standard `div` HTML attributes are also supported.

## Accessibility

- Info, success, and warning variants use `role="status"` and polite announcements by default.
- Error uses `role="alert"` and assertive announcements by default.
- The icon is decorative; the message text communicates the meaning.
- The dismiss control is a native button with a configurable accessible name.
- The component does not move focus when it appears or is dismissed.

Use alerts for important feedback, not routine status updates. Avoid stacking multiple assertive error alerts at once.
