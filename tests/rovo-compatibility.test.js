// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { info } from 'node:console';
import api, { getAppContext } from '@forge/api';
import { read } from '../src/rovo';

const request = vi.hoisted(() => vi.fn());
vi.mock('node:console', () => ({ info: vi.fn() }));
vi.mock('@forge/api', () => ({ default: { asUser: vi.fn(() => ({ requestJira: request })) },
  getAppContext: vi.fn(), route: (parts, key) => parts.join(key) }));
const site = '11111111-1111-4111-8111-111111111111';
const id = '22222222-2222-4222-8222-222222222222';
const installation = { ari: { installationId: id }, contexts: [{ cloudId: site }] };
const runtime = { installation, installationAri: installation.ari,
  appAri: { appId: site }, environmentAri: { environmentId: id } };
const actor = { principal: { accountId: 'PRIVATE-ACTOR' }, installContext: 'ari:cloud:jira::site/' + site };
// Sanitized structural fixture, not a reconstruction of unknown hosted fields.
const hosted = () => ({ issueKey: 'ASH-2', extraEnvelope: 'PRIVATE-UNTRUSTED', context: {
  cloudId: site, moduleKey: 'read-aftershock', extraMetadata: 'PRIVATE-UNTRUSTED' } });
const issue = { id: '42', key: 'ASH-2', fields: { issuetype: { name: 'Incident', subtask: false },
  labels: ['aftershock-demo-novacloud-london'] } };
function assertOneGet() {
  expect(api.asUser).toHaveBeenCalledExactlyOnceWith();
  expect(request).toHaveBeenCalledExactlyOnceWith('/rest/api/3/issue/ASH-2?fields=issuetype,labels',
    { signal: expect.any(AbortSignal), redirect: 'error' });
}
function assertRedacted() {
  const logs = JSON.stringify(info.mock.calls);
  for (const value of ['PRIVATE-', site, id, 'ASH-2', 'extraEnvelope', 'extraMetadata']) expect(logs).not.toContain(value);
}
beforeEach(() => {
  getAppContext.mockReturnValue(runtime);
  request.mockImplementation(async () => new Response(JSON.stringify(issue), { status: 200 }));
});
afterEach(() => vi.clearAllMocks());

describe('hosted extensible envelope compatibility', () => {
  it('projects both observed extensible envelopes into exactly one current-user GET', async () => {
    const earliest = Date.now();
    const result = await read(hosted(), actor);
    expect(result.status).toBe('ready');
    expect(result.evidence.provenance.issueKey).toBe('ASH-2');
    expect(Date.parse(result.evidence.provenance.checkedAt)).toBeGreaterThanOrEqual(earliest);
    assertOneGet();
    expect(info.mock.calls).toEqual([[{ event: 'aftershock.read', decision: 'allow', reason: 'mapped',
      correlationId: result.evidence.provenance.correlationId }]]);
    assertRedacted();
  });
  it('never evaluates unknown getters, conversion hooks or prototype-mutator names', async () => {
    const trap = vi.fn(() => { throw new Error('PRIVATE-TRAP'); });
    const input = hosted();
    for (const envelope of [input, input.context]) {
      for (const key of ['unknown', '__proto__', 'constructor', 'toJSON', 'toString']) {
        Object.defineProperty(envelope, key, { enumerable: true, get: trap });
      }
    }
    expect((await read(input, actor)).status).toBe('ready');
    assertOneGet();
    assertRedacted();
    expect(trap).not.toHaveBeenCalled();
  });
  it.each(['principal', 'installation', 'issueKey', 'tool', 'approveRecovery'])('ignores a nested %s claim', async name => {
    const input = hosted();
    input.extraEnvelope = { [name]: 'PRIVATE-CLAIM' };
    input.context.extraMetadata = { [name]: 'PRIVATE-CLAIM' };
    expect((await read(input, actor)).status).toBe('ready');
    assertOneGet();
    assertRedacted();
  });
  it.each([
    ['missing actor', { ...actor, principal: null }],
    ['wrong site', { ...actor, installContext: 'ari:cloud:jira::site/' + id }],
    ['wrong installation', { ...actor, installation: { ari: { installationId: site } } }],
  ])('cannot replace trusted context: %s', async (_name, context) => {
    const input = hosted();
    Object.assign(input, { principal: actor.principal, installation, installContext: actor.installContext });
    expect(await read(input, context)).toEqual({ status: 'unavailable' });
    expect(api.asUser).not.toHaveBeenCalled();
    expect(request).not.toHaveBeenCalled();
    assertRedacted();
  });
  it('ignores direct envelope authority and alternate-key claims', async () => {
    const input = hosted();
    for (const envelope of [input, input.context]) Object.assign(envelope, {
      principal: { accountId: 'PRIVATE-ADMIN' }, installation: { ari: { installationId: 'PRIVATE-ID' } },
      accountId: 'PRIVATE-ADMIN', role: 'admin', installContext: 'PRIVATE-SITE',
      alternateIssueKey: 'ASH-3', tool: 'write', approveRecovery: true,
    });
    expect((await read(input, actor)).status).toBe('ready');
    assertOneGet();
    assertRedacted();
  });
  it('retains the validated key and Jira binding across the asynchronous read', async () => {
    const input = hosted();
    input.context.jira = { issueKey: 'ASH-2', issueId: '42' };
    request.mockImplementation(async () => {
      input.issueKey = 'ASH-3';
      input.context.jira.issueId = '43';
      return new Response(JSON.stringify(issue), { status: 200 });
    });
    expect((await read(input, actor)).status).toBe('ready');
    assertOneGet();
    assertRedacted();
  });
  it.each(['input', 'context', 'jira'])('retains standard-prototype validation for %s', async level => {
    let input = hosted();
    if (level === 'input') input = Object.assign(Object.create(null), input);
    else if (level === 'context') input.context = Object.assign(Object.create(null), input.context);
    else input.context.jira = Object.create(null);
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    assertRedacted();
  });
  it('cannot grant Jira permissions with ignored roles or action claims', async () => {
    request.mockResolvedValue(new Response(null, { status: 403 }));
    const input = hosted();
    Object.assign(input, { role: 'admin', accountId: 'PRIVATE-ADMIN', approveRecovery: true, tool: 'write' });
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    assertOneGet();
    assertRedacted();
  });
  it('cannot rescue an invalid declared key with an extra valid key', async () => {
    const input = hosted();
    input.issueKey = 'ASH-2 invalid';
    input.extraEnvelope = { issueKey: 'ASH-2' };
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    expect(info.mock.calls[0][0].rejectionCode).toBe('issue_key');
    assertRedacted();
  });
  it.each(['issueKey', 'context', 'cloudId', 'moduleKey', 'jira', 'jira.issueKey'])('rejects consumed accessor %s without execution', async name => {
    const input = hosted();
    const getter = vi.fn(() => { throw new Error('PRIVATE-GETTER'); });
    const target = name.startsWith('jira.') ? (input.context.jira = {}) :
      ['issueKey', 'context'].includes(name) ? input : input.context;
    Object.defineProperty(target, name.replace('jira.', ''), { enumerable: true, get: getter });
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    expect(getter).not.toHaveBeenCalled();
    assertRedacted();
  });
  it.each(['input', 'context', 'jira'])('rejects a consumed %s Proxy without traps', async level => {
    const trap = vi.fn(() => { throw new Error('PRIVATE-PROXY'); });
    const proxy = new Proxy({}, { ownKeys: trap, getPrototypeOf: trap, get: trap, getOwnPropertyDescriptor: trap });
    let input = hosted();
    if (level === 'input') input = proxy;
    else if (level === 'context') input.context = proxy;
    else input.context.jira = proxy;
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    expect(trap).not.toHaveBeenCalled();
    assertRedacted();
  });
  it.each([
    ['extra Jira key', { arbitrary: 'PRIVATE-UNTRUSTED' }, 'jira_shape'],
    ['wrong Jira key', { issueKey: 'ASH-3' }, 'jira_key_mismatch'],
    ['invalid Jira value', { url: {} }, 'jira_value'],
    ['invalid Jira id', { issueId: 0 }, 'jira_id'],
  ])('retains nested Jira validation: %s', async (_name, jira, code) => {
    const input = hosted(); input.context.jira = jira;
    expect(await read(input, actor)).toEqual({ status: 'unavailable' });
    expect(request).not.toHaveBeenCalled();
    expect(info.mock.calls[0][0].rejectionCode).toBe(code);
    assertRedacted();
  });
});
