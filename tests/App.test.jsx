import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { invoke } from '@forge/bridge';
import { App } from '../static/global-page/src/App';
import { ErrorBoundary } from '../static/global-page/src/ErrorBoundary';
import { CONNECTION_ERROR } from '../static/global-page/src/connection';

vi.mock('@forge/bridge', () => ({ invoke: vi.fn() }));
afterEach(cleanup);

describe('Aftershock foundation', () => {
  it('shows loading and empty states without presenting planned data as real', () => {
    vi.mocked(invoke).mockImplementation(() => new Promise(() => {}));
    render(<App />);
    expect(screen.getByText('Verifying resolver connection…')).toBeTruthy();
    expect(screen.getByText('No investigation selected')).toBeTruthy();
    expect(screen.getByText(/fictional. No live incidents/)).toBeTruthy();
    expect(screen.getByText('Workflow planned')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Check connection again' }).disabled).toBe(true);
  });
  it('validates actual bridge success', async () => {
    vi.mocked(invoke).mockResolvedValue('Hello, world!');
    render(<App />);
    expect(await screen.findByText('Resolver connection verified')).toBeTruthy();
    expect(screen.getByText(/not a product API or AI integration check/)).toBeTruthy();
  });
  it('shows safe errors, retries and recovers', async () => {
    vi.mocked(invoke).mockRejectedValueOnce(new Error('private-request')).mockResolvedValueOnce('Hello, world!');
    render(<App />);
    expect(await screen.findByText(CONNECTION_ERROR)).toBeTruthy();
    expect(screen.queryByText('private-request')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Retry connection' }));
    expect(await screen.findByText('Resolver connection verified')).toBeTruthy();
  });
  it('treats malformed output as an error rather than rendering it', async () => {
    vi.mocked(invoke).mockResolvedValue({ secret: 'private-response' });
    render(<App />);
    expect(await screen.findByText(CONNECTION_ERROR)).toBeTruthy();
    expect(screen.queryByText('private-response')).toBeNull();
  });
  it('switches perspective without inventing an investigation', async () => {
    vi.mocked(invoke).mockResolvedValue('Hello, world!');
    render(<App />);
    await screen.findByText('Resolver connection verified');
    fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
    expect(screen.getByRole('button', { name: 'Finance' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText(/Explainable exposure estimates/)).toBeTruthy();
    expect(screen.getByText('No investigation selected')).toBeTruthy();
  });
  it('ignores late responses after unmount', async () => {
    let complete;
    vi.mocked(invoke).mockImplementation(() => new Promise((resolve) => { complete = resolve; }));
    const view = render(<App />);
    await waitFor(() => expect(complete).toBeTypeOf('function'));
    view.unmount();
    await act(async () => complete('Hello, world!'));
    expect(screen.queryByText('Resolver connection verified')).toBeNull();
  });
  it('survives StrictMode effect cleanup and reconnection', async () => {
    vi.mocked(invoke).mockResolvedValue('Hello, world!');
    render(<React.StrictMode><App /></React.StrictMode>);
    expect(await screen.findByText('Resolver connection verified')).toBeTruthy();
  });
  it('provides a safe render failure message', () => {
    // React reports caught test errors internally; suppress only for this known
    // synthetic failure. Production code does not log the exception or props.
    vi.spyOn(console, 'error').mockImplementation(() => {});
    function BrokenView() { throw new Error('sensitive-render-context'); }
    const suppressExpectedError = (event) => {
      if (event.error?.message === 'sensitive-render-context') event.preventDefault();
    };
    window.addEventListener('error', suppressExpectedError);
    try {
      render(<ErrorBoundary><BrokenView /></ErrorBoundary>);
    } finally {
      window.removeEventListener('error', suppressExpectedError);
    }
    expect(screen.getByRole('alert').textContent).toContain('No operational action was performed');
    expect(screen.queryByText('sensitive-render-context')).toBeNull();
    expect(screen.getByRole('button', { name: 'Reload workspace' })).toBeTruthy();
  });
});
