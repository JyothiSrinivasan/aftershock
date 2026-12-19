import React from 'react';
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../static/global-page/src/App';
import { CONNECTION_ERROR } from '../static/global-page/src/connection';

// Deliberately load the real package without a Forge host or bridge mock.
afterEach(cleanup);

it('renders the synthetic preview without claiming connectivity', () => {
  render(<App standalone />);
  expect(screen.getByText(/Standalone local preview/)).toBeTruthy();
  expect(screen.getByText(/Forge is unavailable/)).toBeTruthy();
  expect(screen.queryByRole('button', { name: /connection/i })).toBeNull();
  expect(screen.queryByText('Resolver connection verified')).toBeNull();
});

it('contains bridge initialization failure in the connection panel', async () => {
  render(<App />);
  expect(await screen.findByText(CONNECTION_ERROR)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Simulate NovaCloud incident' })).toBeTruthy();
});

it('keeps incident totals separate from an unknown application and flags standby risk immediately', () => {
  render(<App standalone />);
  fireEvent.click(screen.getByRole('button', { name: 'Simulate NovaCloud incident' }));
  expect(screen.getByText(/Standby risk .*Settlement Hub/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText('Inspect entity'), { target: { value: 'APP-06' } });
  expect(screen.getByText('Claims Workbench', { selector: 'h3' })).toBeTruthy();
  expect(screen.getByText(/Safety remains unknown/)).toBeTruthy();
  expect(screen.getByText('3 applications')).toBeTruthy();
  expect(screen.getByText('3 business services')).toBeTruthy();
  expect(screen.queryByText('Trace Claims Workbench')).toBeNull();
});

it('explains provider exposure and keeps evidence collapsed until requested', () => {
  render(<App standalone />);
  fireEvent.click(screen.getByText('Simulate NovaCloud incident'));
  fireEvent.click(screen.getByText('Trace Portfolio Insight'));
  expect(screen.getByText(/Depends on FinAssist inference/)).toBeTruthy();
  const evidence = screen.getByText(/Technical evidence/).closest('details');
  expect(evidence.open).toBe(false);
  fireEvent.click(evidence.querySelector('summary'));
  expect(evidence.open).toBe(true);
  expect(evidence.textContent).toContain('APP-09');
});
