import { ecosystem, novaCloudIncident } from './ecosystem';
import { createGraph, traceExposure, compareBackups } from './graph';
import { estimate } from './finance';

// These streams are assumed disjoint. Merchant payment principal is counted
// only at settlement. No operating cost is inferred from a graph distance.
const rates = [
  { id: 'SVC-04', revenueRate: 4000000, lossBps: 7500, transactionRate: 800000000 },
  { id: 'SVC-05', revenueRate: 4000000, lossBps: 5000, transactionRate: 0 },
  { id: 'SVC-09', revenueRate: 2000000, lossBps: 5000, transactionRate: 0 },
];
const contract = { hourlyLabor: 150000, graceMinutes: 60, penalty: 2500000, cap: 2000000 };
const responses = [
  { id: 'monitor', title: 'Continue monitoring', minutes: 90, responseHours: 2, fixed: 0 },
  { id: 'full', title: 'Full isolation', minutes: 180, responseHours: 8, fixed: 800000 },
  { id: 'selective', title: 'Selective isolation', minutes: 60, responseHours: 5, fixed: 500000 },
  { id: 'standby', title: 'Standby failover', minutes: 120, responseHours: 6, fixed: 600000 },
];

function observed(graph, target) {
  const trace = traceExposure(graph, target);
  if (trace.truncated) throw new Error('Incomplete traversal.');
  const ofType = type => trace.exposures.filter(item => graph.nodes.get(item.id).type === type);
  return { applications: ofType('application'), services: ofType('service') };
}

// Fork only the operational adjacency indexes. This leaves the validated
// registry, primary/standby definitions and historical paths intact.
function isolate(graph, cut) {
  const filter = index => new Map([...index].map(([id, edges]) =>
    [id, edges.filter(edge => !cut.has(edge.id))]));
  return { ...graph, forward: filter(graph.forward), reverse: filter(graph.reverse) };
}

export function simulate(data = ecosystem) {
  try {
    const target = novaCloudIncident.targetId;
    const graph = createGraph(data);
    // The financial assumptions cover one version only. Missing baseline
    // relationships must never turn an incomplete model into a zero-loss result.
    const signatures = new Set(graph.edges.map(edge => JSON.stringify([edge.from, edge.to, edge.type, edge.mode])));
    if (data.version !== ecosystem.version || ecosystem.edges.some(edge =>
      !signatures.has(JSON.stringify([edge.from, edge.to, edge.type, edge.mode])))) return null;
    const history = observed(graph, target);
    const services = history.services.map(({ id }) => rates.find(rate => rate.id === id));
    if (!services.length || services.some(rate => !rate)) return null;
    const comparisons = history.applications.map(({ id }) => compareBackups(graph, id));
    if (comparisons.some(item => item.truncated || item.comparison === 'unknown')) return null;
    const shared = comparisons.flatMap(item => item.sharedInfrastructure.filter(site => site.id === target)
      .map(site => ({ name: graph.nodes.get(item.applicationId).name, ...site })));
    const sharedProviders = new Set(shared.flatMap(site =>
      [site.primaryPath.at(-2), site.backupPath.at(-2)]));
    const scenarios = responses.map(({ id, title, minutes, responseHours, fixed }) => {
      const cut = new Set(graph.reverse.get(target).filter(edge =>
        id === 'full' || (id === 'selective' && sharedProviders.has(edge.from))).map(edge => edge.id));
      // Standby readiness has no verification source in M4. Re-traverse the
      // unchanged active graph and price a failed attempt, never a successful switch.
      const residual = observed(isolate(graph, cut), target);
      const cost = estimate({ services, minutes, responseHours, fixed, ...contract });
      return { id, title, minutes, responseHours, fixed, cost, residual, blocked: id === 'standby' };
    });
    return { model: 'exposure-v1', currency: 'USD', horizonHours: 24, target,
      history, shared, services, contract, scenarios };
  } catch {
    return null;
  }
}
