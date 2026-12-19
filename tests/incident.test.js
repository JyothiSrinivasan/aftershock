import { describe, expect, it, vi } from 'vitest';
import { analyze } from '../src/incident';
import { incidentResolver } from '../src/jira-read';
import api, { getAppContext } from '@forge/api';

vi.mock('@forge/api', () => ({
  default: { asUser: vi.fn() }, getAppContext: vi.fn(),
  route: (parts, id) => parts[0] + id + parts[1],
}));

const panel = 'jira-issue-panel';
const page = 'jira-global-page';
const cloudId = '11111111-1111-4111-8111-111111111111';
const installationId = '22222222-2222-4222-8222-222222222222';
const runtime = {
  installationAri: { installationId }, installation: { ari: { installationId }, contexts: [{ cloudId }] },
  appAri: { appId: cloudId }, environmentAri: { environmentId: installationId },
};
const issue = { id: '10123', key: 'ASH-7' };
const context = { environmentId: installationId, accountId: 'actor', cloudId,
  installContext: 'ari:cloud:jira::site/' + cloudId, extension: { issue } };
const label = 'aftershock-demo-novacloud-london';
const fields = { issuetype: { name: 'Incident', subtask: false }, labels: [label] };
const ok = (data = { ...issue, fields }) => ({ status: 200, json: async () => data });
const request = { context, payload: {} };

describe('Jira user read and deterministic demo mapping', () => {
  it('uses only the invoking user and requests minimal fields', async () => {
    getAppContext.mockReturnValue(runtime);
    const requestJira = vi.fn().mockResolvedValue(ok());
    api.asUser.mockReturnValue({ requestJira });
    const result = await incidentResolver(panel)(request);
    expect(api.asUser).toHaveBeenCalledWith();
    expect(requestJira).toHaveBeenCalledWith('/rest/api/3/issue/10123?fields=issuetype,labels');
    expect(result.applications).toHaveLength(3);
    expect(result.services).toHaveLength(3);
    expect(result.services).toContain('Payment settlement coordination');
    expect(result.shared).toEqual(['Settlement Hub']);
    expect(result.key).toBe(issue.key);
  });

  it('rechecks the same locator in the global page, including revocation and installation changes', async () => {
    const read = vi.fn().mockResolvedValue(ok());
    const first = await analyze(panel, request, runtime, read);
    const link = { context: { ...context, extension: {} }, payload: { locator: first.path.split('/').pop() } };
    const linked = await analyze(page, link, runtime, read);
    expect(linked).toMatchObject(first);
    expect(first.trace).toBeUndefined();
    expect(linked.trace.targetId).toBe(first.target);
    read.mockResolvedValue({ status: 403 });
    expect(await analyze(page, link, runtime, read)).toEqual({ status: 'denied' });
    const other = { installationId: cloudId };
    expect(await analyze(page, link, { ...runtime, installationAri: other,
      installation: { ...runtime.installation, ari: other } }, read)).toEqual({ status: 'invalid' });
    expect(read).toHaveBeenCalledTimes(3);
  });

  it.each([null, {}, { ...context, accountType: 'anonymous' }, { ...context, installation: { ari: { installationId: cloudId } } }, { ...context, accountId: '' }, { ...context, environmentId: cloudId },
    { ...context, cloudId: installationId }, { ...context, installContext: 'wrong' },
    { ...context, extension: { issue: { ...issue, id: '../abc' } } }])('rejects missing or inconsistent context %#', async invalid => {
    const read = vi.fn();
    expect((await analyze(panel, { context: invalid, payload: {} }, runtime, read)).status).not.toBe('ready');
    expect(read).not.toHaveBeenCalled();
  });

  it.each([{ accountId: 'other' }, { cloudId }, { role: 'admin' }, { issueKey: 'ASH-7' }, [], null])
    ('rejects untrusted payload %# before reading', async payload => {
      const read = vi.fn();
      expect(await analyze(panel, { context, payload }, runtime, read)).toEqual({ status: 'invalid' });
      expect(read).not.toHaveBeenCalled();
    });

  it.each([401, 403, 404, 429, 500])('redacts HTTP %i', async status => {
    expect(await analyze(panel, request, runtime, async () => ({ status })))
      .toEqual({ status: status < 410 ? 'denied' : 'unavailable' });
  });

  it.each([[{ ...fields, labels: [] }, 'unmapped'], [{ ...fields, labels: [label, 'aftershock-demo-other'] }, 'unmapped'],
    [{ ...fields, issuetype: { name: 'Task', subtask: false } }, 'unsupported'],
    [{ ...fields, labels: null }, 'unavailable'], [null, 'unavailable']])('returns no analysis for invalid mapping %#', async (value, status) => {
    expect(await analyze(panel, request, runtime, async () => ok({ ...issue, fields: value }))).toEqual({ status });
  });

  it('rejects mismatched issue data, missing installation and exceptions without leaking details', async () => {
    expect(await analyze(panel, request, runtime, async () => ok({ ...issue, id: '99', fields }))).toEqual({ status: 'unavailable' });
    expect(await analyze(panel, request, { ...runtime, installation: null }, vi.fn())).toEqual({ status: 'context' });
    expect(await analyze(panel, request, runtime, async () => { throw new Error('private detail'); })).toEqual({ status: 'unavailable' });
  });
});
