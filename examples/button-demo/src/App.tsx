import { useState } from 'react';
import { Alert, Button } from '@open-ui-toolkit/react';

export default function App() {
  const [message, setMessage] = useState('Choose a button to see its interaction.');
  const [showDismissibleAlert, setShowDismissibleAlert] = useState(true);
  const buttonSnippet = [
    "import { Button } from '@open-ui-toolkit/react';",
    "import '@open-ui-toolkit/react/styles.css';",
    '',
    '<Button variant="primary" onClick={handleSave}>',
    '  Save changes',
    '</Button>',
  ].join('\n');
  const alertSnippet = [
    "import { Alert } from '@open-ui-toolkit/react';",
    '',
    '<Alert variant="success" title="Changes saved">',
    '  Your settings are up to date.',
    '</Alert>',
  ].join('\n');

  return (
    <main className="demo-shell">
      <header className="demo-header">
        <span className="eyebrow">OPEN UI TOOLKIT / COMPONENTS</span>
        <h1>Component playground</h1>
        <p>Accessible, composable building blocks for product interfaces.</p>
      </header>

      <section className="demo-panel" aria-labelledby="button-title">
        <div>
          <h2 id="button-title">Button</h2>
          <p>Three visual treatments, one consistent interaction model.</p>
        </div>
        <div className="button-row">
          <Button onClick={() => setMessage('Primary button clicked.')}>Primary</Button>
          <Button variant="secondary" onClick={() => setMessage('Secondary button clicked.')}>Secondary</Button>
          <Button variant="ghost" onClick={() => setMessage('Ghost button clicked.')}>Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
        <output className="demo-output" aria-live="polite">{message}</output>
        <pre><code>{buttonSnippet}</code></pre>
      </section>

      <section className="demo-panel" aria-labelledby="alert-title">
        <div>
          <h2 id="alert-title">Alert</h2>
          <p>Four semantic variants, optional headings, and an opt-in dismiss action.</p>
        </div>
        <div className="alert-stack">
          <Alert variant="info" title="Information">A new version is available for your workspace.</Alert>
          <Alert variant="success" title="Changes saved">Your settings are up to date.</Alert>
          <Alert variant="warning" title="Storage almost full">You have 10% of your storage remaining.</Alert>
          <Alert variant="error" title="Payment failed">Check your payment details and try again.</Alert>
          {showDismissibleAlert ? (
            <Alert variant="success" title="Dismissible message" onDismiss={() => setShowDismissibleAlert(false)}>
              This alert demonstrates the optional dismiss control.
            </Alert>
          ) : (
            <Button variant="secondary" onClick={() => setShowDismissibleAlert(true)}>Show dismissible alert</Button>
          )}
        </div>
        <pre><code>{alertSnippet}</code></pre>
      </section>

      <footer>Early development · MIT License</footer>
    </main>
  );
}
