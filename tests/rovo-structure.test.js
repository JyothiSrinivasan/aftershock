// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { structuralAssessment, structuralRejection } from '../src/rovo-diagnostics';

const site = 'PRIVATE-SITE-CANARY';
const valid = () => ({ issueKey: 'ASH-2', context: { cloudId: site, moduleKey: 'read-aftershock',
  jira: { issueKey: 'ASH-2', issueId: '42' } } });
const baseFields = ['present', 'object', 'array', 'standardPrototype', 'nullPrototype', 'otherPrototype',
  'unexpectedProperties', 'propertyScanComplete'];
const typeCategories = ['null', 'undefined', 'string', 'number', 'boolean', 'bigint', 'symbol',
  'function', 'object', 'array', 'accessor', 'unassessed'];
function assertRedacted(result) {
  expect(Object.keys(result)).toEqual(['input', 'metadata', 'jira', 'checks']);
  expect(Object.keys(result.input)).toEqual([...baseFields, 'issueKeyPresent', 'contextPresent', 'issueKeyType', 'contextType']);
  expect(Object.keys(result.metadata)).toEqual([...baseFields, 'cloudIdPresent', 'moduleKeyPresent', 'jiraPresent',
    'cloudIdType', 'moduleKeyType', 'jiraType']);
  expect(Object.keys(result.jira)).toEqual([...baseFields, 'issueKeyPresent', 'issueIdPresent', 'issueKeyType', 'issueIdType']);
  expect(Object.keys(result.checks)).toEqual(['inputShape', 'issueKeyValid', 'metadataShape', 'siteMatches',
    'moduleMatches', 'jiraShape', 'jiraValuesValid', 'jiraKeyMatches', 'jiraIdValid']);
  for (const section of Object.values(result)) for (const [key, value] of Object.entries(section)) {
    if (key.endsWith('Type')) expect(typeCategories).toContain(value);
    else expect([true, false, null]).toContain(value);
  }
  expect(JSON.stringify(result)).not.toMatch(/PRIVATE-|ASH-2|read-aftershock|"42"/);
}

describe('bounded non-authoritative structural assessment', () => {
  it.each([
    ['undefined', undefined, 'input_missing'], ['null', null, 'input_missing'],
    ['string', 'PRIVATE-VALUE', 'input_nonobject'], ['number', 42, 'input_nonobject'],
    ['boolean', false, 'input_nonobject'], ['bigint', 1n, 'input_nonobject'],
    ['symbol', Symbol('PRIVATE-VALUE'), 'input_nonobject'], ['function', () => {}, 'input_nonobject'],
    ['array', [], 'input_prototype'], ['null prototype', Object.create(null), 'input_prototype'],
    ['custom prototype', Object.create({}), 'input_prototype'],
    ['extra field', { ...valid(), 'PRIVATE-FIELD': 'PRIVATE-VALUE' }, 'input_extra_fields'],
  ])('classifies %s without disclosure', (_name, value, code) => {
    expect(structuralRejection(value)).toBe(code);
    assertRedacted(structuralAssessment(value, site));
  });
  it('assesses nested predicates despite a top-level rejection without granting a read', () => {
    const value = { ...valid(), 'PRIVATE-FIELD': 'PRIVATE-VALUE' };
    const result = structuralAssessment(value, site);
    expect(result.input).toMatchObject({ present: true, object: true, array: false,
      standardPrototype: true, nullPrototype: false, otherPrototype: false,
      issueKeyPresent: true, contextPresent: true, unexpectedProperties: true,
      issueKeyType: 'string', contextType: 'object' });
    expect(result.checks).toEqual({ inputShape: false, issueKeyValid: true, metadataShape: true,
      siteMatches: true, moduleMatches: true, jiraShape: true, jiraValuesValid: true,
      jiraKeyMatches: true, jiraIdValid: true });
    assertRedacted(result);
  });
  it('identifies independent nested mismatches without returning values', () => {
    const value = valid();
    Object.assign(value.context, { cloudId: 'PRIVATE-OTHER', moduleKey: 'PRIVATE-OTHER' });
    Object.assign(value.context.jira, { issueKey: 'ASH-3', issueId: 'PRIVATE-ID', url: {} });
    const result = structuralAssessment(value, site);
    expect(result.checks).toMatchObject({ siteMatches: false, moduleMatches: false,
      jiraValuesValid: false, jiraKeyMatches: false, jiraIdValid: false });
    assertRedacted(result);
  });
  it('does not execute declared or unknown accessors or serialization hooks', () => {
    const getter = vi.fn(() => { throw new Error('PRIVATE-GETTER'); });
    const value = { context: { cloudId: site, moduleKey: 'read-aftershock', jira: {} } };
    Object.defineProperty(value, 'issueKey', { enumerable: true, get: getter });
    Object.defineProperty(value, 'PRIVATE-FIELD', { enumerable: true, get: getter });
    Object.defineProperty(value.context.jira, 'issueId', { enumerable: true, get: getter });
    value.context.jira.url = { toString: getter, toJSON: getter };
    const result = structuralAssessment(value, site);
    expect(result.input.issueKeyType).toBe('accessor');
    expect(result.jira.issueIdType).toBe('accessor');
    expect(result.checks.issueKeyValid).toBeNull();
    assertRedacted(result);
    expect(getter).not.toHaveBeenCalled();
  });
  it('does not inspect Proxy traps including nested and revoked proxies', () => {
    const trap = vi.fn(() => { throw new Error('PRIVATE-PROXY'); });
    const proxy = new Proxy({}, { ownKeys: trap, getPrototypeOf: trap, getOwnPropertyDescriptor: trap, get: trap });
    assertRedacted(structuralAssessment(proxy, site));
    expect(structuralRejection(proxy)).toBe('input_prototype');
    const value = valid();
    value.context = proxy;
    assertRedacted(structuralAssessment(value, site));
    const revoked = Proxy.revocable({}, {});
    revoked.revoke();
    assertRedacted(structuralAssessment(revoked.proxy, site));
    expect(trap).not.toHaveBeenCalled();
  });
  it('marks excessive property scans incomplete without recording unknown names', () => {
    const value = valid();
    for (let i = 0; i < 100; i++) value['PRIVATE-' + i] = 'PRIVATE-VALUE';
    const result = structuralAssessment(value, site);
    expect(result.input).toMatchObject({ unexpectedProperties: true, propertyScanComplete: false });
    expect(result.checks.inputShape).toBeNull();
    assertRedacted(result);
  });
  it('reports prototype categories without traversing an untrusted prototype', () => {
    const getter = vi.fn();
    const prototype = Object.defineProperty({}, 'issueKey', { get: getter });
    const result = structuralAssessment(Object.create(prototype), site);
    expect(result.input).toMatchObject({ standardPrototype: false, nullPrototype: false, otherPrototype: true,
      issueKeyPresent: false, unexpectedProperties: null, propertyScanComplete: false });
    assertRedacted(result);
    expect(getter).not.toHaveBeenCalled();
  });
});
