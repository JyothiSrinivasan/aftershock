import React, { useEffect, useState } from 'react';
import { App } from './App';
import { incidentMessage } from '../../../src/incident-messages';
import { ecosystem, novaCloudIncident } from './domain/ecosystem';

export function JiraWorkspace() {
  const [result, setResult] = useState({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    let stop;
    let generation = 0;
    const unavailable = { status: 'unavailable' };
    async function start() {
      const { view, invoke } = await import('@forge/bridge');
      if (!active) return;
      // The theme API observes subsequent changes. Theme failure grants no access.
      void Promise.resolve().then(() => view.theme.enable()).catch(() => {});
      const history = await view.createHistory();
      if (!active) return;
      async function visit({ pathname }) {
        const current = ++generation;
        if (!pathname || pathname === '/') return setResult({ status: 'sandbox' });
        const match = /^\/incident\/([1-9]\d{0,18}\.[a-f0-9]{32})\/?$/.exec(pathname);
        if (!match) return setResult({ status: 'invalid' });
        setResult({ status: 'loading' });
        try {
          const response = await invoke('analyzeIncident', { locator: match[1] });
          if (!active || current !== generation) return;
          // Avoid showing a different browser fixture alongside a server finding.
          if (response.status === 'ready' && (response.version !== ecosystem.version ||
              response.target !== novaCloudIncident.targetId || response.trace?.targetId !== response.target ||
              !Array.isArray(response.trace.exposures) || response.trace.exposures.length > ecosystem.nodes.length)) return setResult(unavailable);
          setResult(response);
        } catch {
          if (active && current === generation) setResult(unavailable);
        }
      }
      stop = history.listen(visit);
      await visit(history.location);
    }
    start().catch(() => { if (active) setResult(unavailable); });
    return () => { active = false; stop?.(); };
  }, [attempt]);
  if (result.status === 'sandbox') return <App />;
  if (result.status === 'ready') return <App key={result.path} incident={result} />;
  return <main className="app-shell">
    <h1>AFTER SHOCK · Incident intelligence</h1>
    <p role="status">{result.status === 'loading' ? 'Checking Jira context…' : incidentMessage(result.status)}</p>
    {result.status !== 'loading' && <button onClick={() => setAttempt(value => value + 1)}>Retry</button>}
  </main>;
}
