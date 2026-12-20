import React, { useEffect, useState } from 'react';
import { compareTrust, settlement } from './domain/trust';

const options = { approved: 'Approve simulation', rejected: 'Reject', 'retained hold': 'Retain hold' };
const display = value => Array.isArray(value) ? value.join(' · ') || 'None' : value;
const unavailable = { status: 'unavailable' };

function preview(report) {
  const { original, current } = settlement(report, 'local simulation');
  const changes = compareTrust(original, current);
  return { original, current, changes, state: changes.length ? 'review required' : 'approved', status: 'ready' };
}

export function Settlement({ incident, report }) {
  const locator = incident?.path?.split('/').pop();
  const [request, setRequest] = useState(null);
  const [result, setResult] = useState(null);
  const [choice, setChoice] = useState('');
  useEffect(() => {
    if (!incident) return;
    let active = true;
    const timer = setTimeout(() => { active = false; setResult(unavailable); }, 12000);
    async function load() {
      try {
        const { invoke } = await import('@forge/bridge');
        if (!active || !locator) return;
        const data = await invoke('reviewSettlement', { locator, ...request });
        if (active) setResult(data?.status === 'ready' && Array.isArray(data.changes) ? data : unavailable);
      } catch {
        if (active) setResult(unavailable);
      } finally {
        clearTimeout(timer);
      }
    }
    if (locator) void load();
    else { clearTimeout(timer); setResult(unavailable); }
    return () => { active = false; clearTimeout(timer); };
  }, [incident, locator, request]);

  function submit(payload) {
    setChoice('');
    setResult(null);
    setRequest(payload);
  }
  const data = incident ? result : preview(report);
  if (!data) return <p role="status">Checking settlement evidence and reviewer access…</p>;
  if (data.status !== 'ready') return <div>
    <p role="alert">Settlement decision unconfirmed. Refresh before relying on any approval.</p>
    <button type="button" onClick={() => submit({})}>Refresh decision</button>
  </div>;
  const { original, current, changes, state } = data;
  return <section className="settlement" aria-label="Settlement trust review">
    <p className="eyebrow">Trust drift · Synthetic settlement · {original.operation}</p>
    <h2>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
      .format(Number(original.amountCents) / 100)} USD · {state}</h2>
    <p>Meridian Pay approved settlement coordination before the incident. The historical approval is preserved. No money moves.</p>
    <div className="trust-routes">
      {['primary', 'standby'].map(route => <div key={route}>
        <strong>{route === 'primary' ? 'Primary' : 'Standby'} · {current.affected.includes(route) ? 'Potentially exposed' : 'No reported link'}</strong>
        <p>{current[route].join(' → ')}</p>
      </div>)}
    </div>
    <h3>{changes.length} material changes</h3>
    {changes.map(change => <div key={change.field} className="trust-change">
      <strong>{change.label}</strong><span>Before · {display(change.before)}</span>
      <span>Now · {display(change.after)}</span>
    </div>)}
    <p role="status">{data.canProgress ? 'Eligible in the simulation only.' : 'Settlement held.'} {data.decidedAt
      ? 'Independent decision recorded ' + data.decidedAt
      : 'The earlier approval does not cover the shared London site risk.'}</p>
    <p>Only a Jira project administrator other than the issue creator can decide. The creator represents the requester.</p>
    {!incident && <p>Read-only preview. Open a mapped Jira incident for human review.</p>}
    {incident && data.independent && !data.canReview && !data.decidedAt &&
      <p>Reviewer permission unavailable. Ask an independent project administrator to review.</p>}
    {incident && !data.independent && <p>You created this issue. An independent reviewer must decide.</p>}
    {data.canReview && <fieldset>
      <legend>Choose one decision for this context</legend>
      {Object.entries(options).map(([value, label]) => <label key={value}>
        <input type="radio" name="settlement" value={value} checked={choice === value}
          onChange={() => setChoice(value)} /> {label}
      </label>)}
      <p>Confirmation records a final decision for this context.</p>
      <button type="button" disabled={!choice} onClick={() => submit({ decision: choice, fingerprint: data.fingerprint })}>
        Confirm decision
      </button>
    </fieldset>}
    <details><summary>Review approval history and evidence</summary>
      <p>Original · {original.authorization.status} · {original.authorization.at} · synthetic</p>
      <p>Incident observed · {current.observedAt} · synthetic</p>
      <p>Application-owned demonstration policy · {current.policy} · no Confluence retrieval</p>
      <p>Evidence · {current.evidence.join(' · ')}</p>
      {data.originalHash && <><p>Original SHA-256 · {data.originalHash}</p><p>Bound review SHA-256 · {data.fingerprint}</p>
        <p>Fingerprints help detect changes. They cannot prove authenticity or prevent rewriting.</p></>}
    </details>
  </section>;
}
