import { useEffect, useState } from 'react';
import { checkConnection, CONNECTION_ERROR } from './connection';

export function useConnection(attempt, standalone) {
  const [connection, setConnection] = useState({ status: 'loading' });
  useEffect(() => {
    if (standalone) return;
    let active = true;
    const controller = new AbortController();
    setConnection({ status: 'loading' });
    checkConnection({ signal: controller.signal }).then(
      () => { if (active) setConnection({ status: 'connected' }); },
      () => { if (active) setConnection({ status: 'error', message: CONNECTION_ERROR }); },
    );
    // StrictMode remounts, retries and navigation must not receive stale results.
    return () => { active = false; controller.abort(); };
  }, [attempt, standalone]);
  return standalone ? { status: 'offline' } : connection;
}
