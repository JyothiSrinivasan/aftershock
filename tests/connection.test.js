import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkConnection, CONNECTION_ERROR, CONNECTION_TIMEOUT_MS, validateConnectionResponse } from '../static/global-page/src/connection';

vi.mock('@forge/bridge', () => ({ invoke: vi.fn() }));
afterEach(() => vi.useRealTimers());

describe('starter response schema', () => {
  it('accepts only the compatible starter contract', () => {
    expect(validateConnectionResponse('Hello, world!')).toBe('Hello, world!');
  });
  it.each([undefined, null, {}, [], 1, '', 'Unexpected', '<script>untrusted</script>', 'x'.repeat(129)])('rejects invalid response %j', (value) => {
    expect(() => validateConnectionResponse(value)).toThrow(CONNECTION_ERROR);
  });
});

describe('bounded bridge adapter', () => {
  it('uses the original resolver name and payload', async () => {
    const invokeResolver = vi.fn().mockResolvedValue('Hello, world!');
    await expect(checkConnection({ invokeResolver })).resolves.toBe('Hello, world!');
    expect(invokeResolver).toHaveBeenCalledWith('getText', { example: 'my-invoke-variable' });
  });
  it('redacts rejected and synchronously thrown errors', async () => {
    for (const invokeResolver of [() => Promise.reject(new Error('sensitive-context')), () => { throw new Error('sensitive-context'); }]) {
      await expect(checkConnection({ invokeResolver })).rejects.toThrow(CONNECTION_ERROR);
    }
  });
  it('rejects malformed resolver output', async () => {
    await expect(checkConnection({ invokeResolver: () => ({ message: 'Hello, world!' }) })).rejects.toThrow(CONNECTION_ERROR);
  });
  it('times out and safely ignores a late completion', async () => {
    vi.useFakeTimers();
    let complete;
    const pending = checkConnection({ invokeResolver: () => new Promise((resolve) => { complete = resolve; }) });
    const assertion = expect(pending).rejects.toThrow(CONNECTION_ERROR);
    await vi.advanceTimersByTimeAsync(CONNECTION_TIMEOUT_MS);
    await assertion;
    complete('Hello, world!');
    await Promise.resolve();
    expect(vi.getTimerCount()).toBe(0);
  });
  it('cleans up an aborted request and does not invoke when already aborted', async () => {
    const controller = new AbortController();
    controller.abort();
    const invokeResolver = vi.fn();
    await expect(checkConnection({ signal: controller.signal, invokeResolver })).rejects.toThrow(CONNECTION_ERROR);
    expect(invokeResolver).not.toHaveBeenCalled();
  });
  it('settles an in-flight abort without waiting for Forge', async () => {
    vi.useFakeTimers();
    const controller = new AbortController();
    const pending = checkConnection({ signal: controller.signal, invokeResolver: () => new Promise(() => {}) });
    const assertion = expect(pending).rejects.toThrow(CONNECTION_ERROR);
    await Promise.resolve();
    controller.abort();
    await assertion;
    expect(vi.getTimerCount()).toBe(0);
  });
});
