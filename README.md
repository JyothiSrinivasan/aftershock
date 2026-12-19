# Aftershock

**AI-powered third-party cyber risk intelligence and operational resilience for global finance.**

## Milestone 1 scope
This existing Forge app now has a React Custom UI Jira global-page foundation, Financial Cartography design tokens, a shared perspective selector, honest empty/planned states and validated `getText` resolver connectivity with timeout/retry/error handling. The Jira issue panel remains UI Kit. No incident engine, financial calculations, Rovo agent, evidence store, recovery authorization, Teamwork Graph or MCP product integration is implemented yet.

All Meridian organizations, providers, incidents and financial estimates in the specifications are **fictional/synthetic**. The shell loads no incident or financial data. AI reasons; deterministic policies enforce; humans authorize.

## Local prerequisites and commands (Windows PowerShell)
Use Node **24.24.0 or a later Node 24 patch** and npm 11. The preserved Forge backend runtime is separately `nodejs26.x` / arm64 / 256 MB. One root package and lockfile; no nested npm installation.

```powershell
node --version
npm.cmd --version
npm.cmd ci --ignore-scripts --no-fund --no-audit
npm.cmd run verify
npm.cmd ls --depth=0
npm.cmd audit
pwd
$env:ATL_FORGE_ATTRIBUTION_SKILL_NAME='forge-app-builder'
forge.cmd lint
```

`verify` runs JavaScript/React-hook lint, unit/component/contract tests, production build and artifact/manifest invariants. `npm.cmd run dev` optionally serves a local UI; outside Jira the real Forge bridge may fail, and the error state must remain truthful. Do not replace it with fabricated successful responses. No deployment occurs during any npm script. `--ignore-scripts` avoids dependency lifecycle scripts; Vite's installed native toolchain is verified by the production build.

## Layout
- `manifest.yml`: existing Forge identity/modules; new `aftershock-global-page` resource points at built assets.
- `static/global-page/`: index, Vite config and React/CSS source; generated `dist/` ignored by Git.
- `src/`: preserved handler re-exports/resolvers and UI Kit issue panel plus global-page rollback source.
- `tests/`: bridge, component and resolver tests; `scripts/verify-artifacts.mjs`: build/identity invariants.
- `requirements.md`: product boundary, acceptance criteria and 12-application synthetic ecosystem.
- `design.md`: decisions, algorithms, money model, shared state and integration/policy architecture.
- `threat-model.md`: STRIDE/AI threats, implemented controls vs future security gates.
- `research.md`: source/evidence register and proposed comparative evaluation.
- `test-plan.md`: reproducible checks and deployment-gated acceptance.
- `tasks.md`: milestone status, checkpoints and future work.

## Identity and rollback
App ID remains `ari:cloud:ecosystem::app/936b276a-1dad-4f63-b879-112be261ebc1`. Global-page key `jira-global-page`; resolver key `resolver`; issue-panel key `jira-issue-panel`, resolver `resolver-2`. No permissions/egress added. Global-page visible title is now **Aftershock**.

Retained `main-ui-kit/entry` maps to the old global-page JSX. To roll back rendering, point the global page there and restore `render: native`; retain `main-ui-kit/entry-2` for the issue panel. Run Forge lint after manifest edits. Deployment requires separate authorization.

## Verification boundaries and release handoff
Local tests mock Forge invocation; they do not prove Jira iframe behavior, deployed connectivity, CSP compatibility, accessibility conformance or runtime readiness. The dependency audit currently reports eight high-severity dependency findings rooted in the pinned transitive ProseMirror paste-handling advisory GHSA-c8x8-7fp4-3x9w; treat this as an unresolved release risk. Do not force-downgrade Forge packages or silently override their pinned internals. Retained Atlaskit packages also declare legacy React peer ranges; root dependencies install/build/test successfully. Owner-reported UI Kit functional regression passed on ASH-1; this does not resolve peer-contract conflicts or waive future regression testing. See the focused dependency checkpoint in threat-model.md for the exact eight-package inventory, four leaf copies, advisory/patch evidence, generated-module reachability assessment, peer warnings and HOLD release disposition. See test-plan.md and tasks.md for actual recorded local outcomes and unresolved dependencies. Do not treat successful compilation as production approval.

The owner separately authorized isolated development deployment: **v2.1.0** deployed successfully to development on 2026-12-19; the existing Jira installation on `one-atlas-w7v7l.atlassian.net` reported Up-to-date. The owner confirmed Jira rendering, branded Custom UI, resolver connection success, Recovery lens explanation and truthful no-live-data foundation messaging. These are owner runtime observations, separate from mocked automated tests. Additional owner evidence (19 December 2026, ASH-1) confirms 5/5 UI Kit functional criteria passed, greetings survived Ctrl+R, selected iframe contexts showed no application-specific console errors/CSP violations, and iframe/bridge/JS/CSS requests returned HTTP 200. ASH-1 is owner-reported Done; this is not overall manual/security sign-off. Roadmaps-upsell-related user-property HTTP 404 ownership is unverified, with no observed Aftershock asset failure. **Horizontal overflow was observed at 400 × 785**. Complete accessibility/responsive verification, fix/retest unnecessary overflow during approved UI development, and perform controlled connection failure/recovery testing. See tasks.md and test-plan.md.

No further deployment, app installation/upgrade, Git commit/push, permission/egress change, credential access, repository-visibility change or real financial action is authorized by this checkpoint. External release remains HOLD; development testing is not a security exception. Exact deployment commands are in test-plan.md and require separate authorization.

## Competition assumptions
Owner-provided target: Codegeist 2026, Specialized Industries, Rovo integration primary bonus; target December 22, 2026 before 22:00 IST, ahead of the stated December 23 01:30 IST deadline. Latest owner-confirmed submission date is **December 23, 2026, IST**; retain December 22 as the internal buffer target. The precise official cutoff time, rules, eligibility and bonus criteria remain unverified. No competition, compliance or Marketplace eligibility is claimed.
