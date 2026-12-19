import React from 'react';
import { graph, statusLabels } from './domain/workspace';
import { getEntityStatus } from './domain/graph';

const cities = { NY: 'New York', LDN: 'London', FRA: 'Frankfurt', SG: 'Singapore', SYD: 'Sydney' };
export function displayName(node) {
  return node.type === 'infrastructure'
    ? graph.nodes.get(node.vendorId).name + ' · ' + cities[node.regionIds[0]]
    : node.name;
}

// Each row names the relationship so neither color nor line style is required.
export function DependencyMap({ state, trace, onSelect }) {
  const selected = graph.nodes.get(state.selectedId);
  const edges = graph.edges.filter(edge => edge.from === selected.id ||
    (edge.to === selected.id && (edge.type === 'ownedBy' || selected.type === 'infrastructure')));
  return <div role="group" aria-label="Selected entity dependency map">
    {edges.map(edge => {
      const forward = edge.from === selected.id;
      const node = graph.nodes.get(forward ? edge.to : edge.from);
      const status = statusLabels[getEntityStatus(node.id, state.incident, trace)];
      const label = edge.type === 'ownedBy' ? (forward ? 'Owned by' : 'Owns')
        : !forward ? 'Used by' : edge.mode === 'standby' ? 'Standby' : node.id === selected.primaryId ? 'Primary' : 'Uses';
      return <button key={edge.id} className="route" aria-pressed={state.highlightedPath[1] === node.id}
        aria-label={'Select ' + node.name + ', ' + status}
        onKeyDown={event => {
          if (event.key === 'Enter') { event.preventDefault(); onSelect(node.id); }
        }}
        onClick={() => onSelect(node.id)}>
        <small>{label} →</small>{displayName(node)}<small>{status}</small>
      </button>;
    })}
    {!edges.length && <p>No outgoing dependencies recorded.</p>}
  </div>;
}
