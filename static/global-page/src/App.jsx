import React, { useState } from 'react';
import { useConnection } from './useConnection';
import { Investigation } from './Investigation';

const lenses = ['Cybersecurity', 'Finance', 'Trust', 'Recovery'];
const perspective = {
  Cybersecurity: 'Trace operational dependency paths and potential exposure. Reported incidents do not establish compromise.',
  Finance: 'Explainable exposure estimates separate cost from transaction value. Compare hypothetical responses after selecting an incident.',
  Trust: 'Check the source and limits of the evidence before relying on an explanation.',
  Recovery: 'Check the evidence and coordinate remediation before requesting independent approval.',
};

export function App({ standalone = false, incident }) {
  // Lens changes preserve the mounted investigation reducer and its selection,
  // scenario, comparison and highlighted path; no independent dashboard routes.
  const [workspace, setWorkspace] = useState({ lens: 'Cybersecurity' });
  const [attempt, setAttempt] = useState(0);
  const connection = useConnection(attempt, standalone);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#workspace">Skip to investigation workspace</a>
      <header className="masthead">
        <div className="brand"><span className="brand-mark" aria-hidden="true" /><div>
          <p className="wordmark">AFTER SHOCK</p><p className="brand-caption">Financial cyber resilience</p>
        </div></div>
        <span className="environment-label">{standalone ? 'Standalone local preview · Synthetic data only' : incident ? 'Jira issue · Synthetic impact model' : 'Synthetic sandbox'}</span>
      </header>
      <main id="workspace" tabIndex="-1">
        <section className="intro" aria-labelledby="atlas-title">
          <p className="eyebrow">FINANCIAL CARTOGRAPHY / CYBER INTELLIGENCE ATLAS</p>
<h1 id="atlas-title">Meridian <span>dependency review</span></h1>
          <p className="synthetic-notice">{incident ? 'Jira ' + incident.key + ' · Incident mapped to fictional Meridian data. Real impact and recovery are unknown.' : 'Demonstration organization: Meridian Global Financial Group — fictional. No live incidents or financial data are loaded.'}</p>
        </section>
        <fieldset className="lens-control"><legend>Cyber Decision Lens</legend>
              <div className="lens-options">{lenses.map((lens) => (
                <button key={lens} type="button" aria-pressed={workspace.lens === lens}
                  onClick={() => setWorkspace((current) => ({ ...current, lens }))}>{lens}</button>
              ))}</div>
            </fieldset>
            <Investigation incident={incident} lens={workspace.lens} perspective={perspective[workspace.lens]} />
        <details><summary>System status &amp; scope</summary>
            <section className="panel connection-panel" aria-labelledby="connection-title">
              <p className="eyebrow">FORGE BRIDGE / GETTEXT</p><h2 id="connection-title">Workspace connection</h2>
              {connection.status === 'offline' && <p role="status">Forge is unavailable in this preview. Open AFTER SHOCK in Jira to check the resolver.</p>}
              <div role="status" aria-live="polite" aria-atomic="true" aria-busy={connection.status === 'loading'}>
                {connection.status === 'loading' && <p className="status status-pending">Verifying resolver connection…</p>}
                {connection.status === 'connected' && <><p className="status status-verified">Resolver connection verified</p><p>The starter response was received and validated. This is not a product API or AI integration check.</p></>}
                {connection.status === 'error' && <p className="connection-error">{connection.message}</p>}
              </div>
              <button hidden={standalone} type="button" className="primary-button" disabled={connection.status === 'loading'}
                onClick={() => setAttempt((current) => current + 1)}>
                {connection.status === 'error' ? 'Retry connection' : 'Check connection again'}
              </button>
            </section>
          <p><strong>Workflow planned</strong> · Confluence evidence and authorized recovery are unavailable. Rovo requires a linked Jira investigation and site access.</p>
        </details>
      </main>
      <footer><span>AFTER SHOCK / SYNTHETIC DEPENDENCY INTELLIGENCE</span><span>Synthetic by design. Evidence before action.</span></footer>
    </div>
  );
}
