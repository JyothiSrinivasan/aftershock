import { simulate } from '../static/global-page/src/domain/realities';
import { createHash } from 'node:crypto';
import { graph, deriveInvestigation, compareIncidentRoutes } from '../static/global-page/src/domain/workspace';
import { ecosystem, novaCloudIncident } from '../static/global-page/src/domain/ecosystem';

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const validId = value => typeof value === 'string' && /^[1-9]\d{0,18}$/.test(value);
const validKey = value => typeof value === 'string' && /^[A-Z][A-Z0-9_]{0,127}-[1-9]\d{0,18}$/.test(value);
const label = 'aftershock-demo-novacloud-london';

export { uuid, validId, validKey, mapIncident, findings };

// Labels select a public demonstration model. They never grant permission.
// Replace this mapping with an installation-scoped configuration in future.
function mapIncident(fields) {
  const type = fields?.issuetype;
  if (typeof type?.name !== 'string' || typeof type.subtask !== 'boolean') return 'unavailable';
  if (type.subtask || type.name !== 'Incident') return 'unsupported';
  if (!Array.isArray(fields.labels) || fields.labels.length > 100 ||
    !fields.labels.every(value => typeof value === 'string' && value.length <= 255)) return 'unavailable';
  const mappings = fields.labels.filter(value => value.startsWith('aftershock-demo-'));
  return mappings.length === 1 && mappings[0] === label ? novaCloudIncident : 'unmapped';
}

function findings(incident, panel) {
  const model = deriveInvestigation({ incident, selectedId: incident.targetId });
  const routes = compareIncidentRoutes(model.applications);
  if (model.trace.truncated || routes.some(route => route.comparison.truncated)) throw new Error();
  const services = model.trace.exposures.map(item => graph.nodes.get(item.id))
    .filter(node => node.type === 'service').map(node => node.name);
  const applications = model.applications.map(item => graph.nodes.get(item.id).name);
  const shared = routes.filter(route => route.comparison.sharedInfrastructure.some(site => site.id === incident.targetId))
    .map(route => graph.nodes.get(route.id).name);
  // Only bounded fixture names and identifiers leave this service.
  if (services.length !== model.serviceCount || [services, applications, shared].some(list =>
    list.length > 24 || list.some(name => typeof name !== 'string' || !name || name.length > 120))) throw new Error();
  // The advanced view consumes the server trace. The compact panel only
  // receives the human-readable projection, never the graph.
  return { ...(panel ? {} : { trace: model.trace, finance: simulate() }), applications, services, shared, target: incident.targetId, version: ecosystem.version };
}

// The locator detects accidental cross-installation reuse. It is public and
// confers no authority. Every invocation checks the current user's Jira access.
export async function analyze(surface, request, runtime, readIssue) {
  try {
    const { context, payload } = request;
    const { installation, installationAri, appAri, environmentAri } = runtime;
    const panel = surface === 'jira-issue-panel';
    if ((!panel && surface !== 'jira-global-page') || context.environmentId !== environmentAri.environmentId ||
        (context.accountType !== undefined && context.accountType !== 'licensed') ||
        typeof context.accountId !== 'string' || !context.accountId.trim() || context.accountId.length > 256 ||
        !uuid.test(context.cloudId) || !uuid.test(installationAri.installationId) ||
        !uuid.test(appAri.appId) || !uuid.test(environmentAri.environmentId) ||
        installation?.ari?.installationId !== installationAri.installationId ||
        (context.installation && context.installation.ari?.installationId !== installationAri.installationId) ||
        !installation.contexts.some(site => site.cloudId === context.cloudId) ||
        context.installContext !== 'ari:cloud:jira::site/' + context.cloudId) return { status: 'context' };

    if (!payload || Object.getPrototypeOf(payload) !== Object.prototype ||
        Object.keys(payload).length !== (panel ? 0 : 1) || (!panel && !Object.hasOwn(payload, 'locator'))) return { status: 'invalid' };
    const issue = context.extension?.issue;
    const id = panel ? issue?.id : typeof payload.locator === 'string' && payload.locator.length <= 52
      ? payload.locator.split('.')[0] : null;
    if (!validId(id) || (panel && !validKey(issue.key))) return { status: 'context' };
    const binding = createHash('sha256').update([installationAri.installationId, context.cloudId, id].join('/')).digest('hex').slice(0, 32);
    const locator = id + '.' + binding;
    if (!panel && payload.locator !== locator) return { status: 'invalid' };

    const response = await readIssue(id);
    if ([401, 403, 404].includes(response.status)) return { status: 'denied' };
    if (response.status !== 200) return { status: 'unavailable' };
    const data = await response.json();
    if (data?.id !== id || !validKey(data.key) || (panel && issue.key !== data.key)) return { status: 'unavailable' };
    const mapped = mapIncident(data.fields);
    if (typeof mapped === 'string') return { status: mapped };
    return {
      status: 'ready', key: data.key, ...findings(mapped, panel),
      path: '/jira/apps/' + appAri.appId + '/' + environmentAri.environmentId + '/incident/' + locator,
    };
  } catch {
    return { status: 'unavailable' };
  }
}
