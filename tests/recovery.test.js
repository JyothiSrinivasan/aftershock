// @vitest-environment node
import { expect, it, vi } from 'vitest';
import { evaluateRecovery } from '../src/recovery';
import { simulate } from '../static/global-page/src/domain/realities';

// This independent route and complete evidence exist only in this unit fixture.
// The installed resolver cannot substitute client or AI assertions for them.
function fixture() {
  const finance = simulate();
  finance.shared = [];
  finance.scenarios.find(item => item.id === 'standby').blocked = false;
  const time = new Date().toISOString();
  const binding = 'c'.repeat(64);
  const verified = { creator: 'requester', eligible: true, analysis: { finance },
    view: { fingerprint: binding, state: 'approved', canProgress: true, decidedAt: time },
    record: { decision: 'approved', reviewer: 'finance', digest: binding, decidedAt: time, eventHash: 'f'.repeat(64) } };
  const observation = { binding, checkedAt: time,
    checks: { integrity: 'verified', containment: 'verified', exposure: 'verified', backup: 'verified' } };
  const records = new Map();
  const store = { get: async key => records.get(key), create: vi.fn(async (key, event) => {
    if (records.has(key)) throw new Error('conflict');
    records.set(key, structuredClone(event));
  }) };
  const run = (digest, actor = 'independent') => evaluateRecovery(verified, actor, digest, store, observation);
  return { verified, observation, records, store, run };
}

it.each([
  ['missing containment', f => delete f.observation.checks.containment],
  ['untested standby', f => delete f.observation.checks.backup],
  ['shared standby', f => { f.verified.analysis.finance = simulate(); }],
  ['failed integrity', f => { f.observation.checks.integrity = 'failed'; }],
  ['pending assessment', f => { f.observation.checks.exposure = 'pending'; }],
  ['expired evidence', f => { f.observation.checkedAt = new Date(0).toISOString(); }],
  ['stale financial approval', f => { f.verified.record.digest = 'other'; }],
  ['missing financial approval', f => delete f.verified.record],
])('blocks %s even when a prior review was eligible', async (_name, change) => {
  const f = fixture();
  const before = await f.run();
  expect(before.canApprove).toBe(true);
  change(f);
  expect(await f.run()).toMatchObject({ canApprove: false, authorized: false });
  expect((await f.run(before.fingerprint)).authorized).toBe(false);
  expect(f.store.create).not.toHaveBeenCalled();
});

it('requires a different authorized human and validates the stored decision on each read', async () => {
  const f = fixture();
  const { fingerprint } = await f.run();
  expect((await f.run(fingerprint, 'requester')).authorized).toBe(false);
  f.verified.eligible = false;
  expect((await f.run(fingerprint)).authorized).toBe(false);
  f.verified.eligible = true;
  expect((await f.run('a'.repeat(64))).authorized).toBe(false);
  expect((await f.run(fingerprint)).authorized).toBe(true);
  expect((await f.run()).authorized).toBe(true);
  expect((await f.run(fingerprint, 'another')).authorized).toBe(false);
  expect(f.store.create).toHaveBeenCalledOnce();
  const record = [...f.records.values()][0];
  record.observation.checks.integrity = 'failed';
  expect((await f.run()).authorized).toBe(false);
});
