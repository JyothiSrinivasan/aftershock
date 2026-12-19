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

## Future deterministic and adversarial evaluation
Implement graph fixture expected reachable sets/paths/common-mode intersections, region/time/standby separation, ownership negative case and cycles. Test all four scenarios against a frozen baseline. Finance tests use independent integer calculations, rounding boundaries, caps, zero/extremes, currency separation, loss/value distinction and deduplication. Trust Drift tests hash/canonicalization stability plus materiality rules. Recovery tests eligibility vs authorization, independent actor, stale context, replay and idempotency. Multi-installation/entity permissions and Rovo/MCP injection tools must share negative authorization suites. research.md defines comparison metrics; no efficacy measurements exist in M1.

## Results record
Actual outcomes and command failures/fixes are recorded in tasks.md after execution. Owner-confirmed: Jira Custom UI rendering, resolver success, Recovery lens and truthful foundation messaging. Owner-confirmed ASH-1 evidence adds UI Kit functional regression (5/5), selected-context console/CSP observations and HTTP 200 resource requests. Still incomplete: broader browser-context coverage, controlled connection failure/recovery, accessibility and responsive acceptance; horizontal overflow is known at 400 × 785. The roadmaps-upsell-related 404 remains unattributed. Future authorization/storage/Rovo/Teamwork Graph/MCP and financial/dependency algorithms are not implemented. Competition rules/exact cutoff remain unverified; owner states December 23, 2026 IST deadline. Security findings and external-release HOLD remain in force.
