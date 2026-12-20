// @vitest-environment node
import { beforeEach, expect, it, vi } from 'vitest';
import api, { getAppContext } from '@forge/api';
import { kvs } from '@forge/kvs';
import { handler } from '../src/jira-global-page';
import { analyze } from '../src/incident';
import { fingerprint } from '../src/settlement';
import { compareTrust } from '../static/global-page/src/domain/trust';

vi.mock('@forge/api', () => ({
  default: { asUser: vi.fn() }, getAppContext: vi.fn(), route: (parts, id) => parts.join(id),
}));
vi.mock('@forge/kvs', () => ({ kvs: { get: vi.fn(), set: vi.fn() } }));

const cloudId = '11111111-1111-4111-8111-111111111111';
const installationId = '22222222-2222-4222-8222-222222222222';
const installation = { ari: { installationId }, contexts: [{ cloudId }] };
const runtime = { installation, installationAri: installation.ari,
  appAri: { appId: cloudId }, environmentAri: { environmentId: installationId } };
const issue = { id: '42', key: 'ASH-2', fields: { creator: { accountId: 'requester' },
  issuetype: { name: 'Incident', subtask: false }, labels: ['aftershock-demo-novacloud-london'] } };
const context = { cloudId, environmentId: installationId, accountType: 'licensed' };
const installContext = 'ari:cloud:jira::site/' + cloudId;
let locator, allowed, records;
const call = (payload = {}, accountId = 'reviewer') => handler({
  context, call: { functionKey: 'reviewSettlement', payload: { locator, ...payload } },
}, { principal: { accountId }, installation, installContext });

beforeEach(async () => {
  vi.resetAllMocks();
  allowed = true;
  records = new Map();
  getAppContext.mockReturnValue(runtime);
  const panel = await analyze('jira-issue-panel', { payload: {}, context: {
    ...context, accountId: 'requester', installContext, extension: { issue },
  } }, runtime, async () => Response.json(issue));
  locator = panel.path.split('/').pop();
  api.asUser.mockReturnValue({ requestJira: async path => {
    if (path === '/rest/api/3/issue/42?fields=issuetype,labels,creator,subtasks') {
      return Response.json({ ...issue, fields: { ...issue.fields,
        subtasks: [{ fields: { status: { statusCategory: { key: 'done' } }, summary: 'private' } }] } });
    }
    if (path === '/rest/api/3/issue/42?fields=issuetype,labels,creator') return Response.json(issue);
    if (path !== '/rest/api/3/mypermissions?issueId=42&permissions=ADMINISTER_PROJECTS') throw new Error();
    return Response.json({ permissions: { ADMINISTER_PROJECTS: { havePermission: allowed } } });
  } });
  kvs.get.mockImplementation(async key => records.get(key));
  kvs.set.mockImplementation(async (key, value, options) => {
    if (options.keyPolicy !== 'FAIL_IF_EXISTS' || records.has(key)) throw new Error();
    records.set(key, structuredClone(value));
  });
});

it('distinguishes material drift from timestamps and ordering', async () => {
  const view = await call();
  expect(view).toMatchObject({ state: 'review required', canProgress: false, canReview: true,
    original: { amountCents: '250000000', currency: 'USD', authorization: { status: 'approved' } } });
  expect(view.changes.map(change => change.field)).toEqual(['incident', 'affected', 'risk']);
  const copy = { ...view.current, affected: ['standby', 'primary'], evidence: [...view.current.evidence].reverse() };
  expect(fingerprint(copy)).toBe(fingerprint(view.current));
  expect(compareTrust(copy, { ...view.current, observedAt: 'later' })).toEqual([]);
  expect(compareTrust(copy, { ...copy, primary: ['OTHER'] })[0].field).toBe('primary');
  expect(view.originalHash).toBe(fingerprint(view.original));
  expect(view.fingerprint).toMatch(/^[a-f0-9]{64}$/);
});

it.each(['approved', 'rejected', 'retained hold'])('persists %s without replacing history', async decision => {
  const view = await call();
  const write = { decision, fingerprint: view.fingerprint };
  expect(await call(write)).toMatchObject({ state: decision, canProgress: decision === 'approved', canReview: false });
  const refreshed = await call({}, 'requester');
  expect(refreshed).toMatchObject({ state: decision, original: view.original, canReview: false });
  expect(JSON.stringify(refreshed)).not.toContain('reviewer');
  expect([...records.values()][0]).toMatchObject({ decision, reviewer: 'reviewer', requester: 'requester',
    original: view.original, current: view.current, digest: view.fingerprint });
  expect(await call(write)).toMatchObject({ status: 'conflict', canProgress: false });
  expect(kvs.set).toHaveBeenCalledOnce();
});

it('denies stale, self, forged and revoked approvals before storage writes', async () => {
  const view = await call();
  const write = { decision: 'approved', fingerprint: view.fingerprint };
  expect((await call({}, 'requester')).canReview).toBe(false);
  for (const response of [await call(write, 'requester'), await call({ ...write, reviewer: 'other' }),
    await call({ ...write, fingerprint: view.originalHash }), await call({ ...write, decision: 'execute' }),
    await call({ ...write, locator: '42.' + '0'.repeat(32) })]) {
    expect(response).toEqual({ status: 'unavailable', canProgress: false });
  }
  allowed = false;
  expect((await call()).canReview).toBe(false);
  expect((await call(write)).canProgress).toBe(false);
  api.asUser.mockReturnValue({ requestJira: async () => new Response(null, { status: 403 }) });
  expect(await call(write)).toEqual({ status: 'unavailable', canProgress: false });
  expect(kvs.set).not.toHaveBeenCalled();
});

it('allows one concurrent decision and fails closed on unreadable evidence', async () => {
  const view = await call();
  kvs.get.mockResolvedValueOnce(undefined).mockResolvedValueOnce(undefined);
  const results = await Promise.all(['rejected', 'approved'].map((decision, i) =>
    call({ decision, fingerprint: view.fingerprint }, 'reviewer-' + i)));
  expect(results.filter(item => item.status === 'ready')).toHaveLength(1);
  expect(records.size).toBe(1);
  const record = [...records.values()][0];
  record.original.amountCents = '1';
  expect(await call()).toEqual({ status: 'unavailable', canProgress: false });
});

it('lets the requester investigate but blocks recovery even with Jira work done and financial approval', async () => {
  const recovery = (payload = {}, accountId = 'requester') => handler({
    context, call: { functionKey: 'reviewRecovery', payload: { locator, ...payload } },
  }, { principal: { accountId }, installation, installContext });
  const first = await recovery();
  expect(first).toMatchObject({ authorized: false, canApprove: false, progress: { done: 1, total: 1 } });
  expect(first.rows.map(row => row[1])).toEqual(['missing', 'verified', 'pending', 'failed', 'missing', 'pending']);
  expect(JSON.stringify(first)).not.toContain('private');
  await call({ decision: 'approved', fingerprint: (await call()).fingerprint });
  const after = await recovery({}, 'reviewer');
  expect(after.rows[5][1]).toBe('verified');
  expect(after.authorized).toBe(false);
  for (const payload of [{ approveFingerprint: after.fingerprint }, { decision: 'approved' },
    { checks: { containment: 'verified' } }, { locator: '42.' + '0'.repeat(32) }]) {
    expect(await recovery(payload, 'reviewer')).toEqual({ status: 'unavailable', authorized: false });
  }
  expect(kvs.set).toHaveBeenCalledOnce();
  api.asUser.mockReturnValue({ requestJira: async () => new Response(null, { status: 403 }) });
  expect(await recovery()).toEqual({ status: 'unavailable', authorized: false });
});
