import { describe, expect, it } from 'vitest';
import { ecosystem, novaCloudIncident } from '../static/global-page/src/domain/ecosystem';
import { createGraph, validateEcosystem, traceExposure, traceDependencies, compareBackups, getEntityStatus } from '../static/global-page/src/domain/graph';
const copy = () => JSON.parse(JSON.stringify(ecosystem));
const graph = createGraph(ecosystem);
const fixture = (pairs) => ({ version: 'test-v1', synthetic: true,
  nodes: [...new Set(pairs.flat())].map((id) => ({ id, type: 'vendor', name: id, synthetic: true, regionIds: [] })),
  edges: pairs.map(([from, to], index) => ({ id: `E-${index}`, from, to, type: 'dependsOn', mode: 'active' })),
});

describe('validated synthetic fixture', () => {
  it('has the approved inventory and required metadata', () => {
    expect(validateEcosystem(ecosystem)).toBe(ecosystem);
    for (const [type, count] of [['organization', 1], ['division', 5], ['vendor', 7], ['application', 12], ['service', 12], ['capability', 14], ['infrastructure', 6]]) {
      expect(ecosystem.nodes.filter((node) => node.type === type)).toHaveLength(count);
    }
    expect(ecosystem.nodes.every((node) => node.synthetic)).toBe(true);
    expect(ecosystem.nodes).toHaveLength(57);
    expect(ecosystem.edges).toHaveLength(117);
    expect(ecosystem.nodes.filter((node) => node.type === 'application').every((node) => node.owner && node.classification && node.criticality)).toBe(true);
    expect(Object.isFrozen(ecosystem.nodes[0])).toBe(true);
  });
  it.each([
    (data) => { data.edges[0].to = 'MISSING'; },
    (data) => { data.edges[0].mode = 'invalid'; },
    (data) => { data.edges[0].type = 'infects'; },
    (data) => { data.nodes.push(data.nodes[0]); },
    (data) => { data.edges.push({ ...data.edges[0], id: 'DUPLICATE' }); },
    (data) => { data.edges.push({ ...data.edges[1], id: data.edges[0].id }); },
    (data) => { data.nodes.find((node) => node.type === 'application').primaryId = 'MISSING'; },
    (data) => { data.nodes.find((node) => node.type === 'application').divisionId = 'V-NOVA'; },
    (data) => { data.nodes.find((node) => node.type === 'capability').vendorId = 'MISSING'; },
    (data) => { data.nodes.find((node) => node.type === 'application').owner = ''; },
    (data) => { data.nodes[0].regionIds = ['UNKNOWN']; },
    (data) => { data.synthetic = false; },
    (data) => { data.nodes[0].synthetic = false; },
    (data) => { data.nodes = Array(2001).fill(data.nodes[0]); },
    (data) => { data.edges = Array(10001).fill(data.edges[0]); },
  ])('rejects malformed or inconsistent data %s', (mutate) => {
    const data = copy(); mutate(data);
    expect(() => createGraph(data)).toThrow('Invalid synthetic ecosystem.');
  });
  it('rejects missing primary relationship even if its metadata exists', () => {
    const data = copy(); data.edges = data.edges.filter((edge) => !(edge.from === 'APP-04' && edge.to === 'CAP-SWIFT-SETTLEMENT'));
    expect(() => createGraph(data)).toThrow();
  });
});

describe('bounded directed BFS', () => {
  it('derives exact incident application and service ground truth', () => {
    const result = traceExposure(graph, 'NC-LDN-1');
    expect(result.exposures.filter((item) => item.id.startsWith('APP-')).map((item) => item.id)).toEqual(['APP-04', 'APP-09', 'APP-05']);
    expect(result.exposures.filter((item) => item.id.startsWith('SVC-')).map((item) => item.id).sort()).toEqual(['SVC-04', 'SVC-05', 'SVC-09']);
    expect(result.exposures.find((item) => item.id === 'APP-05').path).toEqual(['APP-05', 'APP-04', 'CAP-SWIFT-SETTLEMENT', 'NC-LDN-1']);
    expect(result.exposures.find((item) => item.id === 'CAP-SWIFT-SETTLEMENT').kind).toBe('direct');
    expect(result.exposures.find((item) => item.id === 'APP-04').kind).toBe('indirect');
    expect(result.truncated).toBe(false);
  });
  it('returns forward dependency paths in consumer-to-dependency direction', () => {
    expect(traceDependencies(graph, 'APP-05').paths.find((item) => item.id === 'NC-LDN-1').path).toEqual(['APP-05', 'APP-04', 'CAP-SWIFT-SETTLEMENT', 'NC-LDN-1']);
  });
  it('ignores ownership, standby paths and unrelated providers', () => {
    const result = traceExposure(graph, 'NC-LDN-1');
    expect(result.exposures.some((item) => ['APP-06', 'V-CLAIM', 'V-NOVA', 'DIV-PAY'].includes(item.id))).toBe(false);
    expect(traceExposure(graph, 'V-NOVA').exposures).toEqual([]);
    // The full model also contains shared active paths; use an isolated fixture
    // to prove that a standby edge alone never creates active exposure.
    const data = fixture([['A', 'B']]); data.edges[0].mode = 'standby';
    expect(traceExposure(createGraph(data), 'B').exposures).toEqual([]);
  });
  it('uses one deterministic shortest path for a diamond without claiming a cycle', () => {
    const data = fixture([['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D']]);
    const result = traceDependencies(createGraph(data), 'A');
    expect(result.paths.map((item) => item.id)).toEqual(['B', 'C', 'D']);
    expect(result.paths[2].path).toEqual(['A', 'B', 'D']);
    expect(result.cycleDetected).toBe(false);
    const shuffled = { ...data, nodes: [...data.nodes].reverse(), edges: [...data.edges].reverse() };
    expect(traceDependencies(createGraph(shuffled), 'A')).toEqual(result);
  });
  it('detects a reachable cycle and excludes the starting node from results', () => {
    const cyclic = createGraph(fixture([['X', 'Y'], ['Y', 'Z'], ['Z', 'X']]));
    const result = traceExposure(cyclic, 'X');
    expect(result.cycleDetected).toBe(true);
    expect(result.exposures.map((item) => item.id)).toEqual(['Z', 'Y']);
  });
  it('reports real truncation, not an exact result-budget fit', () => {
    const chain = createGraph(fixture([['A', 'B'], ['B', 'C']]));
    expect(traceDependencies(chain, 'A', { maxResults: 2 }).truncated).toBe(false);
    expect(traceDependencies(chain, 'A', { maxResults: 1 }).truncated).toBe(true);
    expect(traceDependencies(chain, 'A', { maxDepth: 1 }).paths).toHaveLength(1);
    expect(traceDependencies(chain, 'A', { maxDepth: 1 }).truncated).toBe(true);
    expect(traceDependencies(chain, 'C', { maxDepth: 1 }).truncated).toBe(false);
  });
  it.each([{ maxDepth: 0 }, { maxDepth: 33 }, { maxResults: 101 }, { maxResults: -1 }, { maxDepth: '2' }, { role: 'admin' }, null])('rejects invalid query options %j', (options) => {
    expect(() => traceExposure(graph, 'NC-LDN-1', options)).toThrow('Invalid graph query.');
  });
  it('rejects missing graph query nodes', () => expect(() => traceExposure(graph, 'MISSING')).toThrow());
});

describe('primary/standby comparison and status semantics', () => {
  it('derives common-mode infrastructure with both real paths', () => {
    const result = compareBackups(graph, 'APP-04');
    expect(result.comparison).toBe('shared');
    expect(result.sharedInfrastructure).toEqual([{ id: 'NC-LDN-1', primaryPath: ['APP-04', 'CAP-SWIFT-SETTLEMENT', 'NC-LDN-1'], backupPath: ['APP-04', 'CAP-DATA-SETTLEMENT', 'NC-LDN-1'] }]);
  });
  it('reconstructs actual multi-hop primary and backup routes', () => {
    const data = copy();
    const middle = { id: 'TEST-MIDDLE', type: 'vendor', name: 'Synthetic intermediate', synthetic: true, regionIds: [] };
    data.nodes.push(middle);
    data.edges = data.edges.filter((edge) => !(edge.from === 'CAP-SWIFT-SETTLEMENT' && edge.type === 'dependsOn'));
    data.edges.push({ id: 'TEST-A', from: 'CAP-SWIFT-SETTLEMENT', to: middle.id, type: 'dependsOn', mode: 'active' },
      { id: 'TEST-B', from: middle.id, to: 'NC-LDN-1', type: 'dependsOn', mode: 'active' });
    expect(compareBackups(createGraph(data), 'APP-04').sharedInfrastructure[0].primaryPath).toEqual(['APP-04', 'CAP-SWIFT-SETTLEMENT', 'TEST-MIDDLE', 'NC-LDN-1']);
  });
  it('distinguishes modeled independence from verified failover', () => {
    expect(compareBackups(graph, 'APP-06')).toMatchObject({ comparison: 'independent-in-model', primaryInfrastructureIds: ['DS-SYD-1'], backupInfrastructureIds: ['NC-SYD-1'], sharedInfrastructure: [] });
  });
  it('returns unknown if backup has no modeled infrastructure path', () => {
    const data = copy(); data.edges = data.edges.filter((edge) => !(edge.from === 'CAP-FIN-CLAIMS' && edge.type === 'dependsOn'));
    expect(compareBackups(createGraph(data), 'APP-06').comparison).toBe('unknown');
  });
  it('rejects comparison of a non-application', () => expect(() => compareBackups(graph, 'V-NOVA')).toThrow());
  it('does not equate reports, compromise, exposure or recovery', () => {
    const trace = traceExposure(graph, novaCloudIncident.targetId);
    expect(getEntityStatus('NC-LDN-1', novaCloudIncident, trace)).toBe('reported');
    expect(getEntityStatus('APP-04', novaCloudIncident, trace)).toBe('potential-exposure');
    expect(getEntityStatus('APP-06', novaCloudIncident, trace)).toBe('unknown');
    for (const status of ['unknown', 'verified-recovery']) {
      const incident = { ...novaCloudIncident, status };
      expect(getEntityStatus('NC-LDN-1', incident, trace)).toBe(status);
      expect(getEntityStatus('APP-04', incident, trace)).toBe('unknown');
    }
    expect(getEntityStatus('APP-04', { ...novaCloudIncident, status: 'confirmed-compromise' }, trace)).toBe('potential-exposure');
    expect(getEntityStatus('APP-04', null, trace)).toBe('unknown');
    expect(getEntityStatus('APP-04', { ...novaCloudIncident, status: 'unverified-ai-claim' }, trace)).toBe('unknown');
    expect(getEntityStatus('APP-04', novaCloudIncident, { ...trace, targetId: 'NC-SG-1' })).toBe('unknown');
  });
});
