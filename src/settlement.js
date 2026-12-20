import { createHash } from 'node:crypto';
import { analyze } from './incident';
import { compareTrust, settlement } from '../static/global-page/src/domain/trust';

function canonical(value, key) {
  if (Array.isArray(value)) {
    const items = ['affected', 'evidence'].includes(key) ? [...value].sort() : value;
    return items.map(item => canonical(item));
  }
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.keys(value).sort().map(name => [name, canonical(value[name], name)]));
  return value;
}

export const fingerprint = snapshot => createHash('sha256')
  .update(JSON.stringify(canonical(snapshot))).digest('hex');

const decisions = ['approved', 'rejected', 'retained hold'];
const actorId = value => typeof value === 'string' && value.length <= 256 && !!value.trim();

// A checksum catches accidental record changes. Storage access control remains
// essential because anyone able to rewrite a record could recompute this value.
function intact({ eventHash, ...event }) {
  return eventHash === fingerprint(event);
}

// The store must provide installation-scoped reads and atomic create-only writes.
// A review is terminal for this incident and material context. Nothing moves money.
export async function reviewSettlement(request, runtime, ports, project) {
  const closed = { status: 'unavailable', canProgress: false };
  try {
    const { context, payload } = request;
    if (context.accountType !== 'licensed') return closed;
    if (!payload || Object.getPrototypeOf(payload) !== Object.prototype ||
        !Object.hasOwn(payload, 'locator') || !actorId(context.accountId)) return closed;
    const writing = Object.hasOwn(payload, 'decision');
    if (Object.keys(payload).length !== (writing ? 3 : 1) || (writing &&
        (!decisions.includes(payload.decision) || typeof payload.fingerprint !== 'string' ||
        !/^[0-9a-f]{64}$/.test(payload.fingerprint)))) return closed;

    // Reuse the locator, installation, issue access and unique label checks.
    // Capture creator from that same Jira response, never from resolver inputs.
    let creator;
    let issueId;
    let subtasks;
    const analysis = await analyze('jira-global-page', { context, payload: { locator: payload.locator } },
      runtime, async id => {
        const response = await ports.issue(id);
        return { status: response.status, json: async () => {
          const data = await response.json();
          creator = data.fields?.creator?.accountId;
          issueId = data.id;
          subtasks = data.fields?.subtasks;
          return data;
        } };
      });
    if (analysis.status !== 'ready' || !actorId(creator)) return closed;
    const { original, current } = settlement(analysis.finance, 'jira:' + issueId);
    const changes = compareTrust(original, current);
    current.authorization.status = changes.length ? 'review required' : 'approved';
    const originalHash = fingerprint(original);
    const digest = fingerprint({ originalHash, current, locator: payload.locator, requester: creator });
    const key = 'settlement-v1:' + digest;
    const actor = context.accountId;
    const independent = actor !== creator;
    if (writing && (!independent || payload.fingerprint !== digest || !changes.length)) return closed;
    const eligible = independent && await ports.permission(issueId) === true;
    if (writing && !eligible) return closed;

    let record = await ports.get(key);
    if (writing) {
      if (record !== undefined) return { status: 'conflict', canProgress: false };
      record = { original, current, originalHash, digest, requester: creator, reviewer: actor,
        locator: payload.locator, decision: payload.decision, decidedAt: new Date().toISOString(),
        permission: 'ADMINISTER_PROJECTS' };
      record.eventHash = fingerprint(record);
      // Never rely on the previous read for concurrency control.
      await ports.create(key, record);
    }
    if (record !== undefined && (!record || !intact(record) || record.digest !== digest ||
        record.originalHash !== originalHash || fingerprint(record.original) !== originalHash ||
        fingerprint(record.current) !== fingerprint(current) || record.requester !== creator ||
        record.locator !== payload.locator || record.permission !== 'ADMINISTER_PROJECTS' ||
        !actorId(record.reviewer) || record.reviewer === creator || !decisions.includes(record.decision) ||
        new Date(record.decidedAt).toISOString() !== record.decidedAt)) return closed;
    const state = record?.decision ?? current.authorization.status;
    const view = { status: 'ready', state, canProgress: state === 'approved',
      canReview: eligible && state === 'review required', independent, originalHash,
      fingerprint: digest, original, current, changes, decidedAt: record?.decidedAt ?? null };
    // This optional server projection is never supplied by a client. Recovery
    // gets the validated context without another issue lookup or identity DTO.
    return project ? await project({ view, analysis, creator, eligible, record, subtasks }) : view;
  } catch {
    // A racing write, failed permission check or unavailable store grants nothing.
    return closed;
  }
}
