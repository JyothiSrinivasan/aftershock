import React, { useState } from 'react';
import { graph } from './domain/workspace';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = cents => dollars.format(Number(cents) / 100);
const name = id => graph.nodes.get(id).name;
const route = path => path.map(name).join(' → ');
const explanation = {
  monitor: 'Keep current routes. Verify the provider report and service health before waiting longer.',
  full: 'Disconnect all modeled links to the London site. Verify continuity plans for every interrupted service.',
  selective: 'Disconnect only the London links shared by primary and standby providers. Check remaining dependencies before narrowing containment.',
  standby: 'Blocked · No switch is modeled. This prices an unsuccessful attempt. Confirm independent infrastructure and test recovery readiness first.',
};

export function Finance({ report }) {
  const [choice, setChoice] = useState('monitor');
  if (!report) return <p role="status">Financial comparison unavailable. Verify the model and service assumptions.</p>;
  const { scenarios, history, shared, contract, services } = report;
  const selected = scenarios.find(item => item.id === choice);
  const { cost, minutes, residual } = selected;
  const maximum = Math.max(1, ...scenarios.map(item => Number(item.cost.total)));
  return <section className="panel finance" aria-labelledby="finance-title">
    <p className="eyebrow">Parallel Realities · Synthetic USD · {report.horizonHours} hours from report</p>
    <h2 id="finance-title">What could each response cost?</h2>
    <p>Compare assumed downtime and cost. These scenarios do not change the incident or execute a response.</p>
    <div className="strategies" role="group" aria-label="Compare hypothetical responses">
      {scenarios.map(item => <button type="button" key={item.id} aria-pressed={choice === item.id}
        onClick={() => setChoice(item.id)}>
        <span>{item.title}{item.blocked && ' · Blocked'}</span>
        <strong>{money(item.cost.total)}</strong>
        <span aria-hidden="true" className="price-track"><span style={{ width: (100 * Number(item.cost.total) / maximum) + '%' }} /></span>
        <small>{item.minutes} min downtime · {item.residual.services.length} service{item.residual.services.length === 1 ? '' : 's'} still linked</small>
      </button>)}
    </div>
    <div className="finance-summary" role="status" aria-atomic="true">
      <div><h3>{selected.title}</h3>
        <p>{explanation[choice]}</p>
        <p><strong>{residual.applications.length} application{residual.applications.length === 1 ? '' : 's'} · {residual.services.length} service{residual.services.length === 1 ? '' : 's'}</strong> still have a modeled path to London.</p>
        {residual.services.length > 0 && <p>Still linked · {residual.services.map(item => name(item.id)).join(', ')}</p>}
        <p>Previously exposed in the model: {history.applications.length} applications and {history.services.length} services. Removing a path cannot undo earlier exposure or verify recovery.</p>
      </div>
      <dl>
        <dt>Revenue loss per hour</dt><dd>{money(cost.hourly)}</dd>
        <dt>Revenue lost over {minutes} min</dt><dd>{money(cost.revenue)}</dd>
        <dt>Recovery expenses</dt><dd>{money(cost.recovery)}</dd>
        <dt>SLA penalty</dt><dd>{money(cost.sla)}</dd>
        <dt>Estimated cost</dt><dd><strong>{money(cost.total)}</strong></dd>
        <dt>Potentially disrupted transactions<br /><small>Excluded from cost</small></dt><dd>{money(cost.disrupted)}</dd>
      </dl>
    </div>
    {shared.map(site => <p className="risk" key={site.name}>
      {site.name} depends on NovaCloud London ({site.id}) through both {name(site.primaryPath[1])} and {name(site.backupPath[1])}. The backup could fail with the primary.
    </p>)}
    <details><summary>How the estimate works</summary>
      <p>{report.model} · All originally exposed services are assumed interrupted for the same {minutes} minutes, including during containment. Durations and rates are invented planning inputs, independent of path counts.</p>
      <ul>{services.map(rate => <li key={rate.id}>{name(rate.id)} · {money(rate.revenueRate)}/hour × {rate.lossBps / 100}% lost · {money(rate.transactionRate)}/hour scheduled</li>)}</ul>
      <p>Multiply each lost hourly share by minutes ÷ 60 and round to cents per service. Revenue streams are assumed distinct. Count payment volume once at settlement. It may be delayed without being lost.</p>
      <p>One team: {selected.responseHours} hours × {money(contract.hourlyLabor)} plus {money(selected.fixed)} fixed. One service agreement: above {contract.graceMinutes} minutes, charge {money(contract.penalty)} capped at {money(contract.cap)}. Add revenue loss, recovery and penalty only.</p>
    </details>
    <details><summary>Compare dependency paths</summary>
      <h3>Before response</h3>
      {history.services.map(item => <p key={item.id}>{route(item.path)}</p>)}
      <h3>Remaining paths · {selected.title}</h3>
      {residual.services.map(item => <p key={item.id}>{route(item.path)}</p>)}
      {!residual.services.length && <p>No modeled service path remains. Actual safety is unknown.</p>}
      {shared.map(site => <p key={site.name}>Primary · {route(site.primaryPath)}<br />Standby · {route(site.backupPath)}</p>)}
    </details>
  </section>;
}
