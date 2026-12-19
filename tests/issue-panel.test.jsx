import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { invoke, router } from '@forge/bridge';
import '../src/frontend/main-ui-kit/jira-issue-panel';

// Render a test-only semantic substitute for the native host. This checks
// interaction wiring, never Forge rendering or Jira permissions.
const host = vi.hoisted(() => ({}));
vi.mock('@forge/bridge', () => ({ invoke: vi.fn(), router: { navigate: vi.fn() } }));
vi.mock('@forge/react', () => ({
  default: { render: element => { host.panel = element; } },
  useProductContext: () => ({ extension: { issue: { key: 'ASH-7', id: '10001' } } }),
  Button: ({ children, isDisabled, onClick }) => <button disabled={isDisabled} onClick={onClick}>{children}</button>,
  Image: 'img', Inline: ({ children }) => <div>{children}</div>, Heading: 'h2', Stack: 'div', SectionMessage: 'section', Text: 'p', Strong: 'strong',
}));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

it('analyzes only on demand, keeps evidence collapsed and navigates with the returned route', async () => {
  invoke.mockResolvedValue({ status: 'ready', key: 'ASH-7', applications: ['Settlement Hub'],
    services: ['Settlement coordination'], shared: ['Settlement Hub'], target: 'NC-LDN-1', version: 'meridian-v1', path: '/jira/apps/test' });
  router.navigate.mockResolvedValue();
  render(host.panel);
  expect(screen.getByRole('img', { name: 'AFTER SHOCK' })).toBeTruthy();
  expect(invoke).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Analyze business impact'));
  expect(await screen.findByText(/same London site/)).toBeTruthy();
  expect(invoke).toHaveBeenCalledWith('analyzeIncident', {});
  expect(screen.queryByText(/NC-LDN-1/)).toBeNull();
  fireEvent.click(screen.getByText('Show technical evidence'));
  expect(screen.getByText(/NC-LDN-1/)).toBeTruthy();
  fireEvent.click(screen.getByText('Open full investigation'));
  await waitFor(() => expect(router.navigate).toHaveBeenCalledWith('/jira/apps/test'));
});

it('redacts host errors and withholds navigation', async () => {
  invoke.mockRejectedValue(new Error('private host data'));
  render(host.panel);
  fireEvent.click(screen.getByText('Analyze business impact'));
  expect(await screen.findByText(/Jira information is unavailable/)).toBeTruthy();
  expect(screen.queryByText(/private host data|Open full investigation/)).toBeNull();
});
