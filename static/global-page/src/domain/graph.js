import { validateEcosystem } from './validation';
export { validateEcosystem } from './validation';

const ordered = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const active = (edge) => edge.type === 'dependsOn' && edge.mode === 'active';

export function createGraph(data) {
  validateEcosystem(data);
  // Copy the validated data, preventing accidental edits of fixture state.
  const nodes = new Map(data.nodes.map((node) => [node.id, { ...node, regionIds: [...node.regionIds] }]));
  const edges = data.edges.map((edge) => ({ ...edge })).sort((a, b) => ordered(a.id, b.id));
  const forward = new Map([...nodes.keys()].map((id) => [id, []]));
  const reverse = new Map([...nodes.keys()].map((id) => [id, []]));
  for (const edge of edges) {
    if (!active(edge)) continue;
    forward.get(edge.from).push(edge);
    reverse.get(edge.to).push(edge);
  }
  for (const list of forward.values()) list.sort((a, b) => ordered(a.to, b.to));
  for (const list of reverse.values()) list.sort((a, b) => ordered(a.from, b.from));
  return { nodes, edges, forward, reverse };
}

// Iterative three-color DFS distinguishes a real directed cycle from a diamond.
// Scoped to reachable, visited nodes; bounded/truncated scans say so explicitly.
function hasCycle(ids, adjacency, nextId) {
  const colors = new Map();
  for (const start of ids) {
    if (colors.has(start)) continue;
    const stack = [{ id: start, offset: 0 }];
    colors.set(start, 1);
    while (stack.length) {
      const frame = stack[stack.length - 1];
      const edges = adjacency.get(frame.id);
      if (frame.offset >= edges.length) { colors.set(frame.id, 2); stack.pop(); continue; }
      const next = nextId(edges[frame.offset++]);
      if (!ids.has(next)) continue;
      if (colors.get(next) === 1) return true;
      if (!colors.has(next)) { colors.set(next, 1); stack.push({ id: next, offset: 0 }); }
    }
  }
  return false;
}

function traverse(graph, start, reverse, options = {}) {
  if (!graph.nodes.has(start) || !options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => !['maxDepth', 'maxResults'].includes(key))) throw new Error('Invalid graph query.');
  const { maxDepth = 32, maxResults = 100 } = options;
  if (!Number.isInteger(maxDepth) || maxDepth < 1 || maxDepth > 32
    || !Number.isInteger(maxResults) || maxResults < 1 || maxResults > 100) throw new Error('Invalid graph query.');
  const adjacency = reverse ? graph.reverse : graph.forward;
  const nextId = (edge) => reverse ? edge.from : edge.to;
  const root = { id: start, distance: 0, path: [start], edgeIds: [] };
  const queue = [root];
  const visited = new Set([start]);
  const paths = [];
  let truncated = false;
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const current = queue[cursor];
    for (const edge of adjacency.get(current.id)) {
      const id = nextId(edge);
      if (visited.has(id)) continue;
      if (current.distance >= maxDepth || paths.length >= maxResults) { truncated = true; continue; }
      visited.add(id);
      const item = {
        id, distance: current.distance + 1,
        path: reverse ? [id, ...current.path] : [...current.path, id],
        edgeIds: reverse ? [edge.id, ...current.edgeIds] : [...current.edgeIds, edge.id],
      };
      paths.push(item);
      queue.push(item);
    }
  }
  paths.sort((a, b) => a.distance - b.distance || ordered(a.id, b.id));
  return { paths, truncated, cycleDetected: hasCycle(visited, adjacency, nextId) };
}

export function traceDependencies(graph, id, options) { return traverse(graph, id, false, options); }
export function traceExposure(graph, targetId, options) {
  const { paths, ...metadata } = traverse(graph, targetId, true, options);
  return { targetId, ...metadata, exposures: paths.map((path) => ({ ...path, kind: path.distance === 1 ? 'direct' : 'indirect' })) };
}

export function compareBackups(graph, appId) {
  const app = graph.nodes.get(appId);
  if (app?.type !== 'application') throw new Error('Invalid application query.');
  const primary = traceDependencies(graph, app.primaryId);
  const backup = traceDependencies(graph, app.backupId);
  const infrastructure = (trace) => trace.paths.filter((path) => graph.nodes.get(path.id).type === 'infrastructure');
  const primaryPaths = infrastructure(primary);
  const backupPaths = infrastructure(backup);
  const sharedInfrastructure = primaryPaths.filter((path) => backupPaths.some((other) => other.id === path.id))
    .map((path) => ({ id: path.id, primaryPath: [appId, ...path.path], backupPath: [appId, ...backupPaths.find((other) => other.id === path.id).path] }));
  const truncated = primary.truncated || backup.truncated;
  return {
    applicationId: appId, primaryId: app.primaryId, backupId: app.backupId,
    primaryInfrastructureIds: primaryPaths.map((path) => path.id), backupInfrastructureIds: backupPaths.map((path) => path.id),
    sharedInfrastructure, truncated,
    comparison: sharedInfrastructure.length ? 'shared' : truncated || !primaryPaths.length || !backupPaths.length ? 'unknown' : 'independent-in-model',
  };
}

export function getEntityStatus(id, incident, trace) {
  if (!incident || !['reported', 'confirmed-compromise', 'unknown', 'verified-recovery'].includes(incident.status)) return 'unknown';
  if (id === incident.targetId) return incident.status;
  // Recovered infrastructure never proves recovery of its dependent services.
  if (['reported', 'confirmed-compromise'].includes(incident.status)
    && trace?.targetId === incident.targetId && trace.exposures.some((item) => item.id === id)) return 'potential-exposure';
  return 'unknown';
}
