export const CONNECTION_TIMEOUT_MS = 10000;
export const CONNECTION_ERROR = 'Forge connection could not be verified. Retry from the Jira app page.';

// This is deliberately the exact starter contract, not an AI response or a
// health claim about Jira APIs. Reject unexpected types/content before display.
export function validateConnectionResponse(value) {
  if (typeof value !== 'string' || value.length > 128 || value !== 'Hello, world!') {
    throw new Error(CONNECTION_ERROR);
  }
  return value;
}

// Forge invoke cannot be aborted here. A timeout bounds UI waiting; cleanup
// ignores late completion and clears timers without pretending to cancel Forge.
export function checkConnection({ signal, invokeResolver } = {}) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let timer;
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      if (error) reject(new Error(CONNECTION_ERROR));
      else resolve(value);
    };
    const abort = () => finish(true);
    if (signal?.aborted) {
      finish(true);
      return;
    }
    signal?.addEventListener('abort', abort, { once: true });
    timer = setTimeout(() => finish(true), CONNECTION_TIMEOUT_MS);
    Promise.resolve()
      .then(async () => {
        if (settled) return undefined;
        // Bridge initialization itself throws outside Forge. Keep it inside
        // the same timeout and error boundary as the resolver call.
        const invoke = invokeResolver ?? (await import('@forge/bridge')).invoke;
        if (settled) return undefined;
        return invoke('getText', { example: 'my-invoke-variable' });
      })
      .then((value) => {
        if (!settled) finish(false, validateConnectionResponse(value));
      })
      .catch(() => finish(true));
  });
}
