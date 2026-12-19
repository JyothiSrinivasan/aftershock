import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { invoke, view } from '@forge/bridge';
import { App } from '../static/global-page/src/App';
import { JiraWorkspace } from '../static/global-page/src/JiraWorkspace';
import { analyze } from '../src/incident';

vi.mock('@forge/bridge', () => ({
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
