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

## Next milestone backlog (do not start automatically)
1. Implement versioned synthetic fixture and independent graph ground truth, typed traversal/path/cycle/common-mode tests.
2. Implement server identity/tenant/role boundaries and storage lifecycle only after current API verification and scope approval.
3. Implement deterministic finance/scenario services and independent expected-value tests; data-bound accessible canvas.
4. Add Evidence Lens, Trust Drift materiality and recovery policy/SoD/replay/idempotency tests before state-changing tools.
5. Implement actual contextual Rovo Investigator with guarded tools and adversarial grounding/authorization eval.
6. Evaluate Teamwork Graph/MCP/JSM/Assets/Rovo Studio/Marketplace only after documented feasibility and direct value.
7. Verify competition rules, prepare truthful demo/submission artifacts, run counterbalanced synthetic evaluation.

Development work items must remain separate from future fictional incident/vendor/application/remediation records. No Jira/Confluence writes were performed by this agent; the owner reports ASH-1 evidence recorded and status set to Done. The separately authorized development deployment is recorded above; no further deployment, app install/upgrade, permission/egress change, Git write, credential access, repository-visibility change or paid service is authorized by this checkpoint.
