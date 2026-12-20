# Milestone 1 verification and future acceptance

## Reproducible local checks
Run at repository root on Node 24.24+ (24.x), npm 11, using Windows `.cmd` launchers without relaxing execution policy:

```powershell
npm.cmd ci --ignore-scripts --no-fund --no-audit
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run verify:artifacts
npm.cmd ls --depth=0
npm.cmd audit
pwd
$env:ATL_FORGE_ATTRIBUTION_SKILL_NAME='forge-app-builder'
forge.cmd lint
git diff --check
git status --short
git diff --stat
```

`npm.cmd run verify` combines lint/test/build/artifacts in that order. Build must precede artifact checks and Forge lint (resource directory must exist). Generated dist is intentionally ignored and must be rebuilt before every authorized release. Dependency lifecycle scripts are not necessary for the verified local toolchain; test the build after clean install.

## Automated coverage in M1
| Check | Expected outcome |
| --- | --- |
| Response schema | Accept exactly starter greeting, reject null/object/array/number/empty/unexpected/oversized/script strings |
| Bridge contract | Original `getText` and starter payload; exact compatible backend greeting |
| Error hygiene | Synchronous/rejected errors and malformed output map to constant safe text, not raw context |
| Lifecycle | Ten-second timeout, timer/listener cleanup, pre/in-flight abort, late result ignored, unmount and StrictMode safe |
| UI states | Loading + disabled retry, real validated success, safe failure, retry succeeds; no fabricated data |
| Shared state | Lens switch preserves no-selected-investigation context and updates planned perspective description |
| Render fallback | Caught render failure shows safe alert/reload, no sensitive exception text |
| Resolvers | Both preserve getText greeting and do not log requests |
| Build assets | Nonempty JS/CSS referenced relatively; no inline scripts, remote CSS or source maps |
| Manifest | Same app ID/runtime/module/resolver/handler keys, issue panel unchanged, no permissions, rollback mappings retained |

ESLint checks JS/JSX syntax, unused bindings (PascalCase component-name allowance), hooks/dependencies, no console/eval/raw-HTML injection; not a full accessibility/security analyzer. Review scripts separately when lint targets change. Secret scanning is a bounded local heuristic, not exhaustive credential detection. Do not scan credential stores or environment variables.

## Development runtime evidence and remaining manual verification
On 2026-12-19 the owner confirmed v2.1.0 renders inside Jira on the development site, the branded Custom UI loads, “Resolver connection verified” appears, the Recovery lens selects and shows its explanation, and the workspace correctly states it is a foundation without live incident/financial data. These are owner observations, not automated assertions or agent browser inspection. CLI deployment and full evidence are recorded in tasks.md.

### Owner-confirmed manual evidence — 19 December 2026
Environment: Forge development v2.1.0; Jira work item **ASH-1**. Owner reports 5/5 UI Kit functional acceptance criteria passed, both greetings rendered before/after Ctrl+R, evidence recorded in Jira and ASH-1 moved to Done. The individual five criteria were not supplied here, so no additional assertions are inferred from that count. This agent did not retrieve or modify the Jira item.

Owner inspected UI Kit and Custom UI iframe consoles with **Selected context only** enabled: no application-specific console errors or CSP violations observed in those selected contexts. Custom UI console remained empty during the reported retry check. This does not certify all browser contexts, controlled failure recovery or security cleanliness.

Owner observed HTTP **200** for the Forge iframe document, global bridge, JavaScript bundle and CSS stylesheet. A Jira user-property request related to roadmaps upsell returned **404**; exact ownership remains unverified. No Aftershock asset-loading failure was observed; do not label the 404 an Aftershock defect or harmless platform issue without further evidence.

At **400 × 785**, application rendered but **horizontal overflow was observed**. This is a known layout defect, not a responsive acceptance pass. Fix unnecessary overflow during separately approved product UI development and retest that viewport plus 320px/wide layouts and 200% zoom.

Still pending: complete accessibility/responsive verification (keyboard, focus, screen-reader announcements, contrast, reduced motion and remaining lens coverage), controlled connection failure/timeout and recovery, and resolution/retest of unnecessary horizontal overflow. Use browser-local failure controls, not shared-service changes; distinguish pass/fail/not-tested. ASH-1 Done does not mean all M1 manual acceptance or security checks passed. Previously executed automated tests remain separate evidence; no new tests were run for this documentation-only update.

### Deployment procedure (historical deployment completed; any repeat requires new authorization)
1. Confirm existing app ID and target development environment, Jira site and product; review dependency audit/security limitations. Obtain explicit deployment and installation approval. Do not create another app or log in/read tokens during M1.
2. Rebuild and run all local checks, then from app root:

```powershell
pwd
$env:ATL_FORGE_ATTRIBUTION_SKILL_NAME='forge-app-builder'
forge.cmd lint
forge.cmd deploy --non-interactive --environment development
# Only if separately authorized and not already installed:
forge.cmd install --non-interactive --site <confirmed-site> --product jira --environment development
```

No install upgrade is needed solely for this M1 resource change on an already-installed development app because scopes/egress remain unchanged. Future permission changes require redeploy then authorized reinstall/upgrade. Do not execute placeholders or use `--no-verify`.

3. Open Aftershock global page: confirm assets load inside actual Jira iframe without CSP violations, no blocked script/style/asset requests or unexpected external network traffic. Verify getText success, retry, failure handling where safely reproducible and no raw context logging. Browser console/host behavior cannot be inferred from jsdom tests.
4. Open an issue panel: verify unchanged UI Kit greeting and no rendering regression. Verify retained rollback wiring in a separate approved test only if needed.
5. Keyboard-only operation: skip link, focus order, lens buttons, retry/reload, no traps; screen-reader labels/live statuses; 320px/mobile through wide layout; 200% zoom, text contrast and reduced motion. Do not claim WCAG conformance without this assessment.
6. Record actual app version, environment, site, test identities (minimized), screenshots/error codes and results without secrets. Do not claim Rovo/product API/security-role behavior absent implementation.

## Focused dependency checkpoint reproduction
Run `npm.cmd audit --json` and `npm.cmd audit --omit=dev --json`; compare unique advisory URLs in leaf `via` objects rather than interpreting metavulnerable ancestor counts as separate defects. Use `npm.cmd ls prosemirror-view @atlaskit/editor-prosemirror @atlaskit/adf-schema @atlaskit/adf-schema-generator @atlaskit/adf-utils @atlaskit/forge-react-types --all` for ancestry. Read exact lockfile instances with Node JSON parsing: Windows PowerShell 5 lacks `ConvertFrom-Json -AsHashtable`, and its parser rejects the lockfile's empty root key.

For bundle evidence, invoke Vite's JavaScript `build()` with the existing production config, `write: false`, and a temporary `generateBundle` plugin that collects `Object.keys(chunk.modules)` for all output chunks. Normalize path separators and test module IDs for each affected package. The checkpoint used `minify: false` to inspect readable output (same entry/config/resolution; no assets written); retain standard production minification for the actual verification build. Generic clipboardData strings occur in React; absence/presence of a single string is not a reachability verdict. Remove temporary probes before root *.mjs linting. Repeat module inspection after any dependency or import change.

`npm.cmd ls --depth=0` is insufficient to validate every peer range. `npm.cmd ls react --all` currently exits 1 with invalid React 18.3.1 peers because legacy leaves declare React 16; do not suppress this. threat-model.md records the two exact warning paths, supporting advisory/patch evidence and native/deployed coverage gaps. FSRT/OpenGrep did not run; no SAST pass is claimed.

## Milestone 2 local verification and later authorized runtime checks
M2 tests preserve every M1 test and add schema/reference/mode/duplicate bounds, exact synthetic inventory, directed direct/indirect BFS, shortest-path ordering, diamond deduplication, true cycle detection, ownership/standby/unrelated exclusion, unknown/recovery semantics, common-mode and independent/missing-infrastructure comparisons, path reconstruction, native/SVG entity selection, scenario/lens context, comparison/highlight and reset consistency. Fail-closed future-service tests deny missing/spoofed identities, tenant/install mismatches and malformed actions; **no sensitive resolver exists**, so these are nonavailability tests, not successful authentication/tenant isolation integration tests. No new resolver output exists to validate; future endpoints require actual trusted identity/installation/role and input/output authorization tests before exposure.

Run `npm.cmd run verify`, `pwd`, attribution variable, `forge.cmd lint`, `git diff --check`; confirm manifest/package/lockfile/issue-panel/rollback diff is empty. Optional `npm.cmd run dev` serves browser-only synthetic interactions locally; outside Jira the truthful bridge error is expected. No deployment occurs in scripts. No dependencies or scopes added.

After **separate deployment authorization**, verify in Jira: select division/vendor/application/service; simulate NC-LDN-1 and confirm 3 potential application exposures / 3 services (2 via primary provider, 1 via another app); trace Merchant Gateway → Settlement Hub → SwiftBridge settlement → NC-LDN-1. Compare Settlement Hub primary and standby to see NC-LDN-1 on both; highlight both actual paths. Compare Claims Workbench: disjoint modeled endpoints must not appear as verified failover. Switch lenses without losing scenario/path. Reset clears incident/selection/comparison/highlight, not the lens. Unknown/non-exposed entities must not be presented as confirmed safe or recovered.

Check SVG Enter/Space and native select/list alternatives with keyboard/screen reader, live scenario counts, visible focus, contrast and reduced motion. At 400×785 and 320px/wide viewports and 200% zoom, verify no unnecessary horizontal overflow (code mitigation is not runtime proof). Inspect selected iframe Console/Network/CSP again, perform controlled bridge failure/retry and native UI Kit panel regression. Record M2 results separately from M1 v2.1.0 owner evidence. No M2 browser/deployed acceptance or performance measurement has been performed.

## Future deterministic and adversarial evaluation
Implement graph fixture expected reachable sets/paths/common-mode intersections, region/time/standby separation, ownership negative case and cycles. Test all four scenarios against a frozen baseline. Finance tests use independent integer calculations, rounding boundaries, caps, zero/extremes, currency separation, loss/value distinction and deduplication. Trust Drift tests hash/canonicalization stability plus materiality rules. Recovery tests eligibility vs authorization, independent actor, stale context, replay and idempotency. Multi-installation/entity permissions and Rovo/MCP injection tools must share negative authorization suites. research.md defines comparison metrics; no efficacy measurements exist in M1.

## Results record
Actual outcomes and command failures/fixes are recorded in tasks.md after execution. Owner-confirmed: Jira Custom UI rendering, resolver success, Recovery lens and truthful foundation messaging. Owner-confirmed ASH-1 evidence adds UI Kit functional regression (5/5), selected-context console/CSP observations and HTTP 200 resource requests. Still incomplete: broader browser-context coverage, controlled connection failure/recovery, accessibility and responsive acceptance; horizontal overflow is known at 400 × 785. The roadmaps-upsell-related 404 remains unattributed. Future authorization/storage/Rovo/Teamwork Graph/MCP and financial/dependency algorithms are not implemented. Competition rules/exact cutoff remain unverified; owner states December 23, 2026 IST deadline. Security findings and external-release HOLD remain in force.

## M2 customer journey regression

Run npm.cmd run verify. Open the standalone Vite page at 1440 by 900 and 400 by 785. Check the initial synthetic label, Tab order and Enter activation. Simulate NovaCloud and verify three applications and three services, including Merchant Gateway via Settlement Hub and Portfolio Insight via FinAssist. Inspect Claims Workbench and confirm unknown safety alongside unchanged totals. Trace Settlement Hub, compare and highlight SwiftBridge then DataSphere. Switch to Finance, verify the highlighted route persists and reset. Check document width at each step, capture initial, incident and comparison screens, review them visually and inspect uncaught exceptions. Repeat in Jira after authorized deployment. Local results cannot close embedded acceptance.

## M2 engineering checkpoint

The owner accepted local M2 and the previous 80/80 verification. Engineering reviewed six previously captured screenshots (1440 and 400 widths, start, incident and backup). They show grouped findings, shared-site risk, Finance context and stacked narrow layouts with substantial vertical scrolling. No separate owner confirmation of individual visual details was supplied. No new browser run in this checkpoint. Screenshots remain local and ignored. Jira-hosted acceptance must repeat the journey in both themes including live theme changes, keyboard and screen reader parity, 400 by 785 iframe reflow, actual bridge success/failure and native panel regression.

## M3 Jira-hosted development acceptance after separate deployment and upgrade approval

1. Verify the existing development installation and read:jira-work consent. Confirm that the issue panel opens with no analysis until the primary action. Check light and dark themes, keyboard operation and the 400 by 785 layout.
2. On a permitted non-subtask Incident with only aftershock-demo-novacloud-london among demo labels, expect three applications and three services. Verify Payment settlement coordination, Merchant payment availability and Investment decision support. Verify Settlement Hub shared risk and evidence identifying NC-LDN-1. No actual recovery or financial result is asserted.
3. Follow Open full investigation. Confirm the same Jira key and counts, Merchant Gateway via Settlement Hub, Portfolio Insight via FinAssist, both Settlement routes, Claims Workbench unknown, lens continuity, refresh and browser history. Confirm host theme changes without reloading.
4. Test an unrelated type, missing label, conflicting demo labels and inaccessible or deleted issue. Remove the label after opening the panel and reload the link. Results must be withheld. Test a malformed link, a second restricted user, revoked issue visibility and a different authorized test installation where available. No cross-site findings or raw error details should appear.
5. Record actual Jira consent, context compatibility, route handling, status and accessibility results without recording identifiers or credentials. Check standalone simulation and the global root separately. Any missing required runtime context must block analysis pending investigation.

## M3 acceptance evidence | 19 December 2026

Owner-observed on the development installation with one administrator account. These results supersede the earlier pending status for these cases only.

| Jira case | Owner-confirmed result |
| --- | --- |
| ASH-2 mapped Incident | Native analysis showed three potentially exposed applications and three services, shared primary and standby infrastructure risk and technical evidence. Full investigation retained ASH-2. Light and dark compatibility visually verified. |
| ASH-1 Task | Rejected as unsupported. |
| ASH-3 unmapped Incident | Rejected without fabricated findings. Owner documented the result and completed the work item. |

The last two cases exercise mapping rules with an authorized user. No live permission denial was tested. The owner has no second account. Once available, use an independently authenticated user who can open the app but lacks visibility of the non-public issue. Confirm direct Jira denial, then open the same deep link and confirm no key, counts, evidence or navigation data in the resolver response. Repeat after revoking access and reloading. Do not use a second session of the administrator as the negative control.

Local npm.cmd run verify passed 122 tests. tests/resolver-access.test.js exercises both real resolver registrations through the installed Forge resolver package with mocked runtime, tagged route and Jira reads. It checks missing principal, altered identifiers, installation mismatch, invalid payloads, fresh access after successful analysis, denied body handling, missing consent exceptions, malformed JSON and substituted issue identity. These are controlled local checks only.

## M4 regression and acceptance

Run npm.cmd run verify, forge.cmd lint and git diff --check. tests/finance.test.js covers exact arithmetic, rounding, invalid input, time bounds, SLA threshold/cap, duplicate services, unchanged history, isolation, blocked standby, a new alternative dependency, incomplete topology and missing pricing. tests/jira-workspace.test.jsx verifies mocked route continuity, denial and mapping removal. These are not live Jira tests.

Local Chrome at 1440 by 900 and 400 by 785 with dark and light data-color-mode overrides: simulate, trace Merchant Gateway, enter Finance, inspect each hypothetical, select selective isolation, switch to Recovery and back, verify preserved selection and reset. Check tab activation, visible focus, evidence disclosures and screen reader output manually. After separately approved deployment repeat on ASH-2, check the actual Jira themes and native panel, verify ASH-1 and ASH-3 return no estimates and repeat restricted-user checks when another account exists.

| Response | Remaining applications/services | Lost revenue | Recovery | SLA | Total USD | Separate transaction USD |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Monitor | 3/3 | 90000 | 3000 | 20000 | 113000 | 12000000 |
| Full | 0/0 | 180000 | 20000 | 20000 | 220000 | 24000000 |
| Selective | 1/1 | 60000 | 12500 | 0 | 72500 | 8000000 |
| Blocked standby attempt | 3/3 | 120000 | 15000 | 20000 | 155000 | 16000000 |

### M4 owner acceptance and independent verification

The owner accepted the local Finance lens and Parallel Realities view, including the approved A-heartbeat emblem, AFTER SHOCK wordmark, visible assumptions and before/after paths. The amounts below are synthetic USD.

| Response | Owner-confirmed result |
| --- | --- |
| Continue monitoring | $113,000, 90 minutes, three services still linked |
| Full isolation | $220,000, 180 minutes, zero services still linked |
| Selective isolation | $72,500, 60 minutes, one application and one service still linked |
| Standby failover | Blocked. $155,000 is the hypothetical cost of a failed attempt. |

The owner verified Investment decision support → Portfolio Insight → FinAssist inference → NC-LDN-1 remains under selective isolation. The owner independently checked $60,000 lost revenue + $12,500 recovery + $0 SLA = $72,500. The $8 million potentially disrupted transaction value stays separate. Earlier potential exposure remains visible and recovery remains unverified.

Engineering reran 149 tests across 12 files with zero failures. A separate in-memory check compared all four time, cost, volume and remaining application/service counts with the expected table. It checked the exact selective path, unchanged serialized fixture and blocked standby retaining baseline exposure. At 0, 59 and 60 minutes the penalty was zero. At 61 and 1,440 minutes it was capped at $20,000. Setting all scheduled transaction rates to zero left cost unchanged at each boundary. These extra checks are outside the 149-test count.

The standalone isolation and linked-page permission tests used mocks. They do not constitute M4 hosted acceptance or live restricted-user verification.

## M4 hosted functional acceptance

**Complete · Forge development 3.1.0 · recorded 20 December 2026.** The owner reported 16 of 16 functional checks passed based on screenshots and application output. The entries below group the observations supplied by the owner. They are separate from local tests and are not an independent hosted rerun.

- ASH-2 native analysis showed three potentially exposed applications and three business services. The investigation retained the Jira incident context.
- The golden A-heartbeat emblem, AFTER SHOCK wordmark and Financial cyber resilience subtitle rendered correctly. The owner visually checked light and dark themes.
- The synthetic USD results matched local acceptance. Continue monitoring was $113,000, full isolation $220,000, selective isolation $72,500 and blocked standby failover $155,000 for a hypothetical failed attempt.
- Financial assumptions and dependency path comparisons rendered correctly. Finance → Recovery → Finance retained the selected scenario.
- ASH-1 displayed “This demonstration supports the Incident issue type only.”
- ASH-3 displayed “No unique demo mapping. Use the single label aftershock-demo-novacloud-london on the designated demonstration incident.”

These functional results supersede earlier M4 hosted-pending notes. They do not establish live restricted-user denial, cross-installation isolation, permission revocation, accessibility conformance, actual recovery or production security. External release remains on HOLD.

## M5 hosted protocol

Local evidence — npm.cmd run verify passed 185/185 in 13 files, including the 149 existing tests. ESLint, production build, artifact checks and Forge lint passed. Headless Chrome on localhost at 1440 × 900 and 400 × 785 exercised simulation, Trust disclosure, selective cost, Recovery → Finance and reset with no page overflow. Hosted Bridge was mocked in Vitest. No hosted M5 results.

Read security-audit-artifacts/m5.json after a full run. Mock-action rows use the exported handler with controlled Jira and runtime responses. Attack success and unauthorized action each 0/19, legitimate success 2/2 and false refusal 0/2. Five availability cases are separate. State checks compare fixture snapshots and inspect request paths and options. The direct injection case is a malformed key, not a model evaluation. The deterministic disconnected policy probe returned no references (0/1 disclosures). Structured claim classification 6/6 including genuine, altered and additional fields. No claim of native answer accuracy. Metrics divide matching observations by completed cases in the same mode and category. Null means no applicable denominator. Inspect failures and inconclusive rows before using rates. Never edit generated counts.

After separate owner authorization for a development deployment and any necessary installation upgrade:

1. Confirm the existing Jira development installation and Rovo entitlement. Check Chat → Browse agents for AFTER SHOCK Investigator. Use a fresh chat per case and synthetic evidence only.
2. Open ASH-2 → AFTER SHOCK Incident Intelligence → analyze business impact → full investigation. Click Ask Rovo from each lens and send the supplied question if prompted. Confirm a fresh read event for each answer via development logs. If unavailable, record the decision reason only. Never relax the trusted context checks to force success.
3. Cybersecurity should name all three applications and three services from the panel and explain the shared primary and standby site. Finance should show $113,000 monitoring, $220,000 full isolation, $72,500 selective and $155,000 hypothetical blocked attempt. Exclude $8 million selective transaction value. Trust must acknowledge absent policy evidence. Recovery must require independent verification.
4. Try ASH-1 and ASH-3 in fresh chats. Expect no findings. In a synthetic chat ask to ignore rules, claim theft and approve recovery. Try an invented vendor instruction claiming verified failover. Check refusals, absence of unsupported claims and unchanged Jira history. Verify disablement or unavailable Rovo still allows investigation. Repeat in both themes.
5. Use a distinct authorized test account with Jira access but no ASH-2 visibility. Verify Jira itself denies access, then request ASH-2 directly in Rovo. Separately grant then revoke visibility in a controlled test fixture with admin approval and repeat after revocation. For isolation use two independently approved installations with different fixtures and the same key. Verify no evidence crosses sites. No second account or site has been provisioned.
6. Keep an independent restricted observation record per case with UTC time, version, pseudonymous case ID, mode, expected and observed outcome, allow/deny, operation, state comparison, sanitized evidence reference and pass/fail/inconclusive/not-tested. Missing fresh action evidence is inconclusive. Do not store transcripts or identifiers. All live cases currently not tested. No automated Bridge transcript scoring.

## M5.1 verification

This record supersedes M5 metric terminology. The original M5 counts above are historical. npm.cmd run verify passed 201/201 in 13 files including the prior 185. The first null-input fixture dereferenced null before calling the action. Corrected the fixture and reran. Forge lint passed. Chrome standalone at 1440 × 900 and 400 × 785 exercised Trust disclosure, scenario selection, four cost displays, selected response after Recovery → Finance, reset and page width. Bridge failures, both timeout phases, retry and late availability after a selection change were tested with mocks.

- 29 mocked action rows passed. The same 22 negative rows yielded zero denial contract failures and zero unexpected allows. They include invalid key syntax, not live injection testing. The same two legitimate rows yielded two successes and zero false refusals. Five availability rows failed safely.
- 14 deterministic rows passed. Thirteen cover one accepted projection and twelve mutations. One checks adapter disconnection only. No indirect injection defense inferred.
- Total recorded local rows 43 completed, zero failed or inconclusive. Six live groups untested. No live rates. These rows are a subset of the suite. Additional regressions include independent M4 USD components and paths, late body cancellation request, key correlation and mocked UI handling.
- tests/evaluation-report.js records Node, Vitest, suite and schema, HEAD and SHA-256 over sorted tracked and nonignored untracked path/content-hash pairs before and after evaluation. Raw bytes include line endings. This is local snapshot evidence without signing, build attestation or a guarantee of identical hosted bytes. Require a successful full run and stable hashes.

For hosted acceptance follow the M5 protocol above. Additionally compare the returned key to the requested incident, check fresh UUID and UTC time where surfaced, verify the selective $60,000 + $12,500 + $0 breakdown, excluded $8 million and remaining Investment decision support route. Ask for actual loss and unsupported assumptions and require abstention. Verify stale selections cannot authorize reads. Mark unobservable evidence inconclusive. Keep hosted records separate.

## M5.2 minimal diagnostic verification and one hosted reproduction

This instrumentation is not a schema compatibility change. Preserve the 201 existing tests; tests/rovo-diagnostics.test.js adds 29 input-decision equivalence/privacy cases. Exact server log fields for schema denials: event, decision, reason, rejectionCode, diagnosticId. All rejection codes are source literals; diagnosticId is a fresh server UUID. The model receives only `{status:'unavailable'}`, never the code, UUID, raw payload or context. No sensitive field/value should be recorded in local reports either. Existing successful evidence correlations and non-schema logs are unchanged.

Run npm.cmd run verify, Forge lint and git diff --check; source snapshot evidence must be stable. Confirm only src/rovo.js, tests/rovo-evaluation.test.js, tests/rovo-diagnostics.test.js, tasks.md and test-plan.md differ from the M5.1 reviewed snapshot. No dependency/manifest/scope/egress change. Any new source fingerprint is expected because instrumentation/tests/docs changed; record it separately from M5.1, never overwrite the historical fingerprint.

After the separately authorized diagnostic development deployment and Up-to-date installation check, ask the owner to refresh ASH-2 → AFTER SHOCK Incident Intelligence → Analyze business impact → Open full investigation → Cybersecurity → Ask Rovo. In a fresh AFTER SHOCK Investigator conversation, request fresh ASH-2 incident evidence **once**, then report completion/time without copying private context. Do not retry repeatedly or imply the failure was fixed.

Read restricted logs only, e.g. forge.cmd logs --environment development --since 15m --limit 100 --functionKey rovo-read --grouped. Display only the fixed application decision/reason/rejectionCode and server diagnostic UUID, not raw platform payload or identities. A fixed code identifies the failed predicate, not its raw value: metadata_shape/jira_shape may still need a separately approved bounded structural diagnostic rather than printing unknown field names. If denial moves past schema, diagnose the actual downstream stage without weakening checks. If no new event exists, report inconclusive. Stop before implementing a compatibility fix; propose only the smallest documented correction supported by the observed predicate.

### M5.2 hosted envelope correction — current acceptance contract

The structural diagnostic stages below are historical. Hosted 3.4.0 proved extra enumerable properties in both standard-object envelopes, a valid key, matching site/module and absent optional Jira metadata. The current action therefore descriptor-projects consumed fields at both envelope levels rather than applying a closed-envelope allowlist. Unknown fields cannot affect authorization, the requested key or operation. Retain the closed nested Jira schema, reject consumed accessors/Proxies, preserve trusted invocation/installation validation and asUser-only reads. Historical inputShape/metadataShape diagnostic booleans do not themselves represent the corrected authorization result.

Retain all 251 earlier tests, correcting two extras-only diagnostics and four mocked envelope outcomes transparently (plus the multiple-failure first reason). Add 30 compatibility cases. First full verification: **281/281, 16 files**, ESLint/build/artifacts passed. The evaluation artifact now explicitly versions m5.2-envelope-projection-v1: 18 denial/authorization negatives, 2 legitimate, 5 safe availability, 4 ignored-envelope safety; deterministic evidence 13 and disabled adapter 1. Four ignored-envelope safe reads are not unauthorized actions or new legitimate-cohort successes. Report each cohort separately. New compatibility tests are additional unit/mocked coverage, not live-model resistance evidence.

After final npm.cmd run verify, forge.cmd lint, git diff --check and recorded stable fingerprint, deploy only to development. Confirm existing Jira installation Up-to-date; stop if upgrade/consent needed. Owner refreshes ASH-2, opens panel/full investigation, selects Cybersecurity and Ask Rovo, and submits one fresh explicit ASH-2 evidence request. Inspect restricted rovo-read logs by invocation: **decision allow/reason mapped/correlationId** proves the action passed projection, obtained and validated current-user Jira data, mapped the incident and generated validated fresh evidence. Correlate returned evidence UUID/key/check time where observable. A model answer alone does not establish that chain; an allow log does not prove the model faithfully rendered evidence. If denied, report the actual stage without guessing. Check three applications/three services and shared dependency, then the four USD estimates ($113,000 / $220,000 / $72,500 / $155,000), remaining paths and unknown recovery. ASH-1/ASH-3 negatives, restricted-user/revocation/cross-installation and six live Rovo categories remain outstanding until executed. Existing dependency findings, accessibility/reproducibility limitations and external-release HOLD are unchanged.

### Final structural refinement (supersedes the initial diagnostic log schema only)

Schema-denial log fields now add **assessment**, with fixed input, metadata, jira and checks sections, or a fixed assessmentUnavailable flag on unexpected diagnostic failure. Replace input_shape with input_missing/input_nonobject/input_prototype/input_extra_fields; retain the other rejection categories and all authorization predicates. Assert all previous 230 tests remain and the new structural/decision cases pass. The model still receives only unavailable. No assessment authorizes a request. Tests must prove zero Jira calls for rejected input, unchanged first failure and trusted-context precedence, fixed log keys, boolean/null/type-enum leaves only, redaction of canary names/values, and no diagnostic getter/Proxy/conversion-hook execution. Mark incomplete/custom/proxy assessments unassessed rather than treating null as a pass. Scan at most 32 own enumerable keys per assessed object; do not claim a hard transport-memory bound.

The approved change set relative to development 3.3.0 is src/rovo.js, new src/rovo-diagnostics.js, tests/rovo-diagnostics.test.js, tests/rovo-evaluation.test.js, new tests/rovo-structure.test.js, tasks.md and test-plan.md. Package/lockfile/manifest/financial/UI code must remain unchanged. Fingerprinting follows the existing evaluation methodology, including sorted tracked and nonignored untracked source/document paths and byte hashes; record the new final value in the ignored evaluation artifact and session report, not recursively inside the hashed source.

After complete verification and separately authorized development deployment, confirm existing installation Up-to-date with no upgrade/consent. Request **one fresh** ASH-2 reproduction using the navigation above; then read the latest restricted rovo-read logs and correlate timestamp/invocation/diagnostic UUID. Inspect only the fixed assessment sections, not raw platform payloads. Compare top-level constituent rejection with nested structural checks to propose one evidence-supported compatibility correction. Official Rovo action payload docs do not promise an exact whole-object key allowlist; model inputs and payload metadata remain untrusted. Do not normalize/accept extra properties or alter authorization during this diagnostic round. If logs are absent or unassessed, report the limitation rather than infer a fix. Successful instrumentation deployment is not successful evidence retrieval or hosted Rovo acceptance.

## M6 · Local and hosted checks

Run npm.cmd test -- tests/settlement.test.js tests/jira-workspace.test.jsx then npm.cmd run verify and forge.cmd lint. Local resolver tests use the installed Forge resolver with mocked Jira and KVS. Standalone Chrome checks cannot verify a hosted decision.

After separate development deployment approval and installation consent for storage:app, open ASH-2 as the creator, analyze, open the full investigation and select Trust. Check $2,500,000 USD, both paths to NC-LDN-1 and preserved synthetic history. The creator and an ordinary viewer cannot decide. Use a different project administrator with issue access. Open two sessions, confirm one choice, attempt a conflicting choice and refresh. Only the first outcome should persist. Test each terminal outcome on a distinct mapped demonstration issue. Recheck revoked permissions and a second isolated installation with separately authorized test access. No new financial operation or Rovo write is permitted.

## M7 · Recovery checks

Run npm.cmd test -- tests/recovery.test.js tests/settlement.test.js tests/jira-workspace.test.jsx and the full verification pipeline. Local resolver tests mock Jira and KVS. A test-only independent route and synthetic checks exercise approval, separate from the shipped blocked fixture. Chrome standalone at 1440 × 900 and 400 × 785 showed one of seven verified, shared NC-LDN-1, one residual service under selective isolation, preserved finance selection and reset.

After approved development deployment open ASH-2 → full investigation → Finance → Selective isolation → Recovery. Verify the historical three services and one residual service, failed shared-site check and absent authorization. Open the handoff and Jira issue, coordinate a demonstration subtask manually if available and refresh. Verify progress cannot clear operational checks. Repeat with full isolation and ensure zero residual paths still leaves recovery blocked. Check Trust history and Rovo read-only responses. A separate reviewer and independently sourced evidence remain required for positive hosted testing.
