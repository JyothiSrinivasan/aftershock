import { types } from 'node:util';
import { validKey, validId } from './incident';

const inputKeys = ['issueKey', 'context'];
const metadataKeys = ['cloudId', 'moduleKey', 'jira'];
const jiraKeys = ['url', 'resourceType', 'issueKey', 'issueId', 'issueType', 'issueTypeId', 'projectKey', 'projectId'];
const objectLike = value => value !== null && ['object', 'function'].includes(typeof value);
const inspectable = value => objectLike(value) && !types.isProxy(value);
const category = value => value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;

// Diagnostics never evaluate getters, Proxy traps, toJSON, or unknown values.
// This helper is observational only; it must never be used to authorize reads.
function property(value, key) {
  if (!inspectable(value)) return { present: null, readable: false, type: 'unassessed' };
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  if (!descriptor) return { present: false, readable: true, type: 'undefined', value: undefined };
  if (!Object.hasOwn(descriptor, 'value')) return { present: true, readable: false, type: 'accessor' };
  return { present: true, readable: true, type: category(descriptor.value), value: descriptor.value };
}
function structure(value, allowed) {
  const result = { present: value !== undefined && value !== null, object: value !== null && typeof value === 'object',
    array: null, standardPrototype: null, nullPrototype: null, otherPrototype: null,
    unexpectedProperties: null, propertyScanComplete: false };
  if (!inspectable(value)) return result;
  result.array = Array.isArray(value);
  const prototype = Object.getPrototypeOf(value);
  result.standardPrototype = prototype === Object.prototype;
  result.nullPrototype = prototype === null;
  result.otherPrototype = !result.standardPrototype && !result.nullPrototype;
  // Avoid traversing an arbitrary custom/proxy prototype chain. Enumerate at
  // most 32 own enumerable properties, preserving the original string-key rule.
  // The engine may enumerate keys internally; this is not a transport-size cap.
  if (!result.standardPrototype && !result.nullPrototype) return result;
  let count = 0;
  result.unexpectedProperties = false;
  for (const key in value) {
    if (!Object.hasOwn(value, key)) continue;
    if (++count > 32) { result.unexpectedProperties = result.unexpectedProperties || null; return result; }
    if (!allowed.includes(key)) result.unexpectedProperties = true;
  }
  result.propertyScanComplete = true;
  return result;
}
const matchesShape = assessed => assessed.standardPrototype === true && assessed.propertyScanComplete
  ? assessed.unexpectedProperties === false : null;
const check = (field, predicate) => field.readable ? predicate(field.value) : null;
const validJiraValue = value => (typeof value === 'string' && value.length <= 1024) || Number.isSafeInteger(value);

export function structuralAssessment(input, site) {
  try {
    const inputStructure = structure(input, inputKeys);
    const key = property(input, 'issueKey');
    const context = property(input, 'context');
    const meta = context.readable ? context.value : undefined;
    const metadataStructure = structure(meta, metadataKeys);
    const cloud = property(meta, 'cloudId');
    const module = property(meta, 'moduleKey');
    const jiraField = property(meta, 'jira');
    const jira = jiraField.readable ? jiraField.value : undefined;
    const jiraStructure = structure(jira, jiraKeys);
    const jiraKey = property(jira, 'issueKey');
    const jiraId = property(jira, 'issueId');
    let jiraValuesValid = null;
    if (matchesShape(jiraStructure) === true) {
      const fields = jiraKeys.map(name => property(jira, name));
      if (fields.every(field => field.readable)) jiraValuesValid = fields.every((field, index) => {
        const descriptor = Object.getOwnPropertyDescriptor(jira, jiraKeys[index]);
        return !descriptor?.enumerable || validJiraValue(field.value);
      });
    }
    return {
      input: { ...inputStructure, issueKeyPresent: key.present, contextPresent: context.present,
        issueKeyType: key.type, contextType: context.type },
      metadata: { ...metadataStructure, cloudIdPresent: cloud.present, moduleKeyPresent: module.present,
        jiraPresent: jiraField.present, cloudIdType: cloud.type, moduleKeyType: module.type, jiraType: jiraField.type },
      jira: { ...jiraStructure, issueKeyPresent: jiraKey.present, issueIdPresent: jiraId.present,
        issueKeyType: jiraKey.type, issueIdType: jiraId.type },
      checks: { inputShape: matchesShape(inputStructure), issueKeyValid: check(key, validKey),
        metadataShape: matchesShape(metadataStructure), siteMatches: check(cloud, value => value === site),
        moduleMatches: check(module, value => value === 'read-aftershock'), jiraShape: matchesShape(jiraStructure),
        jiraValuesValid, jiraKeyMatches: key.readable && jiraKey.readable
          ? jiraKey.value === undefined || jiraKey.value === key.value : null,
        jiraIdValid: check(jiraId, value => value === undefined ||
          ((typeof value === 'string' || typeof value === 'number') && validId(String(value)))) },
    };
  } catch {
    return { assessmentUnavailable: true };
  }
}

// Called only after the unchanged original shape guard has already rejected.
// Splitting the reason cannot convert a rejection to an allowed request.
export function structuralRejection(input) {
  if (input === null || input === undefined) return 'input_missing';
  if (typeof input !== 'object') return 'input_nonobject';
  if (!types.isProxy(input) && Object.getPrototypeOf(input) === Object.prototype) return 'input_extra_fields';
  return 'input_prototype';
}
