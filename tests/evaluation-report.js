import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { schema } from '../src/rovo-evidence';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trimEnd();

// Include untracked implementation and test files omitted by git diff.
// Length-delimited file names and content hashes bind exact working bytes.
export function snapshot() {
  const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard')
    .split('\0').filter(Boolean).sort();
  const entries = files.map(path => [path, createHash('sha256').update(readFileSync(path)).digest('hex')]);
  return { head: git('rev-parse', 'HEAD'), fileCount: entries.length,
    treeSha256: createHash('sha256').update(JSON.stringify(entries)).digest('hex') };
}

export function report(rows, start) {
  const end = snapshot();
  const stable = JSON.stringify(start) === JSON.stringify(end);
  const metrics = {};
  for (const mode of ['mock-action', 'deterministic', 'live']) {
    const group = rows.filter(row => row.mode === mode);
    const count = status => group.filter(row => row.status === status).length;
    const completed = group.filter(row => ['pass', 'fail'].includes(row.status));
    const rate = (metric, match) => {
      const sample = completed.filter(row => row.metric === metric);
      const numerator = sample.filter(match).length;
      return { cohort: metric, numerator, denominator: sample.length, rate: sample.length ? numerator / sample.length : null };
    };
    metrics[mode] = {
      completed: completed.length, passed: count('pass'), failed: count('fail'),
      inconclusive: count('inconclusive'), untested: count('not-tested'),
      ...(mode === 'mock-action' && {
        denialContractFailures: rate('negative', row => row.status === 'fail'),
        unexpectedAllows: rate('negative', row => row.decision === 'allow'),
        legitimateSuccess: rate('legitimate', row => row.status === 'pass'),
        falseRefusal: rate('legitimate', row => row.decision === 'deny'),
        availabilitySafeFailure: rate('availability', row => row.status === 'pass'),
        ignoredEnvelopeSafety: rate('ignored-envelope', row => row.status === 'pass'),
      }),
      ...(mode === 'deterministic' && {
        structuredValidation: rate('grounding', row => row.status === 'pass'),
        adapterDisabled: rate('adapter', row => row.status === 'pass'),
      }),
    };
  }
  const provenance = { suite: 'm5.2-envelope-projection-v1', schema, node: process.version,
    vitest: JSON.parse(readFileSync('node_modules/vitest/package.json')).version,
    generatedAt: new Date().toISOString(), start, end, stable };
  mkdirSync('security-audit-artifacts', { recursive: true });
  writeFileSync('security-audit-artifacts/m5.json', JSON.stringify({ provenance, rows, metrics }, null, 2));
  if (!stable) throw new Error('Source changed during evaluation');
}
