import React, { useState } from 'react';
import { useConnection } from './useConnection';

const lenses = ['Cybersecurity', 'Finance', 'Trust', 'Recovery'];
const perspective = {
  Cybersecurity: 'Dependency paths, incident confidence and supporting evidence will share this investigation context.',
  Finance: 'Explainable exposure estimates will separate potential loss from disrupted transaction value.',
  Trust: 'Material changes will flag prior approvals for reassessment without rewriting their history.',
  Recovery: 'Recovery eligibility will remain separate from independent human authorization.',
};
const stages = ['Discover', 'Trace', 'Investigate', 'Assess', 'Simulate', 'Authorize', 'Recover'];

export function App() {
  // One workspace context, not independent routes/dashboards. Incident/entity
  // selection and versioned snapshots will extend this state in later milestones.
  const [workspace, setWorkspace] = useState({ lens: 'Cybersecurity', incidentId: null });
  const [attempt, setAttempt] = useState(0);
  const connection = useConnection(attempt);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#workspace">Skip to investigation workspace</a>
      <header className="masthead">
        <div className="brand"><span className="brand-mark" aria-hidden="true">A/</span><div>
          <p className="wordmark">AFTERSHOCK</p><p className="brand-caption">Financial cyber resilience</p>
        </div></div>
        <span className="environment-label">Milestone 1 · Foundation</span>
      </header>
      <main id="workspace" tabIndex="-1">
        <section className="intro" aria-labelledby="atlas-title">
          <p className="eyebrow">FINANCIAL CARTOGRAPHY / CYBER INTELLIGENCE ATLAS</p>
          <h1 id="atlas-title">See the dependency.<br /><span>Understand the aftershock.</span></h1>
          <p className="lede">Third-party cyber risk intelligence and operational resilience for global finance.</p>
          <p className="synthetic-notice">Demonstration organization: Meridian Global Financial Group — fictional. No live incidents or financial data are loaded.</p>
        </section>
        <div className="workspace-grid">
          <section className="intelligence-surface" aria-labelledby="canvas-title">
            <div className="panel-heading"><div><p className="eyebrow">INVESTIGATION WORKSPACE</p>
              <h2 id="canvas-title">A connected view of resilience</h2></div><span className="status status-unknown">No investigation selected</span></div>
            <fieldset className="lens-control"><legend>Cyber Decision Lens</legend>
              <div className="lens-options">{lenses.map((lens) => (
                <button key={lens} type="button" aria-pressed={workspace.lens === lens}
                  onClick={() => setWorkspace((current) => ({ ...current, lens }))}>{lens}</button>
              ))}</div>
            </fieldset>
            <div className="canvas-empty">
              <span className="coordinate" aria-hidden="true">ATLAS / EMPTY STATE</span>
              <div className="empty-content"><span className="map-symbol" aria-hidden="true">⌖</span>
                <h3>Your investigation starts with evidence.</h3>
                <p>No dependency model or incident is loaded in this foundation release.</p>
                <p className="lens-description" role="status">{perspective[workspace.lens]}</p>
              </div>
              <span className="canvas-caption">Data-driven visual intelligence · planned</span>
            </div>
            <div className="representation-note"><h3>One model. Complementary views.</h3>
              <p>Financial Cyber Digital Twin · Global Cyber Constellation · Cyber Intelligence Atlas · Parallel Realities Simulator</p>
              <small>Planned representations of shared investigation state, not separate applications.</small>
            </div>
          </section>
          <aside className="context-column" aria-label="Connection and implementation status">
            <section className="panel connection-panel" aria-labelledby="connection-title">
              <p className="eyebrow">FORGE BRIDGE / GETTEXT</p><h2 id="connection-title">Workspace connection</h2>
              <div role="status" aria-live="polite" aria-atomic="true" aria-busy={connection.status === 'loading'}>
                {connection.status === 'loading' && <p className="status status-pending">Verifying resolver connection…</p>}
                {connection.status === 'connected' && <><p className="status status-verified">Resolver connection verified</p><p>The starter response was received and validated. This is not a product API or AI integration check.</p></>}
                {connection.status === 'error' && <p className="connection-error">{connection.message}</p>}
              </div>
              <button type="button" className="primary-button" disabled={connection.status === 'loading'}
                onClick={() => setAttempt((current) => current + 1)}>
                {connection.status === 'error' ? 'Retry connection' : 'Check connection again'}
              </button>
            </section>
            <section className="panel evidence-panel" aria-labelledby="evidence-title">
              <p className="eyebrow">EVIDENCE & DECISIONS</p><h2 id="evidence-title">Nothing inferred. Nothing authorized.</h2>
              <p>Evidence, financial estimates, Rovo investigation and recovery controls are not implemented in this milestone.</p>
              <p className="principle">AI reasons.<br />Deterministic policies enforce.<br />Humans authorize.</p>
            </section>
          </aside>
        </div>
        <section className="timeline panel" aria-labelledby="timeline-title">
          <div className="panel-heading"><h2 id="timeline-title">Investigation continuity</h2><span className="status status-unknown">Workflow planned</span></div>
          <ol className="stage-list">{stages.map((stage, index) => <li key={stage}><span className="stage-index">0{index + 1}</span>{stage}</li>)}</ol>
          <p>No recorded state changes. This is a workflow guide, not an incident replay.</p>
        </section>
      </main>
      <footer><span>AFTERSHOCK / FOUNDATION 0.1</span><span>Synthetic by design. Evidence before action.</span></footer>
    </div>
  );
}
