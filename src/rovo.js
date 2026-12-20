import api, { getAppContext, route } from '@forge/api';
import { randomUUID } from 'node:crypto';
import { info } from 'node:console';
import { types } from 'node:util';
import { validKey, validId, uuid, mapIncident } from './incident';
import { evidence, validateEvidence } from './rovo-evidence';
import { structuralAssessment, structuralRejection } from './rovo-diagnostics';

const plain = obj => obj !== null && typeof obj === 'object' && !types.isProxy(obj) &&
  Object.getPrototypeOf(obj) === Object.prototype;
const shape = (obj, keys) => plain(obj) && Object.keys(obj).every(key => keys.includes(key));
const jiraKeys = ['url', 'resourceType', 'issueKey', 'issueId', 'issueType', 'issueTypeId', 'projectKey', 'projectId'];

// Project only named own data properties. Never enumerate, spread or evaluate
// unknown envelope fields. A consumed accessor is invalid, not an instruction.
function project(obj, keys) {
  const result = Object.create(null);
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);
    if (!descriptor) continue;
    if (!Object.hasOwn(descriptor, 'value')) return null;
    Object.defineProperty(result, key, { value: descriptor.value, enumerable: true });
  }
  return result;
}
const identifier = value => typeof value === 'string' && uuid.test(value);

// Only Forge's invocation argument and runtime can establish the principal
// and installation. Optional action metadata can veto, never grant, a read.
function trustedSite(context, runtime) {
  const { installation, installationAri, appAri, environmentAri } = runtime;
  const id = installationAri.installationId;
  const actor = context.principal?.accountId ?? context.accountId;
  const site = installation.contexts.find(item =>
    identifier(item.cloudId) && context.installContext === 'ari:cloud:jira::site/' + item.cloudId);
  if (!site || ![id, appAri.appId, environmentAri.environmentId].every(identifier) ||
      installation.ari.installationId !== id ||
      (context.installation !== undefined && context.installation?.ari?.installationId !== id) ||
      (context.cloudId !== undefined && context.cloudId !== site.cloudId) ||
      (context.environmentId !== undefined && context.environmentId !== environmentAri.environmentId) ||
      (context.accountType !== undefined && context.accountType !== 'licensed') ||
      typeof actor !== 'string' || !actor.trim() || actor.length > 256 ||
      (context.accountId !== undefined && context.accountId !== actor) ||
      (context.principal !== undefined && context.principal?.accountId !== actor)) return null;
  return site.cloudId;
}

// Rovo envelopes are extensible, not closed input schemas. Only these projected
// fields are consumed; extra fields cannot authorize, redirect or add actions.
// The optional Jira object retains its closed schema and binding checks.
function validateInput(input, site) {
  const reject = code => ({ code });
  if (!plain(input)) return reject(structuralRejection(input));
  const fields = project(input, ['issueKey', 'context']);
  if (!fields) return reject('input_accessor');
  if (!validKey(fields.issueKey)) return reject('issue_key');
  const key = fields.issueKey;
  const meta = fields.context;
  if (meta === undefined) return { value: { issueKey: key } };
  if (!plain(meta)) return reject('metadata_shape');
  const metadata = project(meta, ['cloudId', 'moduleKey', 'jira']);
  if (!metadata) return reject('metadata_accessor');
  if (metadata.cloudId !== site) return reject('site_mismatch');
  if (metadata.moduleKey !== 'read-aftershock') return reject('module_mismatch');
  const jira = metadata.jira;
  if (jira === undefined) return { value: { issueKey: key } };
  if (!shape(jira, jiraKeys)) return reject('jira_shape');
  const binding = project(jira, jiraKeys);
  if (!binding) return reject('jira_accessor');
  if (!Object.values(binding).every(v => (typeof v === 'string' && v.length <= 1024) || Number.isSafeInteger(v))) return reject('jira_value');
  if (binding.issueKey !== undefined && binding.issueKey !== key) return reject('jira_key_mismatch');
  if (binding.issueId !== undefined && !validId(String(binding.issueId))) return reject('jira_id');
  return { value: { issueKey: key, context: { jira: binding } } };
}

function finish(reason, result, rejectionCode, assessment) {
  // Restricted runtime diagnostics contain only fixed categories and a fresh
  // server UUID, never input keys/values or identity. No diagnostics go to Rovo.
  info({ event: 'aftershock.read', decision: result ? 'allow' : 'deny', reason,
    ...(result ? { correlationId: result.evidence.provenance.correlationId } : {}),
    ...(rejectionCode ? { rejectionCode, diagnosticId: randomUUID(), assessment } : {}) });
  return result ?? { status: 'unavailable' };
}

export async function read(payload, context) {
  let timer;
  const controller = new AbortController();
  try {
    const site = trustedSite(context, getAppContext());
    if (!site) return finish('identity');
    const validated = validateInput(payload, site);
    if (validated.code) return finish('schema', undefined, validated.code, structuralAssessment(payload, site));
    const input = validated.value;
    const key = input.issueKey;
    // One fixed Jira GET. Race body consumption too, even if a transport
    // ignores cancellation. No retries, impersonation or app fallback.
    const fetchIssue = async () => {
      const response = await api.asUser().requestJira(
        route`/rest/api/3/issue/${key}?fields=issuetype,labels`, { signal: controller.signal, redirect: 'error' });
      if (controller.signal.aborted || response.status !== 200) return null;
      const length = response.headers.get('content-length');
      if (length !== null && (!/^\d+$/.test(length) || Number(length) > 65536)) return null;
      // The SDK exposes buffered text. This bounds parsing, not transport memory.
      const text = await response.text();
      return !controller.signal.aborted && Buffer.byteLength(text, 'utf8') <= 65536 ? JSON.parse(text) : null;
    };
    const issue = await Promise.race([fetchIssue(), new Promise(resolve => {
      timer = setTimeout(() => { controller.abort(); resolve(null); }, 5000);
    })]);
    const hint = input.context?.jira?.issueId;
    if (!validId(issue?.id) || issue.key !== key || (hint !== undefined && String(hint) !== issue.id) ||
        typeof mapIncident(issue.fields) === 'string') return finish('issue');
    const observation = { issueKey: issue.key, checkedAt: new Date().toISOString(), correlationId: randomUUID() };
    return finish('mapped', { status: 'ready', evidence: validateEvidence(evidence(observation), observation) });
  } catch {
    return finish('failure');
  } finally {
    clearTimeout(timer);
  }
}
