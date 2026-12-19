import { describe, expect, it } from 'vitest';
import { unavailableInvestigationOperation } from '../src/security/investigation-boundary';

describe('unavailable future data/action boundary (not implemented tenant isolation)', () => {
  it.each([
    undefined, null, {}, { payload: { role: 'admin', accountId: 'spoofed' } },
    { payload: { cloudId: 'tenant-b' }, context: { cloudId: 'tenant-a', accountId: 'actor' } },
    { payload: { installContext: 'another-installation' }, context: { installContext: 'trusted-installation' } },
    { payload: { operation: 'authorizeRecovery' } },
  ])('denies every caller and malformed/forged scope %j', (request) => {
    expect(() => unavailableInvestigationOperation(request)).toThrow('Investigation service unavailable.');
  });
});
