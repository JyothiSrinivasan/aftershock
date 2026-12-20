// The browser uses this only for read-only previews. The server supplies
// verified observations separately. A finance what-if never changes a gate.
export function readiness(report, financial, checks = {}) {
  const traced = report?.history.services.length > 0 && report.history.applications.length > 0;
  const shared = report?.shared.length > 0;
  const standby = report?.scenarios.find(item => item.id === 'standby');
  const rows = [
    ['Containment', checks.containment ?? 'missing', 'Confirm isolation with the incident lead and collect the containment record.'],
    ['Dependency investigation', traced ? 'verified' : 'missing', traced
      ? 'Synthetic baseline traced to ' + report.target + '. Verify service health separately.'
      : 'Complete the application and service trace.'],
    ['Potential data exposure', checks.exposure ?? 'pending', 'Security must assess access logs. A dependency path cannot confirm theft.'],
    ['Backup and failover', shared || standby?.blocked ? 'failed' : standby?.blocked !== false || report.shared.length !== 0 ? 'missing' : checks.backup ?? 'missing',
      shared ? 'Primary and standby share ' + report.target + '. Find an independent fallback and test it.'
        : 'Require an independent route and a successful readiness test.'],
    ['Integrity', checks.integrity ?? 'missing', 'Reconcile settlement records against a trusted baseline.'],
    ['Financial reassessment', financial, 'Review the settlement in Trust. A historical approval cannot clear this incident.'],
  ];
  return { rows, eligible: rows.every(([, status]) => status === 'verified') };
}
