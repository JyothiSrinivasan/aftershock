import React, { useEffect, useState } from 'react';
import { readiness } from './domain/recovery';

const unavailable = { status: 'unavailable' };

export function Recovery({ incident, report, choice }) {
  const [data, setData] = useState(null);
  const [request, setRequest] = useState({});
  const [manual, setManual] = useState(false);
  const locator = incident?.path?.split('/').pop();
  useEffect(() => {
    if (!incident) return;
    let active = true;
    const timer = setTimeout(() => { active = false; setData(unavailable); }, 12000);
    async function load() {
      try {
        const { invoke } = await import('@forge/bridge');
        if (!active || !locator) throw new Error();
        const result = await invoke('reviewRecovery', { locator, ...request });
        if (active) setData(result?.status === 'ready' && result.rows?.length === 6 ? result : unavailable);
      } catch {
        if (active) setData(unavailable);
      } finally {
        clearTimeout(timer);
      }
    }
    void load();
    return () => { active = false; clearTimeout(timer); };
  }, [incident, locator, request]);

  function refresh(payload) {
    setData(null);
    setRequest(payload);
  }
  async function openIssue() {
    try {
      const { router } = await import('@forge/bridge');
      await router.open({ target: 'issue', issueKey: incident.key });
    } catch {
      setManual(true);
    }
  }
  const view = incident ? data : { ...readiness(report, 'missing'), status: 'ready' };
  if (!view) return <p role="status">Checking recovery evidence…</p>;
  if (view.status !== 'ready') return <section className="panel">
    <p role="alert">Recovery blocked. Current evidence could not be confirmed.</p>
    <button type="button" onClick={() => refresh({})}>Retry assessment</button>
  </section>;
  const scenario = report.scenarios.find(item => item.id === choice);
  const rows = [...view.rows, ['Independent recovery approval', view.authorized ? 'verified' : 'pending',
    'A project administrator other than the issue creator must approve after all checks pass.']];
  const actions = view.rows.filter(([, state]) => state !== 'verified');
  return <section className="panel recovery" aria-label="Recovery readiness">
    <p className="eyebrow">Recovery readiness · Synthetic exercise</p>
    <h2 role="status">{view.authorized ? 'Modeled recovery authorized' : 'Recovery blocked'}</h2>
    <p>{rows.filter(([, state]) => state === 'verified').length} of {rows.length} checks verified.
      No infrastructure action or payment is executed.</p>
    <p><strong>{scenario.title} · hypothetical</strong> · {scenario.residual.services.length} of {report.history.services.length} services
      still linked. Original potential exposure remains. Removing a path cannot verify containment or reverse exposure.</p>
    <dl>{rows.map(([name, state, detail]) => <div key={name}>
      <dt>{name} <strong data-state={state}>{state}</strong></dt><dd>{detail}</dd>
    </div>)}</dl>
    {view.canApprove && <button type="button" onClick={() => refresh({ approveFingerprint: view.fingerprint })}>
      Approve modeled recovery
    </button>}
    {view.approvedAt && <p>Approval recorded · {view.approvedAt}</p>}
    {incident ? <>
      <h3>Coordinate remediation · {incident.key}</h3>
      <p>{view.progress ? view.progress.done + ' of ' + view.progress.total + ' visible subtasks done.'
        : 'Subtask progress unavailable.'} Jira progress alone cannot clear a check.</p>
      <details><summary>Remediation handoff for Jira</summary>
        <p>Copy the open checks into a Jira comment or subtask and assign an owner. Request evidence before closing each item.</p>
        <ul>{actions.map(([name, , text]) => <li key={name}>{name} · {text}</li>)}</ul>
      </details>
      <div className="scenario-controls">
        <button type="button" onClick={openIssue}>Open {incident.key} in Jira</button>
        <button type="button" onClick={() => refresh({})}>Refresh evidence</button>
      </div>
      {manual && <p role="alert">Open {incident.key} from Jira search.</p>}
    </> : <p>Read-only preview. Open a mapped incident in Jira to coordinate remediation.</p>}
  </section>;
}
