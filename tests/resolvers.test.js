import { describe, expect, it, vi } from 'vitest';

vi.mock('@forge/api', () => ({ default: {}, route: vi.fn(), getAppContext: vi.fn() }));

// Capture registration without depending on Forge's deployed invocation envelope.
vi.mock('@forge/resolver', () => ({
  default: class Resolver {
    definitions = {};
    define(name, callback) { this.definitions[name] = callback; }
    getDefinitions() { return this.definitions; }
  },
}));

describe('preserved resolver behavior', () => {
  it.each(['jira-global-page', 'jira-issue-panel'])('%s returns the exact starter greeting without logging', async (name) => {
    const log = vi.spyOn(console, 'log');
    const { handler } = name === 'jira-global-page'
      ? await import('../src/resolvers/jira-global-page.js')
      : await import('../src/resolvers/jira-issue-panel.js');
    expect(Object.keys(handler)).toEqual(name === 'jira-global-page'
      ? ['getText', 'analyzeIncident', 'reviewSettlement', 'reviewRecovery'] : ['getText', 'analyzeIncident']);
    expect(handler.getText({ payload: { sensitive: 'not-for-logs' } })).toBe('Hello, world!');
    expect(log).not.toHaveBeenCalled();
  });
});
