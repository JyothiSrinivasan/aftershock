import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { invoke, view, rovo, router } from '@forge/bridge';
import { Investigator } from '../static/global-page/src/Investigator';
import { App } from '../static/global-page/src/App';
import { JiraWorkspace } from '../static/global-page/src/JiraWorkspace';
import { analyze } from '../src/incident';

vi.mock('@forge/bridge', () => ({
  router: { open: vi.fn() },
  rovo: { isEnabled: vi.fn(), open: vi.fn() },
  view: { createHistory: vi.fn(), theme: { enable: vi.fn() } }, invoke: vi.fn(),
}));

const site = '11111111-1111-4111-8111-111111111111';
const installationAri = { installationId: site };
const runtime = {
  appAri: { appId: site }, environmentAri: { environmentId: site },
  installationAri, installation: { ari: installationAri, contexts: [{ cloudId: site }] },
};
const context = {
  environmentId: site, cloudId: site, accountId: 'actor', installContext: 'ari:cloud:jira::site/' + site,
};
const issue = { key: 'ASH-7', id: '10001' };
const read = async () => ({ status: 200, json: async () => ({
  ...issue, fields: { issuetype: { name: 'Incident', subtask: false }, labels: ['aftershock-demo-novacloud-london'] },
}) });
let visit;
let location;
beforeEach(async () => {
  vi.clearAllMocks();
  const result = await analyze('jira-issue-panel', { context: { ...context, extension: { issue } }, payload: {} }, runtime, read);
  location = { pathname: result.path.slice(result.path.indexOf('/incident/')) };
  view.createHistory.mockResolvedValue({ location, listen: fn => { visit = fn; return () => {}; } });
  invoke.mockImplementation((name, payload) => name === 'getText' ? Promise.resolve('Hello, world!')
    : analyze('jira-global-page', { context, payload }, runtime, read));
});
afterEach(cleanup);

it('opens native Rovo only on request and keeps Trust evidence usable on failure', async () => {
  render(<JiraWorkspace />);
  await screen.findByText(/Jira ASH-7/);
  fireEvent.click(screen.getByRole('button', { name: 'Trust' }));
  expect(rovo.open).not.toHaveBeenCalled();
  rovo.isEnabled.mockResolvedValue(true);
  rovo.open.mockRejectedValueOnce(new Error('offline'));
  fireEvent.click(screen.getByText('Ask Rovo about Trust'));
  await screen.findByText(/Rovo unavailable/);
  expect(rovo.open).toHaveBeenCalledWith({ type: 'forge', agentName: 'AFTER SHOCK Investigator',
    agentKey: 'aftershock-investigator', prompt: expect.stringMatching(/^ASH-7 .*policy evidence/) });
  expect(screen.getByText('Inspect evidence limits')).toBeTruthy();
  rovo.isEnabled.mockResolvedValue(false);
  fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
  fireEvent.click(screen.getByText('Ask Rovo about Finance'));
  await screen.findByText(/Rovo unavailable/);
  expect(rovo.open).toHaveBeenCalledOnce();
  expect(screen.getByRole('button', { name: /Selective isolation/ })).toBeTruthy();
});

it('uses the panel route and server analysis with an independent Jira read and theme activation', async () => {
  render(<JiraWorkspace />);
  expect(await screen.findByText(/Jira ASH-7/)).toBeTruthy();
  expect(view.theme.enable).toHaveBeenCalledOnce();
  expect(invoke).toHaveBeenCalledWith('analyzeIncident', { locator: location.pathname.split('/').pop() });
  expect(screen.getByText('3 applications')).toBeTruthy();
  expect(screen.getByText('3 business services')).toBeTruthy();
  expect(screen.getByText(/Standby risk .*Settlement Hub/)).toBeTruthy();
  expect(screen.queryByText('Simulate NovaCloud incident')).toBeNull();
  await act(() => visit({ pathname: '/incident/bad' }));
  expect(screen.getByText(/link is invalid/)).toBeTruthy();
  expect(screen.queryByText('3 applications')).toBeNull();
});

it('never invokes protected operations or theme APIs in standalone mode', () => {
  render(<App standalone />);
  expect(invoke).not.toHaveBeenCalled();
  expect(view.createHistory).not.toHaveBeenCalled();
  expect(view.theme.enable).not.toHaveBeenCalled();
});

it('discards stale responses after access denial on another route', async () => {
  let finish;
  invoke.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }))
    .mockResolvedValueOnce({ status: 'denied' });
  render(<JiraWorkspace />);
  await waitFor(() => expect(finish).toBeTypeOf('function'));
  await act(() => visit({ pathname: location.pathname.replace('10001', '10002') }));
  await act(async () => finish({ status: 'unmapped' }));
  expect(screen.getByText(/access denied/)).toBeTruthy();
  expect(screen.queryByText('3 applications')).toBeNull();
});

it('retains Jira scope, traced application and strategy across decision lenses', async () => {
  render(<JiraWorkspace />);
  await screen.findByText(/Jira ASH-7/);
  fireEvent.click(screen.getByRole('button', { name: 'Trace Merchant Gateway' }));
  fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
  fireEvent.click(screen.getByRole('button', { name: /Selective isolation/ }));
  expect(screen.getByText(/1 application · 1 service/)).toBeTruthy();
  expect(screen.getByText('Still linked · Investment decision support')).toBeTruthy();
  expect(screen.getByText(/Original investigation/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Trust' }));
  expect(screen.queryByRole('button', { name: /Selective isolation/ })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
  expect(screen.getByRole('button', { name: /Selective isolation/ }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByText(/Jira ASH-7/)).toBeTruthy();
  expect(screen.getByLabelText('Inspect entity').value).toBe('APP-05');
  expect(screen.getByText(/Highlighted path: Merchant Gateway/)).toBeTruthy();
  await act(() => visit({ pathname: '/incident/invalid' }));
  expect(screen.queryByText(/What could each response cost/)).toBeNull();
});

it('withholds linked finances when the Jira mapping disappears or access fails', async () => {
  const locator = location.pathname.split('/').pop();
  const unmapped = async () => ({ status: 200, json: async () => ({
    ...issue, fields: { issuetype: { name: 'Incident', subtask: false }, labels: [] },
  }) });
  for (const [adapter, status] of [[unmapped, 'unmapped'], [async () => ({ status: 403 }), 'denied']]) {
    expect(await analyze('jira-global-page', { context, payload: { locator } }, runtime, adapter))
      .toStrictEqual({ status });
  }
});

for (const stage of ['isEnabled', 'open']) {
  it('bounds stalled Bridge ' + stage + ' and permits retry', async () => {
    vi.useFakeTimers();
    try {
      let finish;
      rovo.isEnabled.mockResolvedValue(true);
      rovo.open.mockResolvedValue(undefined);
      rovo[stage].mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
      render(<Investigator issueKey="ASH-2" lens="Trust" />);
      const button = screen.getByRole('button');
      await act(async () => fireEvent.click(button));
      expect(button.disabled).toBe(true);
      await act(async () => vi.advanceTimersByTimeAsync(8001));
      expect(screen.getByText(/Rovo unavailable/)).toBeTruthy();
      expect(button.disabled).toBe(false);
      await act(async () => finish(true));
      expect(rovo.open).toHaveBeenCalledTimes(stage === 'open' ? 1 : 0);
      expect(screen.getByText(/Rovo unavailable/)).toBeTruthy();
      await act(async () => fireEvent.click(button));
      expect(screen.queryByText(/Rovo unavailable/)).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
}

it('discards a pending availability check after lens change and sends selection hints', async () => {
  let finish;
  rovo.isEnabled.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; })).mockResolvedValue(true);
  render(<JiraWorkspace />);
  await screen.findByText(/Jira ASH-7/);
  await act(async () => fireEvent.click(screen.getByText('Ask Rovo about Cybersecurity')));
  fireEvent.click(screen.getByRole('button', { name: 'Trace Merchant Gateway' }));
  fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
  await act(async () => finish(true));
  expect(rovo.open).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /Selective isolation/ }));
  await act(async () => fireEvent.click(screen.getByText('Ask Rovo about Finance')));
  expect(rovo.open.mock.calls[0][0].prompt).toMatch(/^ASH-7 .*Unverified selection hints: Merchant Gateway \/ Selective isolation$/);
  expect(screen.getByRole('button', { name: /Selective isolation/ }).getAttribute('aria-pressed')).toBe('true');
});

it('requires explicit human confirmation and sends only the review binding and choice', async () => {
  const { settlement, compareTrust } = await import('../static/global-page/src/domain/trust');
  const { simulate } = await import('../static/global-page/src/domain/realities');
  const { original, current } = settlement(simulate(), 'jira:10001');
  const review = { status: 'ready', original, current, changes: compareTrust(original, current),
    independent: true, canReview: true, state: 'review required', fingerprint: 'a'.repeat(64) };
  render(<JiraWorkspace />);
  await screen.findByText(/Jira ASH-7/);
  invoke.mockResolvedValueOnce(review).mockResolvedValueOnce({ ...review, state: 'retained hold',
    canReview: false, decidedAt: '2026-12-21T00:00:00.000Z' });
  fireEvent.click(screen.getByRole('button', { name: 'Trust' }));
  const confirm = await screen.findByRole('button', { name: 'Confirm decision' });
  expect(confirm.disabled).toBe(true);
  fireEvent.click(screen.getByLabelText('Retain hold'));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(confirm);
  await screen.findByText(/Independent decision recorded/);
  expect(invoke).toHaveBeenLastCalledWith('reviewSettlement', { locator: location.pathname.split('/').pop(),
    fingerprint: review.fingerprint, decision: 'retained hold' });
  expect(screen.queryByText('Confirm decision')).toBeNull();
});

it('coordinates in the same Jira issue and discards readiness when refresh fails', async () => {
  const { readiness } = await import('../static/global-page/src/domain/recovery');
  const { simulate } = await import('../static/global-page/src/domain/realities');
  render(<JiraWorkspace />);
  await screen.findByText(/Jira ASH-7/);
  fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
  fireEvent.click(screen.getByRole('button', { name: /Full isolation/ }));
  invoke.mockResolvedValueOnce({ status: 'ready', ...readiness(simulate(), 'pending'),
    progress: { done: 1, total: 2 }, authorized: false }).mockRejectedValueOnce(new Error('offline'));
  fireEvent.click(screen.getByRole('button', { name: 'Recovery' }));
  expect(await screen.findByText('Recovery blocked')).toBeTruthy();
  expect(screen.getByText(/0 of 3 services still linked/)).toBeTruthy();
  expect(screen.getByText(/1 of 2 visible subtasks/)).toBeTruthy();
  expect(screen.queryByText('Approve modeled recovery')).toBeNull();
  await act(async () => fireEvent.click(screen.getByText('Open ASH-7 in Jira')));
  expect(router.open).toHaveBeenCalledWith({ target: 'issue', issueKey: 'ASH-7' });
  fireEvent.click(screen.getByText('Refresh evidence'));
  expect(await screen.findByRole('alert')).toBeTruthy();
  expect(screen.queryByText(/visible subtasks/)).toBeNull();
});
