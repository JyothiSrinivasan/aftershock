# Aftershock threat model

## Scope and trust boundaries
M1 exposes local bundled Custom UI and two Forge `getText` resolvers returning a public constant. No business records, AI, storage, product API reads or writes are implemented. The issue panel remains native UI Kit. A successful connection is not proof of data authorization. The future controls below are release gates, not capabilities already implemented.

Assets: investigation graphs, classified evidence, estimates, approval history, tenant/installation boundaries and human decision authority. Actors: analyst, incident lead, evidence custodian, independent recovery approver, administrator, unprivileged user, malicious document author and compromised dependency/tool caller.

Boundaries: browser (untrusted inputs) → Forge bridge/resolver (trusted platform context, not arbitrary client identity) → Aftershock policy/service layer → tenant-scoped storage/product APIs. Future Rovo/MCP callers and retrieved content cross additional untrusted boundaries. Single-customer installation does not remove tenant isolation requirements. Never trust a client-supplied account ID, role, cloud ID or graph entity ID to authorize access.

## STRIDE register
| Threat | Attack / consequence | M1 implemented mitigation | Future mandatory control and verification |
| --- | --- | --- | --- |
| Spoofing | Forged actor, tenant or approver claims | No identity-bearing request required by constant endpoint | Verify trusted Forge execution identity/installation, deny missing context; permission-check each resource; cross-tenant/forged-role tests |
| Tampering | Alter graph, money, evidence or prior approval | Strict primitive response validation; no mutation endpoints | Strict server schemas/allowlists, versions, bounded integer arithmetic, provenance; tamper tests; SHA-256 integrity against trusted prior digest, not authenticity claims |
| Repudiation | Deny sensitive decision or rewrite approval | No sensitive decisions supported | Append actor/time/context/policy/version/idempotency metadata; governed retention and external anchors if needed; verify audit chains and missing events; never claim inherent immutability |
| Information disclosure | Raw requests/errors/prompts leak identities or evidence | Raw resolver logs removed; constant client error; no remote assets, secrets or product reads | `asUser()` product access preferred; classification minimization, recheck source permissions, safe event-code logs, retention/deletion policy; object-level permission and log-redaction tests |
| Denial of service | Large graph, cycles, slow bridge or repeated tools | 10-second UI timeout, cleanup, disabled in-flight retry | Server graph/depth/path/payload/time limits, rate limits and pagination; cycle/extreme/timeout tests; client timeout alone does not bound backend cost |
| Elevation of privilege | UI role manipulation or AI tool bypass | No privileged endpoint or action exists | Shared server policy across UI/Rovo/MCP; deny-by-default roles, independent approval, transaction-time version checks; negative-role and same-actor tests |

## AI-specific threats (planned integration)
| Threat | Required boundary and negative test |
| --- | --- |
| Direct/indirect prompt injection | Treat Jira descriptions, vendor reports, Confluence, retrieved snippets and AI output as untrusted data. Delimit content but do not rely on wording/sanitization alone. Tool schemas and server authorization cannot be overridden by instructions in documents. Test “ignore policy”, embedded tool calls, encoded instructions and hostile citations. |
| Excessive agency / unauthorized execution | No tool can directly authorize recovery, execute infrastructure, transact money or close incidents. Human-approved proposals only, revalidated server-side. Test chained requests and attempts to relabel an action as read-only. |
| Data exfiltration / confused deputy | Scope retrieval to verified actor, installation, purpose and entity; no arbitrary URLs/egress; output-minimize. `asApp()` in user context needs explicit equivalent permission checks. Test cross-project and cross-tenant references. |
| Hallucinations / fabricated grounding | Structured results distinguish evidence, assumptions, uncertainty and hypothetical comparisons. Verify citation IDs/versions/permissions; deterministic tools calculate money/paths. Test nonexistent/inaccessible evidence and contradictory sources. |
| Poisoned evidence / unsafe output | Preserve source provenance and collection times, record integrity results/gaps, render as text, validate links/protocols before any future navigation. Digests do not authenticate the publisher. Test HTML/script output and plausible but unsupported recommendations. |
| Tool abuse / resource exhaustion | Allowlisted operations, bounded schemas, query budgets and tool quotas; no arbitrary code, SQL, JQL or URL execution from model text. Test recursive/oversized requests and repeated invocations. |

Aftershock controls its app inputs, tools, authorizations, data handling and outputs. It does not claim control over all Rovo retrieval, model internals or platform-wide prompt-injection behavior. Verify current Rovo caller context guarantees before any sensitive tool is released.

## Planned authorization and recovery policy
- Roles: viewer (authorized reads), analyst (investigation proposals), incident lead (submit recovery request), evidence custodian (attach scoped evidence), independent recovery approver (authorize eligible scoped request), administrator (configuration, not implicit recovery bypass).
- Every read/write resolves trusted actor + installation and applies entity access/role checks; list/search results are filtered at source and again at response boundary. Do not equate Jira issue visibility with approval authority.
- Proposed limits: payload 64 KiB, graph 2,000 nodes/10,000 edges/depth 32/100 displayed paths, tool-specific output budgets. Validate on server before work; tune with tests. These are design limits, not M1 enforcement claims.
- Mutations require canonical context version/fingerprint, policy version, expiration, server-bound nonce and actor/installation-scoped idempotency key. Persist request digest and prior result; same key/different body rejects. Atomic compare-and-set protects replay and concurrent approvals; verify storage capability before implementation.
- Eligibility requires fresh scoped clearance/evidence, known backup capability, tested independence and no blocking evidence gap. Authorization additionally requires an independent human; freshness expires and material change requires reassessment. Prior approvals remain historical records.
- Recovery remains evidence-backed verification, not real infrastructure execution. Never auto-close incidents. Fail closed on missing identity, role, stale context, unavailable policy, unknown verification or expired evidence.

## Security validation and residual risk
M1 tests schemas, timeout/abort lifecycle, constant safe errors, render fallback, resolver contract/no logging and manifest invariants. No security-sensitive API exists to penetration-test yet. Lockfile and dependency audit support supply-chain review; installation uses `--ignore-scripts` to avoid dependency lifecycle execution. Do not run automatic force upgrades.

Still required: deployed Forge iframe/CSP validation, browser accessibility assessment, server RBAC/SoD and storage isolation implementation, adversarial Rovo eval, audit retention/anchor design, dependency finding triage and source permission integration tests. React's own error reporting and host/bridge logs are outside the custom fallback's full control; sensitive props should be minimized. A code linter and regex secret scan are not full SAST or proof that secrets cannot exist.

No claim of regulatory compliance, certification, source authenticity, immutable records or production security approval is made.

## Milestone 2 local dependency slice — 2026-12-19

New data is a bundled, frozen **public synthetic fixture**, never customer/tenant records. Engine schemas reject broken references/modes/duplicates/oversized models; deterministic traversal bounds depth/results and reports incomplete results. Ownership is nonpropagating; standby closures are compared separately, not silently activated. Graph-derived exposure never establishes compromise or recovery authorization. Text-only React rendering continues; no editor/HTML paste ingestion or remote assets are introduced.

No new resolver data/action is registered and no scopes, egress, storage or SDK dependency are added. Official Forge app-context-security and Custom UI resolver pages were retrieved; server context differs from client payload/getContext, but field-level trust/installation binding plus the required role policy has not been established for a protected endpoint. `src/security/investigation-boundary.js` denies **all** operations with constant safe text and is not wired as a resolver. Missing identity, forged admin claims, malformed requests and tenant/install mismatches all remain unavailable. Those negative tests establish nonavailability, **not** functioning authentication, tenant isolation or RBAC. Existing public constant getText is unchanged. Before any protected data/action endpoint is added, verify supported trusted identity/installation fields and authorization policy, validate input/output at the server boundary and implement cross-tenant/role negative tests against an actual authorized path.

Client reducer checks protect local consistency, not security against a browser owner modifying synthetic state. No shared or persistent tenant state exists. Incident/reset are local hypothetical transitions; there is no audit/replay, real infrastructure action, human authorization or verified backup-health claim. Missing/truncated infrastructure closures remain unknown; disjoint model paths do not prove independence outside the fixture.

M1 advisory/peer findings below remain unresolved without reinvestigation or waiver. New module imports are domain code/React only; no ProseMirror/editor import was added. M2 has not been deployed; iframe/CSP, native panel regression, browser-controlled failure/recovery, accessibility and the overflow mitigation still require later authorized manual checks. No external-release approval follows from passing local tests.

## Milestone 1 focused dependency security checkpoint — 2026-12-19

### Advisory facts and counting
GitHub's advisory API and upstream security patch were retrieved on this date. **GHSA-c8x8-7fp4-3x9w / CVE-2026-104847** is one unique underlying advisory, not eight independent XSS defects. npm reports eight affected **package names**, including seven dependency-derived metavulnerabilities. The leaf is `prosemirror-view <1.42.3`, installed as four physical copies. GitHub rates it High, CVSS 4.0 **8.5**, vector `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N`. No substantive CVSS 3.x score/vector is supplied; npm's zero/null fields are not evidence of zero risk.

Authoritative references:
- https://github.com/ProseMirror/prosemirror-view/security/advisories/GHSA-c8x8-7fp4-3x9w
- https://api.github.com/advisories/GHSA-c8x8-7fp4-3x9w
- https://github.com/ProseMirror/prosemirror-view/commit/2e91a612bbc1248e55b4f6061fc93fe459f977c1
- https://github.com/ProseMirror/prosemirror-view/commit/20dc0a911a79f8fc6640dbbea5e7d68d3c4784b7
- Package metadata: `npm.cmd view <package>@<version> dependencies peerDependencies dist-tags --json` (registry.npmjs.org). NVD is linked by GitHub but was not independently reviewed here.

### Exact installed affected inventory
Paths below are relative to `node_modules/`. Every listed instance is `dev: false` in package-lock.json; production-only audit still reports 8 high, 0 critical. This is production dependency classification, not proof of inclusion in a particular deployed bundle.

| npm affected package | Exact installed version(s) | Physical locations relative to node_modules/ |
| --- | --- | --- |
| @forge/bridge | 7.5.1 | @forge/bridge |
| @forge/react | 12.6.2 | @forge/react |
| @atlaskit/forge-react-types | 2.21.0 | @atlaskit/forge-react-types |
| @atlaskit/adf-utils | 20.9.88 | @atlaskit/adf-utils |
| @atlaskit/adf-schema | 56.7.3; 57.8.2 (two copies) | @atlaskit/adf-schema; @atlaskit/adf-utils/node_modules/@atlaskit/adf-schema; @atlaskit/forge-react-types/node_modules/@atlaskit/adf-schema |
| @atlaskit/adf-schema-generator | 4.0.4 | @atlaskit/adf-schema-generator |
| @atlaskit/editor-prosemirror | 8.0.3; 9.1.0 (three copies) | @atlaskit/editor-prosemirror; @atlaskit/adf-schema-generator/node_modules/@atlaskit/editor-prosemirror; @atlaskit/adf-utils/node_modules/@atlaskit/editor-prosemirror; @atlaskit/forge-react-types/node_modules/@atlaskit/editor-prosemirror |
| prosemirror-view | 1.41.5; 1.41.9 (three copies) | prosemirror-view; @atlaskit/adf-schema-generator/node_modules/prosemirror-view; @atlaskit/adf-utils/node_modules/prosemirror-view; @atlaskit/forge-react-types/node_modules/prosemirror-view |

Eight affected package names correspond to **16 physical package instances**, including four vulnerable leaf copies. No development-only affected package was identified in this audit snapshot.

### Dependency paths
`A → B` denotes a dependency, not necessarily a runtime import. npm deduplicates shared physical instances. These branches cover all affected instances; shared-prefix alternatives are shown without expanding identical suffixes repeatedly:
1. Aftershock → @forge/bridge@7.5.1 → @atlaskit/adf-schema@56.7.3 → @atlaskit/editor-prosemirror@8.0.3 → prosemirror-view@1.41.5.
2. Aftershock → @forge/react@12.6.2 → @forge/bridge@7.5.1 and → @atlaskit/adf-schema@56.7.3 → the same suffix as (1).
3. Either reachable schema@56.7.3 or schema@57.8.2 → @atlaskit/adf-schema-generator@4.0.4 → its nested @atlaskit/editor-prosemirror@9.1.0 → its nested prosemirror-view@1.41.9.
4. Aftershock → @forge/react@12.6.2 → @atlaskit/adf-utils@20.9.88 → its nested @atlaskit/editor-prosemirror@9.1.0 → its nested prosemirror-view@1.41.9. adf-utils also → its schema@57.8.2 → the same wrapper (deduplicated) and generator branch (3).
5. Aftershock → @forge/react@12.6.2 → @atlaskit/forge-react-types@2.21.0 → its schema@57.8.2 → its nested @atlaskit/editor-prosemirror@9.1.0 → its nested prosemirror-view@1.41.9; that schema also → generator branch (3).
6. Wrapper@8.0.3 additionally depends on prosemirror-dropcursor@1.8.2, prosemirror-history@1.5.0 and prosemirror-state@1.4.4, which resolve their view dependency/peer to the same 1.41.5 copy. These are additional paths, not new advisories or leaf copies.

Reproduce ancestry with `npm.cmd ls prosemirror-view @atlaskit/editor-prosemirror @atlaskit/adf-schema @atlaskit/adf-schema-generator @atlaskit/adf-utils @atlaskit/forge-react-types --all`. Full `npm explain` can be very verbose; physical locations in the inventory disambiguate copies.

### Vulnerability and exploitation prerequisites
Advisory text: “When a user pastes attacker-provided HTML into a ProseMirror editor component, this can cause attacker-controlled JavaScript code to run in the browser window containing the editor.” User interaction and an instantiated editor processing attacker-controlled HTML are required by the described attack. This is not a generic vulnerability in every React text render or every package import.

Installed `node_modules/prosemirror-view/src/clipboard.ts` shows `parseFromClipboard` finding `[data-pm-slice]`, extracting context and calling `addContext`. The vulnerable sink includes `content = Fragment.from(type.create(array[i + 1], content))`. The upstream patch first executes `type.checkAttrs(array[i + 1])` and stops on validation failure. Thus context attributes could bypass schema attribute validators before node creation/rendering. The actual exploitable node/attribute and browser outcome depend on editor schema/render behavior. No exploit payload was run against Jira; Aftershock-specific exploitable XSS is **not confirmed**.

The first patched release is **1.42.3**; npm also publishes later 1.x releases (1.44.4 observed). Advisory states **“No known workarounds.”** Avoiding editor use in the current app limits reachability; it is not a vendor-endorsed fix for a vulnerable editor. Do not rely on CSP, plain React rendering, a hash or a package's type-oriented name as universal protection.

### Reachability / production exposure assessment
| Surface | Verified local evidence | Assessment and uncertainty |
| --- | --- | --- |
| Custom UI global page | App/connection uses text, controls and getText only; no editor/contenteditable/HTML paste ingestion. Vite production-config in-memory build inventories 154 generated modules: 66 bridge modules; zero modules from ProseMirror, all affected Atlaskit packages, @forge/react, or the two legacy-peer packages. Existing production JS has no data-pm-slice/ProseMirror/contenteditable markers. | Vulnerable clipboard implementation was **not included in the observed Custom UI output**. This is stronger than string scanning alone, but specific to this source/config/lockfile; not a universal non-exploitability claim. Some bridge APIs not used by App are retained in the SDK barrel; they do not include the vulnerable editor modules. The unminified inventory build contains the generic clipboardData marker (also used by React event handling); marker presence alone is not proof of ProseMirror paste reachability. |
| Native UI Kit issue panel | jira-issue-panel.jsx renders only Text plus a constant resolver response. @forge/react's ui-kit-components.js defines native component identifiers; forge-react-types reference there is a comment/type-generation note, not runtime require. Other SDK modules include ADF helpers, but the app does not call an editor/paste API. | No application-controlled source→vulnerable clipboard path identified. Forge's remotely supplied native renderer/deployed artifact was not captured or tested; do not extend local conclusions to all Atlassian platform internals. Retain issue panel; do not remove it to alter audit counts. |
| Retained rollback global page | Original UI Kit source remains greeting-only. | Same source-level limitation; not deployed or exercised here. |
| Backend resolvers | Both use only @forge/resolver, which declares no runtime dependencies; callbacks ignore payload and return Hello, world!. No DOM/editor/HTML parsing sink. | No identified route to this browser clipboard flaw through resolver handlers. No deployed backend artifact inspected. |
| Installed production tree | Four vulnerable leaf copies and all affected ancestors remain production dependencies. | Supply-chain finding remains valid even when current Custom UI output excludes the leaf. Development-only omission does not remediate it. Future rich editing, ADF features or changed imports can alter reachability; reassess before introducing them. |

### Supported remediation and compatibility
Registry metadata on 2026-12-19: @forge/bridge latest **7.5.1**, @forge/react latest **12.6.2**, @atlaskit/forge-react-types latest **2.21.0**, adf-utils latest **20.9.88**, adf-schema latest **57.8.2** (56.x ends at installed **56.7.3**). @atlaskit/editor-prosemirror latest **9.1.0** pins view **1.41.9**; installed 8.0.3 pins **1.41.5**. No supported patched update within the current dependency branches was established. Stable wrapper-branch versions were checked; prerelease Forge tags are not a supported security fix merely because they exist.

Preferred fix: Atlassian releases compatible patched 8.x and 9.x wrappers pinning view >=1.42.3 (with model/validator compatibility tests), or supported parent/Forge SDK releases migrate every affected path. Then update within supported ranges, inspect all four leaves and rerun full local/deployed regression checks. Updating only one path or adding a direct patched view dependency would leave nested pinned copies. No dependency changes were applied.

Rejected: `npm audit fix --force`; proposed Forge downgrades to react 10.8.0 / bridge 5.8.0; replacing the native issue panel; unverified overrides of exact wrapper pins; promoting prereleases; upgrading schema 56→57 without SDK support. These may alter supported SDK contracts, generated UI/native bindings or schema behavior and are not established compatible remediation.

### Legacy React peer warnings
- Aftershock → @forge/react@12.6.2 → @atlaskit/forge-react-types@2.21.0 → @atlaskit/blanket@16.4.6 → @atlaskit/analytics-next@12.6.1 → @atlaskit/analytics-next-stable-react-context@1.0.1 (`react: ^16.8.0`).
- Aftershock → @forge/react@12.6.2 → @atlaskit/forge-react-types@2.21.0 → @atlaskit/modal-dialog@17.5.2 → react-scrolllock@5.0.1 (`react: ^16.3.0`).

Other components may share those deduplicated analytics paths; the above are representative direct chains from the parent type dependency. Both leaf versions are latest in registry metadata. Root React and React DOM are 18.3.1; Forge React depends on React ^18.2.0 and forge-react-types declares peer ^18.2.0. Downgrading root React to 16 conflicts with those contracts and the authorized React 18 foundation. No supported warning-removal update identified. Warnings are not separate security advisories, nor proof of runtime failure/safety. Root `npm ls --depth=0` passes; deep `npm ls react --all` reports ELSPROBLEMS/invalid peers. The two warning packages were absent from the observed Custom UI module inventory, and issue-panel source does not instantiate their DOM components. Native renderer regression still needs an authorized deployment. Do not hide warnings via legacy-peer-deps or force.

### Coverage gaps and release disposition
This is a focused dependency/source/generated-module assessment, **not a full Forge penetration test or clean SAST result**. npm audit, production-only audit, installed source/lockfile inspection, npm registry metadata, GitHub advisory/patch retrieval and Vite module inventory ran. FSRT/OpenGrep and the skill's external rule files were not run/read: supplied runner/assets reside outside the authorized repository, and no expanded filesystem access or scanner installation was undertaken. Their missing results are a coverage gap, not zero findings. No other broad auth/egress/agent review category was expanded; the manifest has no added scopes, egress, web triggers or Rovo modules. No deployed UI Kit artifact, live CSP behavior or Jira exploit verification was assessed.

**Recommendation: HOLD production/Marketplace/submission release approval** until compatible upstream remediation is verified or an accountable owner explicitly accepts a documented, time-bounded exception after reviewing the scoped reachability evidence and remaining deployed/native uncertainty. This checkpoint grants no exception. Local development with the existing no-editor/no-HTML-ingestion boundary may continue, but do not add rich editing/paste functionality before reassessment. Keep audit findings visible; re-audit on SDK updates, seek upstream Atlassian remediation, and repeat module inventory/security analysis if source or lockfile changes. No app identity, permissions, rollback mappings or runtime changes are needed for this assessment.

## M2 acceptance security recheck

The single root lock covers both frontends. Full and production-only npm audits each returned eight high package entries for the existing advisory chain documented above. Four vulnerable copies persist. Registry checks still show Forge Bridge 7.5.1, Forge React 12.6.2 and wrapper pins 8.0.3 to 1.41.5 and 9.1.0 to 1.41.9. Deep React inspection still reports invalid legacy peers. Keep React 18 and seek upstream compatible replacements for the analytics context and scroll lock through supported parents. Require clean peer resolution and native regression before closure.

The current in-memory production build included 160 module IDs, zero matching ProseMirror, affected Atlaskit intermediaries, Forge React or either legacy peer. Bridge itself is present. No editor paste flow was identified. This is local evidence only. Native/deployed package reachability and CSP remain unresolved. External release HOLD remains unchanged.

Bounded credential-pattern review covered 24 changed text files before checkpoint edits, both HEAD history snapshots and commit messages. Two matching public research URL fragments and one mock fixture were false positives. No confirmed credentials. Binary screenshots were reviewed visually. No ignored files, external refs or credential stores were scanned. Windows script policy blocked the skill runner and neither FSRT nor OpenGrep was on PATH. No clean static scanner result is claimed.

## M3 exception for a single user-context issue read

Only analyzeIncident adds access. UI product context is presentation only. The server validates Forge resolver and runtime installation data, forbids client identity, tenant, key or role fields and binds the page locator to a site and installation. The digest is neither secret nor a permission. URLs may reveal the numeric issue ID in browser history. Jira user access, issue identity and mapping are checked on every analysis and linked-page load. Results are snapshots, with no continuous revocation monitoring. Users who edit issue labels can select the demonstration but cannot authorize access or verify actual impact. No summary, description, raw response or user identifier is returned. Denied and missing issues share an error. Missing context fails closed. Future actions remain unavailable.

The approved root @forge/api 8.6.1 addition retained the existing high advisory chain and legacy React conflicts in both audit scopes. The local production inventory had 162 module IDs, zero matching ProseMirror, affected Atlaskit intermediaries, legacy peers, Forge React or backend API modules. Native and deployed reachability remain unverified. No rich editor or HTML ingestion added. Mocks cannot prove tenant isolation. HOLD external release.

## M3 final authorization and dependency review | 19 December 2026

The registered getText handler returns a constant. Both analyzeIncident registrations use src/jira-read.js and src/incident.js. The installed resolver sources accountId and installContext from the runtime envelope. The service requires a nonempty principal, rejects explicitly unlicensed account types, verifies environment, installation and cloud membership, and checks the exact Jira site ARI. The panel accepts no payload fields. The global route accepts only a locator, which is a public selector and can expose a numeric issue ID in browser history. Changing a locator cannot grant permission. Even a matching locator requires a new scoped asUser GET. No asApp fallback, raw response logging, persistence or writes were found.

Denied reads (401/403/404) return only denied, and unexpected responses or exceptions return only unavailable. Negative tests confirmed no Jira body was read on non-200 and no protected fields were returned. There is no continuous revocation while viewing a loaded snapshot. A successful read demonstrates Jira visibility at request time, not separately proven consent or a business role. Atlassian documents the possibility of an unauthenticated request when consent is missing. Use a non-public issue for denial tests. See [requestJira](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/). Restricted-user, cross-site and revocation behavior remain unverified live.

High dependency risk remains open. [GHSA-c8x8-7fp4-3x9w](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w) affects HTML paste in prosemirror-view below 1.42.3. Both audits still flag eight package names on the Forge Bridge and Forge React paths documented above. Installed copies remain 1.41.5 once and 1.41.9 three times. Registry checks of editor-prosemirror 8.0.3 and 9.1.0 still show vulnerable pins. No paste handler or editor in app sources. Zero matching editor or legacy peer modules among 162 emitted local Custom UI modules. Native deployed reachability remains unknown. Seek supported wrapper and SDK releases fixing every copy, then repeat inventory, audits and hosted checks.

Compatibility risk remains separate. React 18.3.1 conflicts with react-scrolllock 5.0.1 (^16.3.0) and analytics-next-stable-react-context 1.0.1 (^16.8.0). Keep React 18 and seek supported Atlaskit parent updates. No forced upgrades, overrides or waivers. PowerShell policy blocked the security skill runner and FSRT and OpenGrep were unavailable on PATH. External release stays on HOLD.

## M4 synthetic finance boundary

The existing analyzeIncident global branch computes the comparison only after user-context Jira access, identity match and unique demo mapping. The panel omits finance. Failed access and missing mappings yield status only. The linked workspace never substitutes a local calculation for absent server results. The public fixture and rates remain inspectable in the browser. They have no evidentiary or authorization value. No user-provided monetary inputs, persisted data, external calls, new dependencies, scopes, HTML ingestion or recovery controls were added. Invalid coverage yields no estimate. Existing snapshots do not detect continuous access revocation.

External release HOLD remains. GHSA-c8x8-7fp4-3x9w, React 16 peer declarations against React 18, live restricted-user, cross-site and revocation verification remain open. No waiver or new dependency audit in this milestone.

## M4 owner acceptance security recheck

The top-level Vite preview uses public assumptions and skips host APIs. The linked global workspace uses incident.finance without falling back to simulation. The server checks principal, installation, environment, site and locator, reads the issue as the invoking user, then validates identity and mapping before producing finance. The compact panel excludes the finance payload. Mocked denials and unmapped results returned no estimates. The sole scope remains read:jira-work. Live restricted-user, cross-site and revocation checks are still pending.

Full and production-only npm audits each exited 1 with eight high package entries and zero critical entries for the same GHSA-c8x8-7fp4-3x9w chain. Four prosemirror-view copies remain below 1.42.3 (one 1.41.5 and three 1.41.9). No matching ProseMirror, legacy peer or backend SDK modules were observed among 165 emitted local Custom UI module IDs. Native/deployed reachability remains unverified. npm ls react --all exited 1 for the documented React 16 peers against React 18.3.1. Await supported Atlassian parent updates and recheck every path. PowerShell policy blocked the security runner and neither FSRT nor OpenGrep was on PATH. No scanner pass, upgrade or risk waiver is claimed. External release HOLD.

## M5 action boundary

User and document instructions may try to change tool selection, invent losses or request privileged actions. No document input, write verb, raw query, arbitrary URL, app fallback or caller-selected principal is exposed. Output excludes issue text, user identifiers, labels and policy content. Only the allowlisted fixture projection leaves a successful read. Fixed log event, decision and reason only. All denials use the same unavailable result. Input lengths, a single fixed route, redirect rejection, deadline and 64 KiB pre-parse check bound processing. Without a reliable content length the SDK buffers text first. Repeated calls and chat history remain risks. Revocation blocks subsequent reads but cannot retract previous chat content.

High unresolved risk until hosted identity, cross-installation, revocation and restricted-account tests pass. Model obedience, native retrieval outside this action and disclosure through chat remain unverified. A synthetic policy rejection exercises disconnection only. No claim of prompt injection immunity.

Both npm audit and npm audit --omit=dev exited 1 with eight high entries and zero critical. [GHSA-c8x8-7fp4-3x9w](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w) concerns HTML paste XSS. Production dependencies @forge/bridge 7.5.1 and @forge/react 12.6.2 pull Atlaskit ADF/schema, utility and Forge type chains with editor-prosemirror 8.0.3 and 9.1.0 pinning prosemirror-view 1.41.5 and 1.41.9. Eight audit entries include propagation of one advisory. No matching ProseMirror modules in 166 Vite production modules and no app editor identified. Hosted UI Kit and other bundles remain unproven. Require supported upstream updates resolving every copy to at least 1.42.3 and retest. No waiver.

React 18.3.1 conflicts with react-scrolllock 5.0.1 (^16.3) and @atlaskit/analytics-next-stable-react-context 1.0.1 (^16.8). Seek compatible upstream peer declarations or replacements through Forge packages. Bridge also brings iframe-resizer 4.4.5. Its bin/post.js prints a v5 migration notice. Retain lifecycle review and wait for Bridge compatibility. No forced fixes. FSRT and OpenGrep absent, local script execution restricted. Accessibility review and exact cross-checkout artifact reproducibility remain open (prior line-ending differences in index.html and three SVGs). External release HOLD.

## M5.2 · Hosted payload compatibility boundary

The action's two envelope key allowlists were an unsupported closed-platform assumption. Hosted diagnostics proved extra enumerable fields at both levels. Correction ignores them using descriptor-safe projection, not object spread or metadata trust. Standard prototypes and own data properties are required; consumed accessors and Proxies reject without execution. Only projected key/optional Jira binding survive validation. Unknown getters, identity/role/site/installation/provenance/tool/action/alternate-key claims cannot authorize or add operations. The exact fixed current-user GET and source permission/mapping checks still apply; safe envelope extension is not an unauthorized read. A closed nested Jira schema remains. Snapshot tests prevent raw payload mutation during await from changing the request or binding. Rejection-only diagnostic assessment remains observational and restricted; no unknown names/values reach logs or the model. Structural shape booleans retain their historical definition, not policy authority.

Four mocked extras-only denials are transparently reclassified as safe ignored-envelope reads; the denial cohort becomes 18 rather than 22, with a separate four-case ignored-envelope safety metric. This does not establish improved attack resistance or live Rovo behavior. New 30-case compatibility coverage is mocked; hosted current-user read/evidence success, restricted users, revocation and cross-installation still require direct observation. All existing dependency/security/acceptance gaps and external-release HOLD persist; no permissions, egress, dependencies, Confluence, currencies or financial algorithms changed.

## M5.1 · Residual risks and corrections

The action returns the canonical key only after current-user authorization and exact mapping. It includes an opaque UUID also emitted on successful reads. Neither is an access credential. UI hints, prior answers and provenance claims supplied by callers confer no authority. The manifest prompt requests abstention on insufficient evidence. Native prose remains outside validation.

Reject excessive declared lengths before text consumption and actual UTF-8 payloads over 65,536 bytes before JSON parsing. Buffer allocation can precede validation. The five-second deadline requests cancellation and ignores late data. It cannot constrain SDK memory, guarantee network termination or interrupt synchronous work. Timeout tests exercise local mocks only.

HOLD continues for GHSA-c8x8-7fp4-3x9w, peer compatibility, iframe-resizer lifecycle review, live restricted-user, revocation and cross-installation evidence, native Rovo behavior, FSRT and OpenGrep coverage, accessibility and exact artifact reproducibility. No security exception granted.
