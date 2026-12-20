import { isDeepStrictEqual } from 'node:util';
import { graph } from '../static/global-page/src/domain/workspace';
import { findings, validKey } from './incident';
import { readPolicies } from './policies';
import { novaCloudIncident } from '../static/global-page/src/domain/ecosystem';

export const schema = 'aftershock-evidence-v2';
const names = path => path.map(id => graph.nodes.get(id).name);
function usd(cents) {
  cents = String(cents);
  if (!/^\d{1,16}$/.test(cents)) throw new Error();
  cents = cents.padStart(3, '0');
  return cents.slice(0, -2) + '.' + cents.slice(-2);
}

// Construct independently of free text and Jira fields. Only this version
// of the public fixture has validated assumptions for these four responses.
export function evidence({ issueKey, checkedAt, correlationId }) {
  if (!validKey(issueKey) || new Date(checkedAt).toISOString() !== checkedAt ||
      typeof correlationId !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(correlationId)) throw new Error();
  const { applications, services, finance, version } = findings(novaCloudIncident, false);
  if (finance?.scenarios.length !== 4 || !finance.shared.length ||
      applications.length !== 3 || services.length !== 3) throw new Error();
  const { contract, model, horizonHours, currency } = finance;
  return {
    provenance: { schema, issueKey, checkedAt, correlationId, mapping: novaCloudIncident.id,
      source: 'Jira access and mapping checked by action. All impact and pricing from synthetic fixture.' },
    model, horizonHours, currency,
    assumptions: {
      basis: 'All originally exposed services interrupted for scenario minutes. Distinct streams, rounded per service. One team and one agreement. Settlement volume counted once and excluded from cost.',
      hourlyLaborUSD: usd(contract.hourlyLabor), slaAboveMinutes: contract.graceMinutes,
      penaltyUSD: usd(contract.penalty), capUSD: usd(contract.cap),
      services: finance.services.map(rate => ({ service: graph.nodes.get(rate.id).name,
        hourlyRevenueUSD: usd(rate.revenueRate), lossBasisPoints: rate.lossBps,
        hourlyTransactionValueUSD: usd(rate.transactionRate) })),
    },
    limitations: 'Invented inputs. Remaining paths are representative. Removing links cannot reverse prior exposure or prove safety. No actual losses measured.',
    verified: 'Accessible Jira Incident with unique demonstration mapping',
    synthetic: 'Meridian / NovaCloud London', version,
    potentialExposure: { applications, services },
    sharedInfrastructure: finance.shared.map(({ name, primaryPath, backupPath }) =>
      ({ application: name, primaryPath, backupPath, primaryNames: names(primaryPath), backupNames: names(backupPath), commonSite: finance.target })),
    hypothetical: finance.scenarios.map(({ id, title, minutes, blocked, cost, residual, responseHours, fixed }) => ({
      id, status: blocked ? 'blocked' : 'hypothetical', responseHours, fixedUSD: usd(fixed),
      revenueInterruptionUSD: usd(cost.revenue), recoveryUSD: usd(cost.recovery), slaPenaltyUSD: usd(cost.sla),
      remainingServicePaths: residual.services.map(item => names(item.path)),
      remainingApplications: residual.applications.map(item => graph.nodes.get(item.id).name),
      title, minutes, stillLinkedServices: residual.services.length,
      outcome: blocked ? 'Blocked: shared site, readiness unverified. Failed attempt only.' : 'Simulation only',
      estimatedCostUSD: usd(cost.total), excludedTransactionValueUSD: usd(cost.disrupted),
    })),
    unknown: ['compromise', 'theft', 'actual loss', 'failover success', 'recovery'],
    policies: readPolicies(),
  };
}

// Strict allowlist for the serialized action result, including leaf values.
// Native conversation text never passes through this boundary.
export function validateEvidence(candidate, observation) {
  const json = JSON.stringify(candidate);
  if (!json || Buffer.byteLength(json) > 8192 || !isDeepStrictEqual(JSON.parse(json), evidence(observation))) throw new Error();
  return JSON.parse(json);
}
