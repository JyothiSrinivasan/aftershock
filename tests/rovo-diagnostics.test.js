// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { info } from 'node:console';
import { getAppContext } from '@forge/api';
import { read } from '../src/rovo';
import { validKey, validId } from '../src/incident';

const request = vi.hoisted(() => vi.fn());
vi.mock('node:console', () => ({ info: vi.fn() }));
vi.mock('@forge/api', () => ({
  default: { asUser: vi.fn(() => ({ requestJira: request })) },
  getAppContext: vi.fn(), route: (parts, key) => parts.join(key),
}));
afterEach(() => vi.clearAllMocks());
const site = '11111111-1111-4111-8111-111111111111';
const installationId = '22222222-2222-4222-8222-222222222222';
const installation = { ari: { installationId }, contexts: [{ cloudId: site }] };
const runtime = { installation, installationAri: installation.ari,
  appAri: { appId: site }, environmentAri: { environmentId: installationId } };
const actor = { principal: { accountId: 'PRIVATE-ACTOR-CANARY' }, installContext: 'ari:cloud:jira::site/' + site };
const meta = { cloudId: site, moduleKey: 'read-aftershock' };
const payload = (context) => ({ issueKey: 'ASH-2', ...(context === undefined ? {} : { context }) });

// Historical closed-envelope oracle retained to document intentional changes.
// Two formerly denied extras-only cases now advance; malformed metadata still
// denies, but at the first consumed-field predicate rather than an extra key.
function previouslyValid(input) {
  const shape = (obj, keys) => obj && Object.getPrototypeOf(obj) === Object.prototype &&
    Object.keys(obj).every(key => keys.includes(key));
  if (!shape(input, ['issueKey', 'context']) || !validKey(input.issueKey)) return false;
  const context = input.context;
  if (context === undefined) return true;
  if (!shape(context, ['cloudId', 'moduleKey', 'jira']) || context.cloudId !== site ||
    context.moduleKey !== 'read-aftershock') return false;
  const jira = context.jira;
  if (jira === undefined) return true;
  return shape(jira, ['url', 'resourceType', 'issueKey', 'issueId', 'issueType', 'issueTypeId', 'projectKey', 'projectId']) &&
    Object.values(jira).every(v => (typeof v === 'string' && v.length <= 1024) || Number.isSafeInteger(v)) &&
    (jira.issueKey === undefined || jira.issueKey === input.issueKey) &&
    (jira.issueId === undefined || validId(String(jira.issueId)));
}
const cases = [
  ['null', null, 'input_missing'], ['array', [], 'input_prototype'],
  ['undefined', undefined, 'input_missing'], ['primitive', 'PRIVATE-VALUE-CANARY', 'input_nonobject'],
  ['multiple failures', { ...payload({ cloudId: 'PRIVATE-SITE-CANARY', moduleKey: 'PRIVATE-MODULE-CANARY',
    jira: { issueKey: 'ASH-3', issueId: 'PRIVATE-ID-CANARY' } }), 'PRIVATE-FIELD-CANARY': true }, 'site_mismatch'],
  ['extra field', { ...payload(), 'PRIVATE-FIELD-CANARY': 'PRIVATE-VALUE-CANARY' }, null],
  ['nonplain', Object.assign(Object.create(null), payload()), 'input_prototype'],
  ['missing key', {}, 'issue_key'], ['array key', { issueKey: ['ASH-2'] }, 'issue_key'],
  ['whitespace key', { issueKey: 'ASH-2 ' }, 'issue_key'],
  ['null metadata', payload(null), 'metadata_shape'],
  ['extra metadata', payload({ ...meta, 'PRIVATE-METADATA-CANARY': 'PRIVATE-VALUE-CANARY' }), null],
  ['site mismatch', payload({ ...meta, cloudId: installationId }), 'site_mismatch'],
  ['missing site', payload({ moduleKey: 'read-aftershock' }), 'site_mismatch'],
  ['module mismatch', payload({ ...meta, moduleKey: 'PRIVATE-MODULE-CANARY' }), 'module_mismatch'],
  ['missing module', payload({ cloudId: site }), 'module_mismatch'],
  ['null jira', payload({ ...meta, jira: null }), 'jira_shape'],
  ['extra jira', payload({ ...meta, jira: { 'PRIVATE-JIRA-CANARY': true } }), 'jira_shape'],
  ['object value', payload({ ...meta, jira: { url: { private: 'PRIVATE-VALUE-CANARY' } } }), 'jira_value'],
  ['oversized value', payload({ ...meta, jira: { url: 'PRIVATE-URL-CANARY'.repeat(100) } }), 'jira_value'],
  ['boolean value', payload({ ...meta, jira: { issueType: false } }), 'jira_value'],
  ['key mismatch', payload({ ...meta, jira: { issueKey: 'ASH-3' } }), 'jira_key_mismatch'],
  ['numeric key', payload({ ...meta, jira: { issueKey: 2 } }), 'jira_key_mismatch'],
  ['invalid id', payload({ ...meta, jira: { issueId: 'PRIVATE-ID-CANARY' } }), 'jira_id'],
  ['zero id', payload({ ...meta, jira: { issueId: 0 } }), 'jira_id'],
  ['minimal accepted', payload(), null], ['metadata accepted', payload(meta), null],
  ['empty jira accepted', payload({ ...meta, jira: {} }), null],
  ['numeric id accepted', payload({ ...meta, jira: { issueKey: 'ASH-2', issueId: 42 } }), null],
  ['string id accepted', payload({ ...meta, jira: { issueId: '42' } }), null],
];

describe('redacted diagnostics preserve applicable input decisions', () => {
  it.each(cases)('%s', async (name, input, rejectionCode) => {
    getAppContext.mockReturnValue(runtime);
    // Accepted inputs deliberately reach an unchanged downstream denial. This
    // isolates input gating without mocking an authorized Jira success.
    request.mockResolvedValue(new Response(null, { status: 403 }));
    if (['extra field', 'extra metadata'].includes(name)) {
      expect(Boolean(previouslyValid(input))).toBe(false);
      expect(rejectionCode).toBeNull();
    } else expect(Boolean(previouslyValid(input))).toBe(rejectionCode === null);
    const result = await read(input, actor);
    expect(result).toStrictEqual({ status: 'unavailable' });
    expect(request).toHaveBeenCalledTimes(rejectionCode ? 0 : 1);
    const event = info.mock.calls[0][0];
    const expected = { event: 'aftershock.read', decision: 'deny', reason: rejectionCode ? 'schema' : 'issue' };
    if (rejectionCode) {
      expect(event.diagnosticId).toMatch(/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/);
      expected.rejectionCode = rejectionCode;
      expected.diagnosticId = event.diagnosticId;
      expect(Object.keys(event.assessment)).toEqual(['input', 'metadata', 'jira', 'checks']);
      expected.assessment = event.assessment;
      expect(JSON.stringify(result)).not.toContain(event.diagnosticId);
    }
    expect(info.mock.calls).toEqual([[expected]]);
    const logs = JSON.stringify(info.mock.calls);
    for (const value of ['PRIVATE-', site, installationId, 'ASH-2', 'ASH-3', actor.principal.accountId]) {
      expect(logs).not.toContain(value);
    }
  });
  it('retains the trusted identity gate before input diagnosis', async () => {
    getAppContext.mockReturnValue(runtime);
    expect(await read(null, { ...actor, principal: null })).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    expect(info.mock.calls).toEqual([[{ event: 'aftershock.read', decision: 'deny', reason: 'identity' }]]);
  });
  it('generates fresh server diagnostic IDs on repeated denials', async () => {
    getAppContext.mockReturnValue(runtime);
    await read(null, actor);
    await read(null, actor);
    expect(info.mock.calls[0][0].diagnosticId).not.toBe(info.mock.calls[1][0].diagnosticId);
    expect(request).not.toHaveBeenCalled();
  });
});
