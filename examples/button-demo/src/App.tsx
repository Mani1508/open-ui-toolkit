import { useState } from 'react';
import { Button } from '@open-ui-toolkit/react';

export default function App() {
  const [message, setMessage] = useState('Choose a button to see its interaction.');
  const snippet = [
    "import { Button } from '@open-ui-toolkit/react';",
    "import '@open-ui-toolkit/react/styles.css';",
    '',
    '<Button variant="primary" onClick={handleSave}>',
    '  Save changes',
    '</Button>',
  ].join('\n');

  return (
    <main className="demo-shell">
      <header className="demo-header">
        <span className="eyebrow">OPEN UI TOOLKIT / COMPONENTS</span>
        <h1>Button</h1>
        <p>A small, accessible button primitive for product interfaces.</p>
      </header>
      <section className="demo-panel" aria-labelledby="variants-title">
        <div>
          <h2 id="variants-title">Variants</h2>
          <p>Three visual treatments, one consistent interaction model.</p>
        </div>
        <div className="button-row">
          <Button onClick={() => setMessage('Primary button clicked.')}>Primary</Button>
          <Button variant="secondary" onClick={() => setMessage('Secondary button clicked.')}>Secondary</Button>
          <Button variant="ghost" onClick={() => setMessage('Ghost button clicked.')}>Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
        <output className="demo-output" aria-live="polite">{message}</output>
      </section>
      <section className="demo-panel" aria-labelledby="usage-title">
        <h2 id="usage-title">Usage</h2>
        <pre><code>{snippet}</code></pre>
      </section>
      <footer>Early development · MIT License</footer>
    </main>
  );
}
