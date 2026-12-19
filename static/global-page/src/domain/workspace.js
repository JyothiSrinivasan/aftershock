import { ecosystem, novaCloudIncident } from './ecosystem';
import { createGraph, traceExposure, traceDependencies, compareBackups, getEntityStatus } from './graph';

export const graph = createGraph(ecosystem);
export const initialInvestigation = { selectedId: null, incident: null, highlightedPath: [], backupCompared: false };
export const statusLabels = {
  unknown: 'Unknown', reported: 'Reported incident', 'confirmed-compromise': 'Confirmed compromise',
  'potential-exposure': 'Potential exposure', 'verified-recovery': 'Verified recovery',
};

// Local reducer accepts only known entity IDs and explicit scenario transitions.
// This is UI consistency, never an authorization boundary or persisted audit log.
export function investigationReducer(state, action) {
  if (action.type === 'reset') return { ...initialInvestigation, highlightedPath: [] };
  if (action.type === 'simulate') return { selectedId: novaCloudIncident.targetId, incident: novaCloudIncident, highlightedPath: [], backupCompared: false };
  if (action.type === 'select' && graph.nodes.has(action.id)) return { ...state, selectedId: action.id, highlightedPath: [], backupCompared: false };
  if (action.type === 'compare' && graph.nodes.get(state.selectedId)?.type === 'application') return { ...state, backupCompared: true, highlightedPath: [] };
  if (action.type === 'highlight' && Array.isArray(action.path) && action.path.length > 0 && action.path.length <= 34) {
    // Paths can include the configured standby edge for a comparison; every
    // consecutive edge must exist in the fixture, never an invented narrative.
    const valid = action.path.every((id, index) => graph.nodes.has(id) && (index === 0
      || graph.edges.some((edge) => edge.from === action.path[index - 1] && edge.to === id && edge.type === 'dependsOn')));
    if (valid) return { ...state, highlightedPath: [...action.path] };
  }
  return state;
}

export function deriveInvestigation(state, authorizedTrace) {
  const trace = authorizedTrace ?? (state.incident ? traceExposure(graph, state.incident.targetId) : null);
  const affected = trace?.exposures || [];
  const applications = affected.filter((item) => graph.nodes.get(item.id).type === 'application');
  // Product-facing direct means application -> its primary capability -> target.
  // Graph-facing direct remains one hop; labels explicitly disclose this split.
  const providerDirect = applications.filter((item) => item.path[1] === graph.nodes.get(item.id).primaryId);
  const selected = graph.nodes.get(state.selectedId);
  return {
    trace, applications, providerDirect,
    serviceCount: affected.filter((item) => graph.nodes.get(item.id).type === 'service').length,
    selected, status: getEntityStatus(state.selectedId, state.incident, trace),
    dependencies: selected ? traceDependencies(graph, selected.id) : null,
    backup: selected?.type === 'application' && state.backupCompared ? compareBackups(graph, selected.id) : null,
  };
}

// Both views use the same bounded comparison and keep standby out of active exposure.
export function compareIncidentRoutes(applications) {
  return applications.map(item => ({ ...item, comparison: compareBackups(graph, item.id) }));
}
