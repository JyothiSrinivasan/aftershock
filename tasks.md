# Aftershock engineering checkpoints

## Milestone 1 (implemented and development-deployed; manual acceptance partly pending; external release on HOLD)
- [x] Inspect AGENTS, manifest, package/lockfile, source and clean Git baseline.
- [x] Preserve existing Forge identity/runtime/module/resolver/handler keys, permissions and native issue panel.
- [x] Add scoped owner-authorized Custom UI exception and secure engineering rules to AGENTS.md.
- [x] Migrate global page to React 18/Vite Custom UI; retain original UI Kit source/resource for rollback.
- [x] Remove both raw resolver request logs without changing `Hello, world!` responses.
- [x] Add Financial Cartography tokens/responsive shell, shared lens context and explicit planned/empty states.
- [x] Add bounded validated bridge connectivity, timeout, retry, cleanup and safe render fallback.
- [x] Write README, requirements, design, threat model, research and test plan, including 12-application fictional ecosystem.
- [x] Add reproducible JS/React lint, component/contract tests, production build and invariant checks.
- [x] Run initial Forge lint, dependency/security review and Git diff review.
- [x] Record final clean-install recheck and local verification outcomes below (release risk remains explicitly open).
- [ ] Resolve/explicitly disposition the upstream ProseMirror advisory and legacy React peer ranges before release approval (not silently waived by local tests).

## Local verification log (2026-12-19; local checks completed, release risk open)
- Baseline Node 24.24.0, npm 11.21.3; initial Git status clean. Existing Forge bridge 7.5.1, UI Kit 12.6.2, resolver 2.0.2, React 18.3.1.
- `npm.cmd install --ignore-scripts --no-fund --no-audit`: succeeded. Retained Atlaskit transitive packages report legacy React peer ranges; root React remains 18.3.1. No forced SDK downgrade or peer override setting.
- Initial ESLint 9 package reported end-of-support; replaced with maintained ESLint 10.17.0 plus compatible hooks plugin, removing incompatible eslint-plugin-react. JSX syntax/hook/safe-HTML checks remain configured.
- First `npm.cmd run verify`: passed lint, **26 tests across 3 files**, Vite production build and manifest/asset invariants. Test-only expected render failure produced jsdom noise; test handler now scopes suppression to that synthetic failure.
- Initial `npm.cmd audit`: failed with eight high-severity dependency reports rooted in ProseMirror paste handling advisory GHSA-c8x8-7fp4-3x9w (`prosemirror-view <1.42.3`). Upstream `@atlaskit/editor-prosemirror` versions 8.0.3 and 9.1.0 pin 1.41.5 and 1.41.9 respectively. A patched replacement would violate those exact declared dependencies; no override/force downgrade was applied. Risk remains unresolved, not a clean security pass.
- npm metadata lookup for `@atlaskit/editor-prosemirror@8.0.4` returned E404 (version absent); this was a metadata query, not an installed dependency or build failure.

### Final rerun evidence
- `npm.cmd ci --ignore-scripts --no-fund --no-audit`: passed from lockfile (559 packages); only retained Atlaskit React peer warnings, no engine incompatibility reported.
- `npm.cmd run verify`: passed after clean install. ESLint includes source, JSX, tests, scripts and configuration. Vitest: **26/26 tests passed, 3/3 files**; no expected-error noise remains.
- `npm.cmd run build`: passed using Vite 8.4.4. Outputs: index.html 0.57 kB, CSS 6.21 kB, bridge iframe-resizer chunk 28.16 kB, main JS 210.91 kB (main gzip 66.53 kB). Assets exist and use relative paths; no source maps or inline scripts emitted.
- `npm.cmd run verify:artifacts`: passed identity/runtime/module/resolver/permissions/issue-panel/rollback and production asset assertions.
- `npm.cmd ls --depth=0`: passed with expected root packages, matching React/React DOM 18.3.1. Deep legacy peer declarations remain a compatibility limitation, not claimed clean.
- `forge.cmd lint` (app root after `pwd`, attribution variable set): passed, “No issues found.” No deploy/install command executed.
- `git diff --check`: passed. Diff review confirmed original handler re-exports and both UI Kit source files unchanged. New build directory is ignored.
- Bounded source/config/document secret-pattern scan: passed with no matches; no credential stores/environment variables were read. Heuristic only, not a full secret audit.
- `npm.cmd audit`: **failed security cleanliness**: 8 high, 0 critical; all reported through the pinned transitive ProseMirror paste advisory. No unsafe dependency force fix applied; resolve or explicitly disposition before release approval.
- Seven existing tracked files modified; new documents, frontend, lint/test configuration, tests and verifier remain untracked pending owner review. No files staged, no commits/pushes, no permission/egress/identity/runtime change.

## Not tested / no completion claims
Owner-confirmed development rendering and resolver connectivity are recorded below; they do not prove complete iframe layout/CSP or browser accessibility. Owner-confirmed ASH-1 evidence below covers issue-panel functional regression, selected-context console/CSP inspection and successful asset requests. Controlled connection failure/recovery and accessibility/responsive verification remain incomplete; horizontal overflow was observed at 400 × 785. Product authorization, incident graph algorithms, finance engine, Rovo, Teamwork Graph, MCP, security role enforcement and research efficacy are not implemented in M1. Official competition rules and stated deadlines remain unverified. No measurements of investigator performance or regulatory compliance exist.

## Milestone 1 dependency security checkpoint — 2026-12-19
- [x] Reconcile audit findings: one unique advisory GHSA-c8x8-7fp4-3x9w / CVE-2026-104847, eight affected package names, 16 physical affected instances including four vulnerable view copies. All are production dependencies; `--omit=dev` retains eight high findings.
- [x] Record exact copies, paths, source-to-sink conditions, upstream patch/registry evidence and surface-by-surface reachability in threat-model.md.
- [x] Inspect Custom UI generated-module inventory: 154 modules, 66 bridge modules, no vulnerable ProseMirror/affected Atlaskit modules or legacy-peer leaf packages. This is local build evidence, not deployed/native verification.
- [x] Assess React peer warnings: latest two warning leaves require React 16 while current Forge supports/requires React 18; deep tree validation fails on invalid peer ranges. Do not downgrade React or suppress warnings.
- [x] Check supported remediation: current stable Forge SDKs and relevant parent branches already installed; Atlaskit wrappers still pin vulnerable view versions. No package/lockfile/source/manifest changes, overrides or force fixes applied.
- [x] Record checkpoint audit/root/Forge/diff outcomes: `npm.cmd audit` exit 1, eight high / zero critical; `npm.cmd audit --omit=dev --json` same finding counts; `npm.cmd ls --depth=0` exit 0; `forge.cmd lint` exit 0 (“No issues found”); `git diff --check` exit 0. `npm.cmd ls react --all` exit 1 / ELSPROBLEMS invalid legacy React peers.
- Initial checkpoint `npm.cmd run verify` stopped at lint because the temporary evidence probe used console output. Removed that completed probe without weakening lint rules; final functional rerun is recorded below. PowerShell lockfile parsing and a BOM-affected npm-to-Node pipeline failed during investigation; Node direct file parsing and PowerShell metadata parsing supplied the final evidence. No dependency mutation occurred from those failed inspection commands.

Final checkpoint functional rerun: `npm.cmd run verify` **exit 0**, including lint, **26/26 tests across 3 files**, production build and all identity/runtime/module/resolver/permissions/rollback/asset checks. Output filenames and sizes match the prior build. Temporary probe removed; no temporary helper remains. Checkpoint modified only README.md, threat-model.md, research.md, test-plan.md and tasks.md; the pre-existing Milestone 1 working changes remain unstaged. No source, dependency, lockfile, app identity or permission changes were made by this checkpoint.

Release recommendation: HOLD production/Marketplace/submission approval pending supported upstream fixes or accountable, explicit time-bounded risk acceptance. No exception granted; no claim of universal non-exploitability. Deployed native rendering, CSP and exploitability remain unverified. Full assessment and authoritative sources: threat-model.md, focused dependency checkpoint section.

## Milestone 1 development deployment and runtime checkpoint — 2026-12-19
**CLI evidence:** existing app `936b276a-1dad-4f63-b879-112be261ebc1` deployed successfully as **2.1.0** to **development** using `forge.cmd deploy --non-interactive --environment development`, exit 0. Earlier `--e` attempt failed with `unknown option '--e'` and created no version. Read-only installation lookup for `one-atlas-w7v7l.atlassian.net` / Jira reported `Up-to-date`, major `2 (Latest)`. No installation/upgrade was performed. Runs on Atlassian eligibility message is not security/release approval.

**Owner-confirmed runtime observations** (reported by owner; not agent browser inspection or automated test evidence):
- [x] Aftershock v2.1.0 renders inside Jira; branded React Custom UI loads correctly.
- [x] Workspace displays “Resolver connection verified.”
- [x] Recovery Decision Lens selection displays its contextual explanation.
- [x] Workspace correctly identifies the foundation release with no live incident/financial data.

**Manual evidence and remaining checks (owner update: 19 December 2026, ASH-1):**
- [x] Owner-confirmed UI Kit regression on ASH-1, development v2.1.0, 19 December 2026: 5/5 functional acceptance criteria passed; both expected greetings rendered before and after Ctrl+R. Owner reports evidence recorded in Jira and ASH-1 changed to Done; not independently retrieved or changed by this agent.
- [ ] Global page: observe initial loading, use Check connection again; safely induce browser-local request failure/timeout, confirm redacted error, restore network and retry. Record not-tested if browser controls cannot reproduce safely.
- [x] Owner inspected UI Kit and Custom UI iframe consoles with **Selected context only** enabled: no application-specific errors or CSP violations observed in those selected contexts; Custom UI console remained empty during the reported connection retry check. This is scoped observation, not all-frame/security clearance.
- [x] Owner observed HTTP 200 for Forge iframe document, global bridge, JavaScript bundle and CSS stylesheet. A Jira user-property request related to roadmaps upsell returned HTTP 404; exact ownership remains unverified. No Aftershock asset-loading failure observed; do not attribute or dismiss the 404 without evidence.
- [ ] Keyboard/screen-reader smoke test: skip link, focus order/visibility, lens pressed state, connection status announcement and retry; no traps. Check all remaining lenses.
- [ ] Responsive/visual: at **400 × 785**, owner observed rendering **with horizontal overflow**. Responsive acceptance is incomplete; fix unnecessary overflow during separately approved product UI development and retest. Also verify 320px/wide layout, 200% zoom, contrast and reduced motion; no WCAG conformance claim.

**Automated checkpoint evidence:** `npm.cmd run verify` passed again (26 tests / 3 files, lint, production build and invariant checks). `forge.cmd lint` exit 0 (“No issues found”). Commit-candidate hygiene scan across tracked and nonignored untracked files found zero suspicious artifact/secret filename warnings and zero credential-pattern matches; no binary archives/screenshots/HAR files surfaced. node_modules and generated dist are ignored; no temporary helper surfaced in the candidate inventory. Original UI Kit sources and handler re-exports remain unchanged. This bounded scan does not prove absence of all secrets; no credential stores/environment variables were inspected. Tests mock Forge and do not replace the manual checks above.

**Status/blockers:** implementation/specification and owner runtime smoke test completed; full manual acceptance remains partial. No known technical blocker to separately authorized local Milestone 2 development was established. UI Kit functional regression is owner-confirmed passed; controlled failure/recovery, accessibility and responsive acceptance remain open. Observed horizontal overflow is a real UI defect requiring correction/retest during approved product UI work, not evidence that the whole application fails to load. Resolve or explicitly disposition remaining acceptance items before declaring full M1 manual acceptance. Before future data/action endpoints, trusted identity/tenant/role controls and deterministic policies are mandatory implementation gates, not already completed controls. Security advisory/legacy peers remain unresolved and external release remains HOLD; no risk waiver granted. Milestone 2 requires separate instruction and has not started.

Owner states Codegeist submission deadline **December 23, 2026, IST**. Retain the earlier December 22 internal target as a buffer; exact official cutoff/time and eligibility still require primary-source confirmation, not assumptions.

### Commit candidate and Milestone 2 readiness (documentation update, 19 December 2026)
Candidate is the current unstaged Milestone 1 changes: specifications/security evidence, AGENTS rules, Custom UI source/build configuration, package/lockfile, manifest migration, resolver log removal, tests/verifier and gitignore. Include owner-reported ASH-1 evidence with its scope; do not represent ASH-1 Done as overall milestone/security acceptance. Exclude node_modules, dist, temporary files, credentials and local captures. No staging, commit or push performed.

Automated baseline remains the previously executed 26/26 tests, build, JavaScript lint, Forge lint and artifact checks; this documentation-only update does not rerun or expand their coverage. Current diff/hygiene checks are recorded separately. No dependency investigation repeated; GHSA-c8x8-7fp4-3x9w, legacy React peer conflicts and external-release HOLD remain unresolved.

Milestone 2 is ready for **scope approval**, not implementation started: prioritize controlled failure/recovery and accessibility/responsive closure including the observed overflow, then the agreed synthetic model/ground-truth and deterministic dependency work. Before introducing data/action endpoints, implement server-side identity/tenant/authorization policy gates. No known deployment/connectivity blocker remains in reported evidence. Pending acceptance and security release gates remain explicit; external distribution requires supported remediation or an explicit owner risk decision. No code change, deployment or new permissions authorized here.

Proposed commit subject (not executed): `feat: establish Aftershock Milestone 1 Custom UI foundation`
Suggested body: preserve Forge identity and UI Kit rollback; add branded Custom UI and connectivity tests; document architecture/security baseline and owner-confirmed development evidence; retain overflow, manual acceptance gaps and external-release HOLD.

## Milestone 2 local implementation checkpoint — 19 December 2026
Owner-authorized bounded implementation from clean M1 commit `09bfab3c017365b192ad8a8ee2005f1604dfdff0`; no M2 deployment, install, Git write or subsequent milestone started. Historical M1 observations/security findings above remain valid for their recorded version only.

- [x] Review requirements/design/threat/test/source and record scope conflicts: M1 no-investigation limit superseded only for bounded M2; direct graph hops differ from application-primary-provider relationships. Keep capability-level reliance separate from provider ownership.
- [x] Implement frozen `meridian-v1` fixture: **57 nodes** (1 organization, 5 divisions, 7 vendors, 12 apps, 12 services, 14 capabilities, 6 infrastructure endpoints) and **117 edges** (56 active operational, 12 standby, 49 ownership). Stable IDs, synthetic labels, owner/classification/criticality/regions and primary/backup capability references.
- [x] Implement schema/reference/bounds validation, deterministic forward/reverse BFS, one shortest path per reachable entity, iterative reachable-cycle detection, duplicate/ownership/standby exclusion, backup closure/intersection with both paths and explicit unknown/incomplete results.
- [x] Unified selection/scenario/path/comparison state; native selector and keyboard SVG, relationship/path inspection, scenario/reset, shared lens context. Counts and incident effects derive from graph, not narrative constants.
- [x] Scenario: reported synthetic **NC-LDN-1** incident yields potential exposure for **APP-04 Settlement Hub**, **APP-09 Portfolio Insight**, **APP-05 Merchant Gateway**, and their three services. Two apps via primary capability, one via another application. SwiftBridge and DataSphere settlement closures share NC-LDN-1; no automatic compromise or recovery inference. Claims Workbench closures are disjoint in model only.
- [x] Mitigate 400×785 overflow with shrinkable layout children, wrapping technical text/paths, width-bounded SVG/select and mobile metadata. **Runtime fix not verified**; manual retest remains open.
- [x] Preserve manifest/app ID/runtime/module/resolver/permissions/egress/issue panel/rollback, root dependencies and lockfile. No new graph/animation library.
- [x] Protected endpoints remain **unavailable**: no new resolver registered. Public browser-local synthetic fixture only; deny-all service seam and forged identity/tenant/install/malformed tests. These prove nonavailability, **not implemented trusted identity, tenant isolation or RBAC**. Actual protected endpoint security remains a blocker before backend data/action exposure. See design.md ADR-004 and threat-model.md.

### Actual local verification
- First focused graph/security run: 41 passed, 2 failed. Corrected stable distance/ID output ordering and a mistaken test assumption that an affected backup capability itself should be excluded (only standby application propagation is excluded). Added an isolated standby-negative test. No hardcoded incident outputs.
- `npm.cmd run verify`: **passed**, **76/76 tests across 6 files**, including all original **26 M1 tests** unchanged. JavaScript/React-hook lint, production build and app/asset/rollback invariants passed.
- Production build: 160 modules transformed; index.html 0.57 kB, CSS 9.63 kB, bridge chunk 28.16 kB, main JS 231.57 kB (gzip 72.95 kB). Relative nonempty assets; no source maps/inline scripts/remote CSS.
- `forge.cmd lint`: **passed**, “No issues found.” `git diff --check`: **passed**. No deploy performed. Git diff against manifest, package/lockfile, UI Kit sources, original handlers/resolvers and all M1 test files is empty.
- Bounded tracked/nonignored candidate secret-pattern scan: **0 matches**; unintended artifact scan: **0**. No credentials accessed. Documentation-only final status edits do not change the verified application/build. No files staged, committed or pushed.
- One direct Node ESM fixture-inspection command emitted MODULE_TYPELESS_PACKAGE_JSON warning because the root package intentionally preserves Forge starter module conventions. Vite/Vitest build/tests succeed; do not change root package module type solely to suppress this diagnostic warning.
- No performance/efficacy measurement, real-browser responsive proof, deployed Forge M2, accessibility conformance or actual backend authorization/tenant isolation claim. No new dependency audit performed; M1 advisory/legacy peers remain unresolved and external-release HOLD unchanged.

### M2 handoff / remaining limitations
Run local scripts from README/test-plan. Native selector/SVG scenario interactions can be tested using `npm.cmd run dev`; outside Jira, bridge failure is truthful/expected. A later **separately authorized** development deployment is required for iframe/CSP, issue panel regression, connection failure/recovery and 400×785/320px/wide/zoom/keyboard/screen-reader checks. The still-deployed v2.1.0 does not contain M2.

No all-path enumeration, temporal/region query filters, zoom/pan, concentration score, persistence, financial loss engine, Rovo/MCP/Teamwork Graph or recovery orchestration was added. These remain bounded future work, not simulated completion. Recommended next step is owner review and authorization for M2 development deployment/manual verification; before any sensitive backend, establish trusted Forge actor/installation and role policy with authorized-path and cross-tenant negative tests.

## Product backlog (subsequent work requires separate authorization)
1. M2 implements the bounded synthetic fixture and graph ground truth; next validate it in an authorized Jira development deployment and close manual accessibility/overflow/failure-recovery acceptance.
2. Implement server identity/tenant/role boundaries and storage lifecycle only after current API verification and scope approval.
3. Implement deterministic finance/scenario services and independent expected-value tests; data-bound accessible canvas.
4. Add Evidence Lens, Trust Drift materiality and recovery policy/SoD/replay/idempotency tests before state-changing tools.
5. Implement actual contextual Rovo Investigator with guarded tools and adversarial grounding/authorization eval.
6. Evaluate Teamwork Graph/MCP/JSM/Assets/Rovo Studio/Marketplace only after documented feasibility and direct value.
7. Verify competition rules, prepare truthful demo/submission artifacts, run counterbalanced synthetic evaluation.

Development work items must remain separate from future fictional incident/vendor/application/remediation records. No Jira/Confluence writes were performed by this agent; the owner reports ASH-1 evidence recorded and status set to Done. The separately authorized development deployment is recorded above; no further deployment, app install/upgrade, permission/egress change, Git write, credential access, repository-visibility change or paid service is authorized by this checkpoint.

## Prioritized delivery after local M2 (separate approval required)

1. Establish trusted Forge installation and user context, deny-by-default policy and negative cross-tenant tests. Then read one permitted Jira incident with explicit scope approval and map it to a reviewed dependency.
2. Calculate one reproducible financial range, showing assumptions and separating disrupted value from loss. Compare two responses in Parallel Realities using identical inputs.
3. Attach permission-checked Confluence evidence with source versions. Ground a read-only Rovo Investigator explanation in those references, with abstention when unsupported.
4. Gate one Jira remediation behind fresh authorization, human confirmation, idempotency and audit. Verify recovery independently before changing status.
5. Polish the shared route visualization and complete keyboard, narrow Jira frame and assistive technology testing across the full journey.
6. Resolve upstream advisory and peer findings or document accountable risk acceptance. Recheck deployed behavior, permissions, competition rules, deadline and submission evidence. External release remains HOLD throughout.

## M2 local customer experience checkpoint

npm.cmd run verify passed 80/80 tests, lint, production build and artifact checks. Chrome at 1440 by 900 and 400 by 785 passed the standalone journey in test-plan.md, including both route highlights, Finance continuity and reset. Tab moved from simulation to reset and Enter was exercised. No uncaught exception or document overflow observed at checked states. Full-page screenshots in the project root use m2-{1440,400}-{start,incident,backup}.png. Visual review of desktop incident and narrow backup confirmed readable wrapping. Expanded mobile comparison requires vertical scrolling. This supersedes earlier local browser evidence gaps only. Jira acceptance, comprehensive accessibility and release approval remain open. No new dependency audit or deployment.

## M2 engineering checkpoint and proposed Git plan

Owner accepted M2 locally. Jira-hosted acceptance remains pending. Jira-first direction approved. The previous 80/80 result was reproduced with npm.cmd run verify including lint, build and artifact checks. Forge lint passed. Both dependency audits reported eight high package entries. See threat-model.md for the open advisory, peers and coverage gaps. External-release HOLD. No M3 authorization.

The superseded M2-only staging instructions have been retired. Use the M4 private checkpoint plan below.

## M3 local engineering record

The earlier M2 staging list is historical and must not be applied to this mixed working tree. M2 baseline npm verification passed 80/80, Forge lint passed and git diff --check passed. The bounded secret review repeated the three known false positives. Both audits retained eight high package entries from the one documented advisory. Existing React peer conflicts remain open.

M3 local SDK and read-scope edits were approved. Verification reached 113 tests including mocked Jira, UI Kit and history tests. Standalone Chrome passed the synthetic journey at 1440 by 900 and 400 by 785. Forge lint reported zero errors, zero warnings and one outstanding MAJOR_VERSION_RULE approval due to scope modification. No hosted tests, deployment, install, Git writes or M4 work. External release HOLD. Follow test-plan.md after separate authorization.

## M3 final review | 19 December 2026

Supersedes the earlier pre-deployment checkpoint. Forge development 3.0.0 was deployed and the existing Jira installation upgraded to major 3. The owner confirmed ASH-2 analysis, ASH-1 unsupported type and ASH-3 unmapped rejection. See test-plan.md for the evidence boundary. Local branding changes after deployment are outside that hosted confirmation.

npm.cmd run verify passed 122/122 across 11 files (113 retained plus nine resolver cases), ESLint, production build and artifact assertions. Forge lint passed. Full and production npm audits each exited 1 with eight high package entries. The review changed tests and documentation only. M3 functional acceptance is supported for the tested administrator workflows. Restricted-user and cross-installation live verification remain open. Isolated local M4 work on synthetic data can proceed after separate authorization. No new protected data flows or elevated privileges are cleared. External release HOLD remains in effect.

## M4 local checkpoint

Existing unstaged work preserved with no unmerged entries. Added deterministic synthetic cost modeling, four retraced response comparisons and an interactive Finance view inside the investigation. npm.cmd run verify passed 149 tests across 12 files (122 existing plus 27 new), lint, production build and artifact checks. Forge lint reported no issues and Git whitespace checks passed. Local headless Chrome verified the four amounts, continuity, reset and document width in both theme previews at desktop and narrow widths. Hosted M4, assistive technology and restricted-user acceptance remain pending. No deployment, installation upgrade, Git writes, new scope or later milestone. External release HOLD.

## M4 owner acceptance and deployment gate

Local visual acceptance complete. npm.cmd run verify passed 149/149, ESLint, Vite production build and artifact checks. Forge lint and git diff --check passed. See test-plan.md for scenario evidence and threat-model.md for failed audit and peer checks. Ready for a separately authorized development deployment with synthetic data only. No M4 deployment or M5 work in this review. External release HOLD.

### Final polish suggestions only

- Use “Assumed downtime” and “Modeled cost” consistently. Label standby “Blocked · failed-attempt estimate” and zero links “No modeled path · recovery unverified”.
- Label the shared bar scale “Estimated cost (USD)”. Keep disrupted value outside that scale. Pair baseline and remaining service counts with text and highlight the retained route with a line pattern as well as color.
- Validate the comparison at narrow Jira widths, keyboard focus and both host themes before finalizing any presentation changes.

## M4 private checkpoint plan

- [x] Development 3.1.0 deployed on the existing major 3 installation. No installation upgrade was needed.
- [x] Owner confirmed 16/16 hosted functional checks. See test-plan.md for the grouped evidence. This closes M4 functional acceptance only.
- [ ] Separate approval required for staging, commit, tagging or push. Keep GitHub private. No public distribution until a final security and secret review and explicit release approval.

Proposed single commit on main from 09bfab3c017365b192ad8a8ee2005f1604dfdff0 covering accumulated M2–M4 work, including the earlier authorized SDK, scope, branding and standalone changes.

**Proposed subject** — feat: checkpoint Jira incident intelligence and Parallel Realities through M4

### Exact proposed paths

```text
.gitignore
AGENTS.md
README.md
design.md
manifest.yml
package-lock.json
package.json
requirements.md
research.md
scripts/verify-artifacts.mjs
src/frontend/main-ui-kit/jira-issue-panel.jsx
src/incident-messages.js
src/incident.js
src/jira-read.js
src/resolvers/jira-global-page.js
src/resolvers/jira-issue-panel.js
src/security/investigation-boundary.js
static/global-page/index.html
static/global-page/public/emblem-dark.svg
static/global-page/public/emblem-light.svg
static/global-page/public/emblem.svg
static/global-page/src/App.jsx
static/global-page/src/DependencyMap.jsx
static/global-page/src/ErrorBoundary.jsx
static/global-page/src/Finance.jsx
static/global-page/src/Investigation.jsx
static/global-page/src/JiraWorkspace.jsx
static/global-page/src/connection.js
static/global-page/src/domain/ecosystem.js
static/global-page/src/domain/finance.js
static/global-page/src/domain/graph.js
static/global-page/src/domain/realities.js
static/global-page/src/domain/validation.js
static/global-page/src/domain/workspace.js
static/global-page/src/main.jsx
static/global-page/src/styles.css
static/global-page/src/useConnection.js
tasks.md
test-plan.md
tests/finance.test.js
tests/graph.test.js
tests/incident.test.js
tests/investigation.test.jsx
tests/issue-panel.test.jsx
tests/jira-workspace.test.jsx
tests/resolver-access.test.js
tests/resolvers.test.js
tests/security-boundary.test.js
tests/standalone.test.jsx
threat-model.md
```

### Reproduction and rollback

After approval, confirm the base and empty index, compare the working tree with the 50 paths above, stage only those literal paths, review the entire staged patch and repeat secret and whitespace checks. Two source SVGs have a whitespace-only line at line 15. Review this before committing. Stop for any unexpected change. Recheck npm.cmd run verify and Forge lint before committing. With separate tag approval, create an annotated local tag m4-dev-3.1.0-accepted and record its full commit SHA and the development version.

Validate that SHA in a clean separate checkout using Node 24.24.0, npm 11.21.3, the committed lockfile with npm.cmd ci, npm.cmd run verify and Forge CLI 16.2.0 lint. Record artifact hashes and deployment identifiers for future releases. The tag would describe a post-acceptance source checkpoint, not independently prove byte identity with the already deployed bundle.

The current HEAD represents M1. There is no separate M3 commit or known tagged Forge build for 3.0.0. A return to M3 would require recovering or reconstructing and testing its source. For future M4 restoration use the approved checkpoint in a clean checkout and obtain separate deployment authorization. Git checkout alone never changes the hosted installation. No rollback was performed.

### Checkpoint verification record

On 20 December 2026, npm.cmd run verify passed 149/149 tests in 12 files, ESLint, production build and artifact validation. Forge lint reported no issues. Tracked git diff --check passed. The working tree contained 24 modified and 26 untracked candidates. Bounded scans of the candidate text and both reachable HEAD revisions found only the known public URL fragment and mocked response. Screenshots, audit outputs, dependencies and dist remain ignored. No credentials or sensitive logs were identified in the proposed paths. This does not replace final pre-publication review.

Keep the ProseMirror advisory, React peer conflicts, unavailable static scanners and live authorization, tenant and accessibility gaps open as recorded in threat-model.md. External release HOLD remains active.
