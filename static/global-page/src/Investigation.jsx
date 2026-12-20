import React, { useMemo, useReducer, useState } from 'react';
import { Investigator } from './Investigator';
import { Recovery } from './Recovery';
import { Settlement } from './Settlement';
import { Finance } from './Finance';
import { simulate } from './domain/realities';
import { compareBackups } from './domain/graph';
import { DependencyMap, displayName } from './DependencyMap';
import { ecosystem } from './domain/ecosystem';
import { graph, initialInvestigation, investigationReducer, deriveInvestigation, compareIncidentRoutes, statusLabels } from './domain/workspace';

const names = (path) => path.map((id) => graph.nodes.get(id).name).join(' → ');
const groups = [['organization', 'Organization'], ['division', 'Financial divisions'], ['vendor', 'Technology vendors'], ['application', 'Critical applications'], ['service', 'Business services'], ['capability', 'Provider capabilities'], ['infrastructure', 'Infrastructure']];

export function Investigation({ lens, perspective, incident }) {
  const [choice, setChoice] = useState('monitor');
  const [state, dispatch] = useReducer(investigationReducer, initialInvestigation, initial =>
    incident ? investigationReducer(initial, { type: 'simulate' }) : initial);
  const model = deriveInvestigation(state, incident?.trace);
  // A linked Jira investigation must never fall back to the local demo.
  const report = useMemo(() => incident ? incident.finance : state.incident ? simulate() : null,
    [incident, state.incident]);
  const select = (id) => dispatch({ type: 'select', id });
  const relationships = model.selected ? graph.edges.filter((edge) => edge.from === model.selected.id || edge.to === model.selected.id) : [];
  const highlight = (path) => dispatch({ type: 'highlight', path });
  const affected = new Map((model.trace?.exposures || []).map((item) => [item.id, item]));
  // Read-only comparisons surface shared sites before any route is expanded.
  const application = model.selected?.type === 'application';
  const comparison = application && (model.backup || compareBackups(graph, state.selectedId));
  const shared = incident
    ? model.applications.filter(item => incident.shared.includes(graph.nodes.get(item.id).name))
    : compareIncidentRoutes(model.applications).filter(item => item.comparison.comparison === 'shared');
  const inspect = item => { select(item.id); highlight(item.path); };
  return (
    <section className="investigation" aria-label="Synthetic dependency investigation">
      <div className="report panel">
        <div><p className="eyebrow">01 / What happened?</p>
          <h2 role="status">{state.incident ? state.incident.label : 'No investigation selected'}</h2>
          <p>{state.incident ? 'Reported incident at one London site. Compromise remains unconfirmed.' : 'Explore the model or simulate a report at a London cloud site.'}</p>
        </div>
      {incident && <Investigator key={[incident.key, lens, state.selectedId, choice].join('/')}
        issueKey={incident.key} lens={lens} entity={model.selected?.name}
        response={report?.scenarios.find(item => item.id === choice)?.title} />}
      {!incident && <div className="scenario-controls">
        <button type="button" className="primary-button" onClick={() => dispatch({ type: 'simulate' })}>Simulate NovaCloud incident</button>
        <button type="button" onClick={() => { setChoice('monitor'); dispatch({ type: 'reset' }); }}>Reset synthetic investigation</button>
      </div>}
      </div>
      {state.incident && lens === 'Recovery' && (report
        ? <Recovery incident={incident} report={report} choice={choice} />
        : <p role="alert">Recovery blocked. Missing investigation data.</p>)}
      {state.incident && lens === 'Trust' && <section className="panel">
        {report && <Settlement incident={incident} report={report} />}
        <h2>What can we verify?</h2>
        <p>{incident ? 'Jira access and incident mapping checked when opened.' : 'Synthetic simulation only. No Jira evidence checked.'} Confluence evidence unavailable. Recovery unverified.</p>
        <details><summary>Inspect evidence limits</summary>
          <p>Fixture {ecosystem.version} · Site {state.incident.targetId} · {shared.length} applications with shared infrastructure.</p>
          <p>Dependency paths show potential exposure. Estimates exclude transaction value. Check AI explanations against these paths and assumptions before acting.</p>
        </details>
      </section>}
      {state.incident && <div hidden={lens !== 'Finance'}><Finance report={report} choice={choice} setChoice={setChoice} /></div>}
      {state.incident && lens === 'Finance' && <h2 className="baseline-heading">Original investigation · Before response</h2>}
      <div className="review">
      <div className="panel">
        <p className="eyebrow">02 / Incident-wide potential exposure</p>
        <h2>What could be affected?</h2>
        {state.incident ? <>
          <div className="counts"><strong>{incident?.applications.length ?? model.applications.length} applications</strong><strong>{incident?.services.length ?? model.serviceCount} business services</strong></div>
          {model.applications.map(item => <button className="route" key={item.id} aria-pressed={state.selectedId === item.id} onClick={() => inspect(item)}>
            Trace {graph.nodes.get(item.id).name}
            <small aria-hidden="true">{model.providerDirect.includes(item) ? 'Via primary provider' : 'Via ' + graph.nodes.get(item.path[1]).name}</small>
          </button>)}
          {shared.map(item => <button key={item.id} className="risk" onClick={() => inspect(item)}>Standby risk · {graph.nodes.get(item.id).name} shares infrastructure across both routes</button>)}
        {model.trace.truncated && <p role="alert">Traversal budget reached. Results are incomplete.</p>}
          <details><summary>Services and exposure evidence</summary>
            {[...affected.values()].filter(item => graph.nodes.get(item.id).type === 'service').map(item => <button key={item.id} onClick={() => inspect(item)}>{graph.nodes.get(item.id).name}</button>)}
            <p>Reported incident · {state.incident.targetId} only</p>
            <p>Application routes for {model.serviceCount} business services · {model.providerDirect.length} via primary provider · {model.applications.length - model.providerDirect.length} via another application</p>
        <details><summary>Direct and indirect graph hops</summary><p>{model.trace.exposures.filter((item) => item.kind === 'direct').length} one-hop dependent nodes; {model.trace.exposures.filter((item) => item.kind === 'indirect').length} multi-hop dependent nodes. Application/provider counts above use the application’s primary capability relationship, not the one-hop definition.</p></details>
          </details>
        </> : <p>Run the simulation to identify applications and services that rely on the reported site.</p>}
      <label className="entity-label" htmlFor="entity-select">Inspect entity</label>
      <select id="entity-select" value={state.selectedId || ''} onChange={(event) => select(event.target.value)}>
        <option value="" disabled>Select a synthetic entity</option>
        {groups.map(([type, label]) => <optgroup key={type} label={label}>{ecosystem.nodes.filter((node) => node.type === type).map((node) => <option key={node.id} value={node.id}>{displayName(node)}</option>)}</optgroup>)}
      </select>
        <p className="lens-description">{lens} · {perspective}</p>
      </div>
      <div className="panel focus">
        <p className="eyebrow">Selected entity</p>
        {model.selected ? <>
        <h3 id="selected-entity-title">{displayName(model.selected)}</h3>
        <p role="status" className={`entity-status ${model.status}`}>{statusLabels[model.status]}</p>
          {state.incident && model.status === 'unknown' && <p>No active exposure path identified. Safety remains unknown.</p>}
          {affected.has(state.selectedId) && <p>Depends on {affected.get(state.selectedId).path.slice(1).map(id => displayName(graph.nodes.get(id))).join(' → ')}</p>}
      <DependencyMap state={state} trace={model.trace} onSelect={select} />
        {state.highlightedPath.length > 0 && <p className="highlighted-path" role="status">Highlighted path: {names(state.highlightedPath)}</p>}
          <details key={state.selectedId}><summary>Technical evidence &amp; ownership</summary>
        <p className="eyebrow">{model.selected.id} / {model.selected.type} / SYNTHETIC</p>
        <dl className="metadata-list">
          {model.selected.owner && <><dt>Accountable owner</dt><dd>{model.selected.owner}</dd></>}
          {model.selected.divisionId && <><dt>Division</dt><dd>{graph.nodes.get(model.selected.divisionId).name}</dd></>}
          {model.selected.classification && <><dt>Classification</dt><dd>{model.selected.classification} · synthetic content only</dd></>}
          {model.selected.criticality && <><dt>Business criticality</dt><dd>{model.selected.criticality}</dd></>}
          <dt>Operating regions</dt><dd>{model.selected.regionIds.join(', ') || 'Provider-wide context; no incident scope inferred'}</dd>
          {model.selected.vendorId && <><dt>Provider</dt><dd>{graph.nodes.get(model.selected.vendorId).name}</dd></>}
          {model.selected.offering && <><dt>Primary offering</dt><dd>{model.selected.offering}</dd></>}
        </dl>
        <details><summary>Entity relationships ({relationships.length})</summary>
          <ul className="relationship-list">{relationships.map((edge) => {
            const otherId = edge.from === model.selected.id ? edge.to : edge.from;
            return <li key={edge.id}><button type="button" onClick={() => select(otherId)}>{graph.nodes.get(otherId).name}</button>
              <span>{edge.from === model.selected.id ? 'Outgoing' : 'Incoming'} · {edge.type === 'ownedBy' ? 'ownership only' : edge.mode === 'standby' ? 'standby dependency' : 'active dependency'}{affected.has(otherId) ? ' · potential exposure path' : ''}</span></li>;
          })}</ul>
          {relationships.length === 0 && <p>No relationships recorded.</p>}
        </details>
        <details><summary>Active dependency paths ({model.dependencies.paths.length})</summary>
          <ul className="path-list">{model.dependencies.paths.map((item) => <li key={item.id}><button type="button" onClick={() => highlight(item.path)}>Highlight path to {graph.nodes.get(item.id).name}</button><span>{names(item.path)}</span></li>)}</ul>
          {model.dependencies.truncated && <p>Incomplete: traversal budget reached.</p>}
          {model.dependencies.cycleDetected && <p>Reachable operational cycle detected. Traversal is protected against repeated visits.</p>}
        </details>
      <p className="model-inventory">Synthetic model · {ecosystem.nodes.filter((node) => node.type === 'division').length} divisions · {ecosystem.nodes.filter((node) => node.type === 'vendor').length} vendors · {ecosystem.nodes.filter((node) => node.type === 'application').length} critical applications · {ecosystem.nodes.filter((node) => node.type === 'service').length} services</p>
          </details>
        </> : <p>Choose an application, service or provider to inspect its dependencies.</p>}
      </div>
      <div className="panel decisions">
        <p className="eyebrow">03 / Standby risk</p>
        <h2>Will our backup protect us?</h2>
        {application ? <>
          <p>{comparison.comparison === 'shared' ? 'Both routes rely on shared infrastructure. A single outage could affect both.' : comparison.comparison === 'unknown' ? 'Infrastructure coverage is incomplete.' : 'No shared site found in the model. Backup protection remains unverified.'}</p>
          <button type="button" onClick={() => dispatch({ type: 'compare' })}>Compare primary and backup infrastructure</button>
        </> : <p>Select an application to compare its primary and standby routes. Recovery is unverified.</p>}
        {model.backup && <section className="backup-result" aria-labelledby="backup-title">
          <h3 id="backup-title">{model.backup.comparison === 'shared' ? 'Shared infrastructure discovered' : model.backup.comparison === 'unknown' ? 'Backup independence unknown' : 'No shared infrastructure in this model'}</h3>
          <p>Computed from primary and standby capability closures. This is not a failover test, health verification or recovery authorization.</p>
          <details><summary>Infrastructure identifiers</summary>
          <p>Primary infrastructure: {model.backup.primaryInfrastructureIds.join(', ') || 'Unknown'}<br />Backup infrastructure: {model.backup.backupInfrastructureIds.join(', ') || 'Unknown'}</p>
          </details>
          {model.backup.sharedInfrastructure.map((item) => <div key={item.id}>
            <p>Both routes depend on {displayName(graph.nodes.get(item.id))}.</p>
            <button type="button" onClick={() => highlight(item.primaryPath)}>Highlight primary path to {item.id}</button>
            <button type="button" onClick={() => highlight(item.backupPath)}>Highlight backup path to {item.id}</button>
          </div>)}
          {model.backup.truncated && <p role="alert">Comparison incomplete: traversal limit reached.</p>}
        </section>}
        <p className="eyebrow">04 / Guidance</p>
        <h2>What should we do next?</h2>
        <p>{comparison?.comparison === 'shared' ? 'Ask the service owner to confirm an independent fallback before considering a switch.' : state.incident ? 'Confirm the incident scope with the provider and check service health with each owner.' : 'Start with a critical service and review its dependencies with the owner.'}</p>
        {model.selected?.owner && <p>Owner · {model.selected.owner}</p>}
        <small>Review only · No action authorized</small>
      </div>
      </div>
    </section>
  );
}
