import { beforeEach, describe, expect, it, vi } from 'vitest';
import api, { getAppContext } from '@forge/api';
import { handler as panel } from '../src/jira-issue-panel';
import { handler as page } from '../src/jira-global-page';

// Exercise the installed resolver's envelope handling. Only the runtime and
// product adapter are simulated. This cannot establish real Jira permissions.
vi.mock('@forge/api', () => ({
  default: { asUser: vi.fn() }, getAppContext: vi.fn(),
  route: (parts, id) => parts[0] + id + parts[1],
}));

const cloudId = '11111111-1111-4111-8111-111111111111';
const installationId = '22222222-2222-4222-8222-222222222222';
const environmentId = '33333333-3333-4333-8333-333333333333';
const issue = { id: '10501', key: 'TEST-42' };
const context = { cloudId, environmentId, accountType: 'licensed', extension: { issue } };
const installation = { ari: { installationId }, contexts: [{ cloudId }] };
const host = { principal: { accountId: 'test-user' }, installation, installContext: 'ari:cloud:jira::site/' + cloudId };
const runtime = { installation, installationAri: installation.ari,
  environmentAri: { environmentId }, appAri: { appId: '44444444-4444-4444-8444-444444444444' } };
const fields = { issuetype: { name: 'Incident', subtask: false }, labels: ['aftershock-demo-novacloud-london'] };
const read = vi.fn();
const call = (handler, payload, backend = host, ctx = context) =>
  handler({ call: { functionKey: 'analyzeIncident', payload }, context: ctx }, backend);

beforeEach(() => {
  vi.resetAllMocks();
  getAppContext.mockReturnValue(runtime);
  api.asUser.mockReturnValue({ requestJira: read });
});

async function authorizedLink() {
  read.mockResolvedValueOnce({ status: 200, json: async () => ({ ...issue, fields }) });
  const result = await call(panel, {});
  expect(result.status).toBe('ready');
  read.mockClear();
  return result.path.split('/').pop();
}

describe('incident resolver access boundary', () => {
  it.each([401, 403, 404, 429, 500])('discards even a populated body on HTTP %i on both surfaces', async status => {
    const locator = await authorizedLink();
    const json = vi.fn(async () => ({ ...issue, fields }));
    read.mockResolvedValue({ status, json });
    const expected = { status: status >= 429 ? 'unavailable' : 'denied' };
    expect(await call(panel, {})).toStrictEqual(expected);
    expect(await call(page, { locator }, { ...host, principal: { accountId: 'other' } },
      { ...context, extension: {} })).toStrictEqual(expected);
    expect(json).not.toHaveBeenCalled();
    expect(read).toHaveBeenCalledTimes(2);
    expect(api.asUser.mock.calls.every(args => args.length === 0)).toBe(true);
  });

  it('rejects a missing host principal even with an account in the invocation context', async () => {
    expect(await call(panel, {}, { ...host, principal: null }, { ...context, accountId: 'claimed' }))
      .toStrictEqual({ status: 'context' });
    expect(read).not.toHaveBeenCalled();
  });

  it('rejects an unrelated cloud, mismatched installation and missing runtime installation', async () => {
    const locator = await authorizedLink();
    const other = { ...installation, ari: { installationId: environmentId } };
    expect(await call(page, { locator }, { ...host, installation: other })).toStrictEqual({ status: 'context' });
    getAppContext.mockReturnValueOnce({ ...runtime, installation: { ...installation, contexts: [{ cloudId: environmentId }] } });
    expect(await call(panel, {})).toStrictEqual({ status: 'context' });
    getAppContext.mockReturnValueOnce({ ...runtime, installation: undefined });
    expect(await call(page, { locator })).toStrictEqual({ status: 'context' });
    expect(read).not.toHaveBeenCalled();
  });

  it('rejects edited links and client selectors without consulting Jira', async () => {
    const locator = await authorizedLink();
    for (const value of [locator.replace('10501', '10502'), locator + 'x', null, {}, ['10501'], '../10501', '9'.repeat(1000)]) {
      expect([{ status: 'context' }, { status: 'invalid' }]).toContainEqual(await call(page, { locator: value }));
    }
    for (const extra of [{ issueId: '10502' }, { issueKey: 'TEST-99' }, { accountId: 'admin' }, { cloudId }, { role: 'admin' }]) {
      expect(await call(page, { locator, ...extra })).toStrictEqual({ status: 'invalid' });
      expect(await call(panel, extra)).toStrictEqual({ status: 'invalid' });
    }
    expect(read).not.toHaveBeenCalled();
  });

  it('redacts missing consent, malformed JSON and substituted issue data', async () => {
    const locator = await authorizedLink();
    read.mockRejectedValueOnce(new Error('private consent detail'))
      .mockResolvedValueOnce({ status: 200, json: async () => { throw new Error('private response'); } })
      .mockResolvedValueOnce({ status: 200, json: async () => ({ ...issue, id: '10502', fields }) })
      .mockResolvedValueOnce({ status: 200, json: async () => ({ ...issue, key: 'TEST-99', fields }) });
    for (let i = 0; i < 3; i++) expect(await call(page, { locator })).toStrictEqual({ status: 'unavailable' });
    expect(await call(panel, {})).toStrictEqual({ status: 'unavailable' });
  });
});
