import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const manifest = parse(read('manifest.yml'));
assert.equal(manifest.app.id, 'ari:cloud:ecosystem::app/936b276a-1dad-4f63-b879-112be261ebc1');
assert.deepEqual(manifest.app.runtime, { name: 'nodejs26.x', memoryMB: 256, architecture: 'arm64' });
assert.deepEqual(manifest.permissions, { scopes: ['read:jira-work', 'storage:app'] });
assert.deepEqual(manifest.modules.function, [
  { key: 'rovo-read', handler: 'rovo.read' },
  { key: 'resolver', handler: 'jira-global-page.handler' },
  { key: 'resolver-2', handler: 'jira-issue-panel.handler' },
]);
assert.equal(manifest.modules['rovo:agent'].length, 1);
assert.deepEqual(manifest.modules['rovo:agent'][0].actions, ['read-aftershock']);
assert.equal(manifest.modules.action.length, 1);
const [action] = manifest.modules.action;
assert.equal(action.key, 'read-aftershock');
assert.equal(action.function, 'rovo-read');
assert.equal(action.actionVerb, 'GET');
assert.deepEqual(Object.keys(action.inputs), ['issueKey']);
assert.equal(action.inputs.issueKey.type, 'string');
assert.equal(action.inputs.issueKey.required, true);
const globalPage = manifest.modules['jira:globalPage'];
assert.equal(globalPage.length, 1);
assert.deepEqual(globalPage[0], { key: 'jira-global-page', resource: 'aftershock-global-page', resolver: { function: 'resolver' }, title: 'AFTER SHOCK' });
assert.deepEqual(manifest.modules['jira:issuePanel'], [{
  key: 'jira-issue-panel', resource: 'main-ui-kit/entry-2', resolver: { function: 'resolver-2' },
  render: 'native', title: 'AFTER SHOCK Incident Intelligence',
  icon: 'resource:aftershock-global-page;emblem.svg',
}]);
assert.deepEqual(manifest.resources, [
  { key: 'aftershock-global-page', path: 'static/global-page/dist' },
  { key: 'main-ui-kit', path: 'src/frontend/main-ui-kit', entry: { entry: 'jira-global-page.jsx', 'entry-2': 'jira-issue-panel.jsx' } },
]);
for (const name of ['jira-global-page', 'jira-issue-panel']) {
  assert.equal(read(`src/${name}.js`).trim(), `export { handler } from './resolvers/${name}';`);
  assert.ok(read(`src/frontend/main-ui-kit/${name}.jsx`).includes('ForgeReconciler.render'));
  assert.ok(!read(`src/resolvers/${name}.js`).includes('console.'));
}
const dist = resolve(root, 'static/global-page/dist');
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
assert.ok(references.some((value) => value.endsWith('.js')));
assert.ok(references.some((value) => value.endsWith('.css')));
for (const value of references) {
  assert.ok(value.startsWith('./'), `Asset must be relative: ${value}`);
  assert.ok(resolve(dist, value).startsWith(`${dist}\\`) || resolve(dist, value).startsWith(`${dist}/`));
  assert.ok(readFileSync(resolve(dist, value)).length > 0);
}
assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'No inline scripts');
const walk = (path) => readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
  const full = resolve(path, entry.name);
  return entry.isDirectory() ? walk(full) : [full];
});
for (const path of walk(dist)) {
  assert.ok(!path.endsWith('.map'), 'Do not publish source maps');
  if (path.endsWith('.css')) {
    const css = readFileSync(path, 'utf8');
    assert.ok(!/@import|url\(\s*["']?(?:https?:|\/\/|\/)/i.test(css), 'No remote/absolute CSS assets');
  }
}
assert.equal(dirname(resolve(dist, 'index.html')), dist);
process.stdout.write('PASS: app/runtime/module/resolver/permissions/rollback invariants; relative nonempty JS/CSS assets; no inline scripts, remote CSS or source maps.\n');
