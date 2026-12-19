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
