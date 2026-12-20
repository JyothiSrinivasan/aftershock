import { novaCloudIncident, ecosystem } from './ecosystem';

// Scenario times are authored fixture data. Never use them as human audit times.
export function settlement(report, reference) {
  const site = report?.shared.find(item => item.primaryPath[0] === 'APP-04');
  if (!site || site.id !== report.target || report.target !== novaCloudIncident.targetId ||
      site.primaryPath.at(-1) !== site.id || site.backupPath.at(-1) !== site.id) throw new Error();
  const original = {
    schema: 'settlement-v1', operation: 'MER-PAY-04', amountCents: '250000000', currency: 'USD',
    policy: 'materiality-v1', scope: 'Payment settlement coordination',
    // Freeze the accepted routes here so future changes cannot rewrite history.
    primary: ['APP-04', 'CAP-SWIFT-SETTLEMENT', 'NC-LDN-1'],
    standby: ['APP-04', 'CAP-DATA-SETTLEMENT', 'NC-LDN-1'],
    incident: 'None reported', affected: [], risk: 'No incident reported on either route',
    evidence: [ecosystem.version, 'APP-04'], observedAt: '2026-12-18T09:00:00.000Z',
    authorization: { status: 'approved', source: 'Synthetic historical approval', at: '2026-12-18T09:05:00.000Z' },
  };
  const paths = { primary: [...site.primaryPath], standby: [...site.backupPath] };
  const affected = ['primary', 'standby'].filter(route => paths[route].includes(report.target));
  const current = {
    ...original, ...paths, incident: novaCloudIncident.id, affected,
    risk: affected.length === 2 ? 'Both routes depend on the reported site' : 'Reported site on active route',
    evidence: [...original.evidence, reference], observedAt: '2026-12-18T10:00:00.000Z',
    authorization: { status: 'pending comparison', source: 'Synthetic historical approval', at: original.authorization.at },
  };
  return { original, current };
}

const material = {
  operation: 'Operation', amountCents: 'Amount in cents', currency: 'Currency', policy: 'Policy',
  scope: 'Approval scope', primary: 'Primary path', standby: 'Standby path',
  incident: 'Incident', affected: 'Routes at risk', risk: 'Risk assessment',
};

// Path order matters. A set of affected routes has no ordering.
export function compareTrust(original, current) {
  const value = (snapshot, field) => field === 'affected' ? [...snapshot[field]].sort() : snapshot[field];
  return Object.keys(material).filter(field =>
    JSON.stringify(value(original, field)) !== JSON.stringify(value(current, field)))
    .map(field => ({ field, label: material[field], before: value(original, field), after: value(current, field) }));
}
