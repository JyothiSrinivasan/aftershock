const idPattern = /^[A-Z0-9][A-Z0-9:-]{0,119}$/;
const types = ['organization', 'division', 'vendor', 'application', 'service', 'capability', 'infrastructure'];
const regions = ['NY', 'LDN', 'FRA', 'SG', 'SYD'];
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = (value) => typeof value === 'string' && value.length > 0 && value.length <= 160;
const validId = (value) => typeof value === 'string' && idPattern.test(value);
const fail = () => { throw new Error('Invalid synthetic ecosystem.'); };

// This is an explicit schema for the local versioned fixture, not a server
// authorization check. Reject broken references rather than hiding missing data.
export function validateEcosystem(data) {
  if (!record(data) || data.synthetic !== true || !text(data.version)
    || !Array.isArray(data.nodes) || !Array.isArray(data.edges)
    || data.nodes.length === 0 || data.nodes.length > 2000 || data.edges.length > 10000) fail();
  const nodes = new Map();
  for (const node of data.nodes) {
    if (!record(node) || !validId(node.id) || nodes.has(node.id) || !types.includes(node.type)
      || !text(node.name) || node.synthetic !== true || !Array.isArray(node.regionIds)
      || node.regionIds.length > 5 || new Set(node.regionIds).size !== node.regionIds.length
      || node.regionIds.some((region) => !regions.includes(region))) fail();
    nodes.set(node.id, node);
  }
  const edgeIds = new Set();
  const relationships = new Set();
  for (const edge of data.edges) {
    if (!record(edge) || typeof edge.id !== 'string' || edge.id.length === 0 || edge.id.length > 300
      || edgeIds.has(edge.id) || !nodes.has(edge.from) || !nodes.has(edge.to)
      || !['dependsOn', 'ownedBy'].includes(edge.type) || !['active', 'standby'].includes(edge.mode)
      || (edge.type === 'ownedBy' && edge.mode !== 'active')) fail();
    const relation = JSON.stringify([edge.from, edge.to, edge.type, edge.mode]);
    if (relationships.has(relation)) fail();
    edgeIds.add(edge.id);
    relationships.add(relation);
  }
  const reference = (id, type) => { if (!validId(id) || nodes.get(id)?.type !== type) fail(); };
  for (const node of nodes.values()) {
    if (node.vendorId !== undefined) reference(node.vendorId, 'vendor');
    if (node.divisionId !== undefined) reference(node.divisionId, 'division');
    if (['capability', 'infrastructure'].includes(node.type)) reference(node.vendorId, 'vendor');
    if (['application', 'service'].includes(node.type)) {
      reference(node.divisionId, 'division');
      if (!text(node.owner) || !['Confidential', 'Restricted'].includes(node.classification)
        || !['critical', 'high', 'medium'].includes(node.criticality) || !node.regionIds.length) fail();
    }
    if (node.type === 'application') {
      reference(node.primaryId, 'capability');
      reference(node.backupId, 'capability');
      if (node.primaryId === node.backupId) fail();
      for (const [target, mode] of [[node.primaryId, 'active'], [node.backupId, 'standby']]) {
        if (!relationships.has(JSON.stringify([node.id, target, 'dependsOn', mode]))) fail();
      }
    }
  }
  return data;
}
