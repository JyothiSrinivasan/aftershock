import { fingerprint, reviewSettlement } from './settlement';
import { readiness } from '../static/global-page/src/domain/recovery';

const closed = { status: 'unavailable', authorized: false };
const validTime = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) &&
  new Date(value).toISOString() === value;
const freshAt = time => validTime(time) && Date.parse(time) <= Date.now() &&
  Date.now() - Date.parse(time) < 3600000;

// Jira coordination is informational. Never treat Done as verified evidence.
function progress(tasks) {
  if (!Array.isArray(tasks) || tasks.length > 100 ||
    tasks.some(task => typeof task?.fields?.status?.statusCategory?.key !== 'string')) return null;
  return { total: tasks.length, done: tasks.filter(task => task.fields.status.statusCategory.key === 'done').length };
}

// No operational attestation source is connected in M7. Only controlled unit
// tests supply a complete set of observations. Never accept them via Bridge.
export async function evaluateRecovery({ view, analysis, creator, eligible, record, subtasks },
  actor, submission, store, observation) {
  const financial = view.canProgress && view.state === 'approved' && record?.decision === 'approved' &&
    record.digest === view.fingerprint && record.reviewer !== creator && record.decidedAt === view.decidedAt
    ? 'verified' : ['rejected', 'retained hold'].includes(view.state) ? 'failed' : 'pending';
  const fresh = observation && observation.binding === view.fingerprint &&
    freshAt(observation.checkedAt) && observation.checks;
  const assessment = readiness(analysis.finance, financial, fresh ? observation.checks : {});
  const digest = fingerprint({ policy: 'recovery-v1', settlement: view.fingerprint,
    decision: record?.eventHash ?? null, baseline: analysis.finance.history,
    routes: analysis.finance.shared, observation: fresh ? observation : null, rows: assessment.rows });
  const key = 'recovery-v1:' + digest;
  const independent = eligible === true && typeof actor === 'string' && !!actor.trim() && actor !== creator;
  if (submission && (!assessment.eligible || !independent || submission !== digest)) return closed;
  let approval;
  if (assessment.eligible) {
    approval = await store.get(key);
    if (submission) {
      if (approval !== undefined || !freshAt(observation.checkedAt)) return closed;
      const event = { digest, reviewer: actor, requester: creator, approvedAt: new Date().toISOString(),
        settlement: view.fingerprint, financialEvent: record.eventHash, observation };
      approval = { ...event, eventHash: fingerprint(event) };
      await store.create(key, approval);
    }
    if (approval !== undefined) {
      const { eventHash, ...event } = approval;
      if (eventHash !== fingerprint(event) || event.digest !== digest || event.requester !== creator ||
          typeof event.reviewer !== 'string' || !event.reviewer.trim() || event.reviewer === creator ||
          event.settlement !== view.fingerprint || event.financialEvent !== record.eventHash ||
          fingerprint(event.observation) !== fingerprint(observation) || !validTime(event.approvedAt)) return closed;
    }
    if (!freshAt(observation.checkedAt)) return closed;
  }
  const authorized = assessment.eligible && !!approval;
  return { status: 'ready', rows: assessment.rows, authorized, fingerprint: digest,
    canApprove: assessment.eligible && independent && !authorized, progress: progress(subtasks),
    approvedAt: approval?.approvedAt ?? null };
}

export async function reviewRecovery(request, runtime, ports) {
  try {
    const { payload, context } = request;
    if (!payload || Object.getPrototypeOf(payload) !== Object.prototype || !Object.hasOwn(payload, 'locator')) return closed;
    const writing = Object.hasOwn(payload, 'approveFingerprint');
    if (Object.keys(payload).length !== (writing ? 2 : 1) || (writing &&
        (typeof payload.approveFingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(payload.approveFingerprint)))) return closed;
    // Only forward a read to the M6 boundary. No settlement writes through this resolver.
    const response = await reviewSettlement({ context, payload: { locator: payload.locator } }, runtime, ports,
      verified => evaluateRecovery(verified, context.accountId, writing ? payload.approveFingerprint : null, ports));
    return response.status === 'ready' ? response : closed;
  } catch {
    return closed;
  }
}
