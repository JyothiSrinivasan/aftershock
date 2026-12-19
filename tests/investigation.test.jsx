import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../static/global-page/src/App';
import { graph, initialInvestigation, investigationReducer, deriveInvestigation } from '../static/global-page/src/domain/workspace';
vi.mock('@forge/bridge', () => ({ invoke: vi.fn().mockResolvedValue('Hello, world!') }));
afterEach(cleanup);
const select = (id) => fireEvent.change(screen.getByLabelText('Inspect entity'), { target: { value: id } });

describe('unified synthetic investigation', () => {
  it('selects divisions, vendors, apps and services with actual metadata', () => {
    render(<App />);
    for (const [id, name] of [['DIV-PAY', 'Meridian Pay'], ['V-CLAIM', 'ClaimSync'], ['APP-06', 'Claims Workbench'], ['SVC-06', 'Claims processing']]) {
      select(id);
      expect(screen.getByRole('heading', { name, level: 3 })).toBeTruthy();
      expect(screen.getByRole('group', { name: 'Selected entity dependency map' })).toBeTruthy();
    }
    expect(screen.getByText('Claims technology owner')).toBeTruthy();
  });
  it('simulates graph-derived incident exposure, highlights real paths and preserves context across lenses', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Simulate NovaCloud incident' }));
    expect(screen.getByText('3 applications')).toBeTruthy();
    expect(screen.getByText(/3 business services · 2 via primary provider · 1 via another application/)).toBeTruthy();
    expect(screen.getByText(/Reported incident · NC-LDN-1 only/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Trace Merchant Gateway' }));
    expect(screen.getByLabelText('Inspect entity').value).toBe('APP-05');
    expect(screen.getByText(/Highlighted path: Merchant Gateway → Settlement Hub/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Recovery' }));
    expect(screen.getByLabelText('Inspect entity').value).toBe('APP-05');
    expect(screen.getByText(/Highlighted path: Merchant Gateway → Settlement Hub/)).toBeTruthy();
    expect(screen.queryByText('Confirmed compromise')).toBeNull();
  });
  it('finds shared infrastructure and highlights standby path without activating it', () => {
    render(<App />);
    select('APP-04');
    fireEvent.click(screen.getByRole('button', { name: 'Compare primary and backup infrastructure' }));
    expect(screen.getByRole('heading', { name: 'Shared infrastructure discovered' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Highlight backup path to NC-LDN-1' }));
    expect(screen.getByText('Highlighted path: Settlement Hub → DataSphere settlement → NC-LDN-1')).toBeTruthy();
    expect(screen.getByText(/not a failover test, health verification or recovery authorization/)).toBeTruthy();
    select('APP-06');
    expect(screen.queryByRole('heading', { name: 'Shared infrastructure discovered' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Compare primary and backup infrastructure' }));
    expect(screen.getByRole('heading', { name: 'No shared infrastructure in this model' })).toBeTruthy();
  });
  it('supports keyboard node activation and native selection alternatives', () => {
    render(<App />);
    select('APP-04');
    const map = screen.getByRole('group', { name: 'Selected entity dependency map' });
    fireEvent.keyDown(within(map).getByRole('button', { name: 'Select SwiftBridge settlement, Unknown' }), { key: 'Enter' });
    expect(screen.getByLabelText('Inspect entity').value).toBe('CAP-SWIFT-SETTLEMENT');
  });
  it('resets incident, selection, comparison and highlights without resetting the lens', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Simulate NovaCloud incident' }));
    select('APP-04');
    fireEvent.click(screen.getByRole('button', { name: 'Compare primary and backup infrastructure' }));
    fireEvent.click(screen.getByRole('button', { name: 'Highlight primary path to NC-LDN-1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Finance' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset synthetic investigation' }));
    expect(screen.getByLabelText('Inspect entity').value).toBe('');
    expect(screen.getByText('No investigation selected')).toBeTruthy();
    expect(screen.queryByText('3 applications')).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Shared infrastructure discovered' })).toBeNull();
    expect(screen.queryByText(/Highlighted path:/)).toBeNull();
    expect(screen.getByRole('button', { name: 'Finance' }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('local consistency reducer, not authorization', () => {
  it('rejects invalid entity/path actions and preserves frozen baseline', () => {
    const state = investigationReducer(initialInvestigation, { type: 'simulate' });
    expect(investigationReducer(state, { type: 'select', id: 'MISSING' })).toBe(state);
    expect(investigationReducer(state, { type: 'highlight', path: ['APP-04', 'V-NOVA'] })).toBe(state);
    expect(investigationReducer(state, { type: 'compare' })).toBe(state);
    const reset = investigationReducer(state, { type: 'reset' });
    expect(reset).toEqual(initialInvestigation);
    expect(deriveInvestigation(reset).applications).toEqual([]);
    expect(graph.nodes.get('APP-04').primaryId).toBe('CAP-SWIFT-SETTLEMENT');
  });
});
