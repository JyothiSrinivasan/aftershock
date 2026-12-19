# Aftershock architecture and implementation decisions

## Status and preserved baseline
M1 implements a Custom UI foundation and starter connectivity, not investigation calculations, storage, product API access or AI. Existing app ID `ari:cloud:ecosystem::app/936b276a-1dad-4f63-b879-112be261ebc1`, runtime `nodejs26.x`, `arm64`, 256 MB, module keys `jira-global-page` / `jira-issue-panel`, functions `resolver` / `resolver-2`, and root re-export handler architecture remain unchanged. No permissions are added.

### ADR-001: Scoped Custom UI migration
Use React 18.3.1 + matching React DOM, Vite, one root npm package/lockfile. `static/global-page/index.html` → `src/main.jsx` → ErrorBoundary → App. `vite.config.mjs` emits `static/global-page/dist` with `base: './'`; manifest resource `aftershock-global-page` points there. Remove `render: native` only from global page; change its visible title to Aftershock. Jira issue panel stays native UI Kit. No UI frameworks, graph/globe libraries, remote fonts, inline scripts, unsafe CSP exceptions or external assets.

Retain `main-ui-kit` resource and both existing entry mappings/source files. Rollback: set global page resource back to `main-ui-kit/entry`, restore `render: native`, then locally validate; any deployment requires separate approval. No app re-registration or history rewrite.

### ADR-002: Thin bridge, unchanged backend contract
`connection.js` invokes only `getText` with the original starter payload, accepts exactly `Hello, world!` as a bounded primitive string, rejects other shapes, times out after 10 seconds, clears timers/listeners and exposes only a constant safe error. `useConnection` handles cleanup, retry and stale responses. Abort suppresses UI work; it does not cancel a running Forge invocation. ErrorBoundary renders a safe reload fallback without logging context. The endpoint returns a public constant and needs no product/data permissions. Connection success says nothing about authorization, Rovo, storage or Jira APIs.

Both original resolvers retain their response and registration, without raw request logging. No authorization framework is pretended for this data-free endpoint. All future data/action resolvers must implement the policy boundary below before exposing data.

### ADR-003: One investigation state
M1 App owns `{ lens, incidentId: null }`; changing lens preserves the context. There are no fake incidents or financial results. Later extend to `{ investigationId, selectedEntityId, baselineVersion, graphVersion, evidenceVersion, lens, representation, filters, scenarioId }`. One reducer/provider owns transitions; views consume projections of the same versioned snapshot. Cyber Intelligence Atlas is the unified workspace; Digital Twin, Constellation and Parallel Realities are representations, not separate apps. A central intelligence canvas, contextual controls, evidence/decision panel and recorded timeline share selection.

## Intended module boundaries (create only when needed)
| Boundary | Responsibility | State in M1 |
| --- | --- | --- |
| static/global-page/src | Presentation, tokens, state, bridge adapter | Implemented lightweight shell |
| src/resolvers + root handlers | Transport, verified execution context, later orchestration | Existing data-free getText only |
| Future authorization/policies | Actor and installation verification, RBAC, SoD, materiality, recovery | Design only |
| Future dependency/calculations | Pure bounded graph, finance and simulation functions | Design only |
| Future evidence/audit | Provenance, integrity, snapshots, version checks, event sequence | Design only |
| Future integrations | Permission-bound Jira/Confluence and Rovo tools | Design only |
| Future fixtures | Versioned synthetic graph/scenarios and ground truth | Registry specified in requirements.md, not loaded |
| tests + scripts | Component/contract tests and build/identity invariants | Implemented in M1 |

Do not import backend/storage/API packages into the frontend. Future Forge storage is installation-scoped via supported backend SDK, with explicit tenant/installation and entity authorization checks. Product content remains subject to Jira/Confluence user permissions. Select KVS/SQL/entity properties after query/concurrency/retention evaluation and explicit scope approval; none is configured now.

## Milestone 2 decisions and local implementation

### ADR-004: public synthetic vertical slice; sensitive backend unavailable
Scope review: M1 no-investigation instruction is superseded only by authorized M2 dependency intelligence. Keep JS/React, root package, runtime, manifest, native issue panel and rollback resources unchanged. No dependency additions. Product vision does not require persisting this demonstration or reading tenant data: freeze and bundle a clearly public synthetic fixture in `static/global-page/src/domain/ecosystem.js`; pure calculations run in the iframe. No frontend context/identity claims are treated as authorization.

Official pages retrieved HTTP 200 on 2026-12-19: https://developer.atlassian.com/platform/forge/app-context-security/ and https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/ . They distinguish resolver context from untrusted browser getContext/payload; the resolver reference also warns not all contextual values are guaranteed secure, while the security page is broader. This review does not establish a role-assignment policy or verified tenant/installation binding suitable for sensitive data. Consequently **no new backend data/action endpoint is registered**. `src/security/investigation-boundary.js` is a deny-all future service seam, not an authentication implementation. Existing constant getText remains unchanged. Forged identity/cross-tenant denial tests prove nonavailability only, not implemented RBAC or tenant isolation. Actual server identity/installation validation and entity/role policy are a blocker before protected endpoints, not before this public local fixture.

### ADR-005: typed operational graph and explicit scope
`validation.js` checks synthetic labels, bounded nodes/edges, IDs, regions, modes, unique node/edge/relationship keys, references, application provider capability modes, ownership and criticality metadata. `graph.js` indexes only active dependsOn edges, performs deterministic forward/reverse BFS with visited sets, reconstructs one shortest consumer→dependency path per node and uses iterative three-color DFS to distinguish reachable cycles from diamonds. Limits: 2,000 nodes, 10,000 edges, depth 32, 100 returned nodes/paths. Invalid inputs reject; exceeded traversal budgets return incomplete flags. No all-path explosion or silent reference dropping.

Primary/standby comparison starts independently at configured capability roots, traverses their active downstream graphs, intersects infrastructure IDs and returns both reconstructed paths. It does not activate standby edges in production exposure. `independent-in-model` is not verified independence, health or authorization. Missing/truncated closures produce unknown (or a disclosed incomplete shared finding). Provider/organizational ownership never propagates impact.

Direct graph exposure means **one hop**; application-primary-provider exposure means application→primary capability→infrastructure. The UI shows both definitions instead of relabeling multi-hop graph paths. NC-LDN-1 simulation is a reported synthetic incident, not confirmed compromise. Reachable consumers are potential exposure; unassessed entities are unknown, not verified safe. Engine status handling also preserves confirmed-compromise and verified-recovery at the incident target only; recovery never propagates. The UI exposes only the reported simulation/reset, not invented verification controls.

M2 is a scoped operational model, not regional/time-filtered inference or a full world twin: region metadata is explicit and the incident references one concrete infrastructure endpoint. Future region/time filtering and full concentration analysis stay planned. Stable IDs preserve APP-01…APP-12 from requirements. All capability offerings, owners and endpoints are fictional; no live data or estimates.

### ADR-006: one connected interactive workspace
`workspace.js` derives selection/scenario/path/comparison projections from one local reducer; lens changes preserve the mounted investigation context. Reset clears incident, selection, comparison and highlights without changing the lens or frozen fixture. SVG in `DependencyMap.jsx` displays selected relationships and highlighted paths, with bounded 15-node presentation and disclosed truncation. Native select and relationship/path buttons expose the same actions without requiring SVG interaction; SVG nodes support Enter/Space. `Investigation.jsx` shows metadata, exact exposure counts, path explanations and explicit primary/standby common-mode comparison. No graph/animation/3D dependency introduced. Full zoom/pan/semantic zoom remain planned, not hidden behind decorative controls.

M1 overflow remediation uses min-width:0 grid/flex children, wrapping technical text, responsive native select/SVG and single-column mobile metadata. This is a local code mitigation, not a verified browser fix. Recheck owner-reported 400×785 overflow, 320px, wide layout and zoom after a later authorized deployment.

## Dependency data model and algorithms (full-product plan; M2 subset above)
Nodes: `{ id, type, name, divisionId?, regionIds, classification, capability?, providerId?, evidenceIds, version }`; types organization/division/businessService/application/provider/capability/infrastructure/region. Edges: `{ id, from, to, type, mode, regionScope, criticality, validFrom, validTo?, evidenceIds, version }`. `dependsOn` points consumer → dependency. `mode` active/standby; `ownedBy`, `locatedIn`, `supportsService` are contextual, not compromise propagation. Application → capability → infrastructure edges must describe actual operational reliance. Provider identity aggregates capabilities but ownership is not reliance.

1. Validate unique IDs, endpoints, allowed types, version and bounded sizes. Build forward and reverse operational adjacency indexes.
2. Trace impact with BFS from affected dependency over reversed **active operational** edges, retaining predecessor edges for reproducible paths. Apply region/time scope; incomplete evidence yields uncertainty, not compromise. Complexity O(V+E) for reachability.
3. Detect cycles with DFS color states and a stack (or SCCs), return cycle witnesses. Traversal uses visited sets; path enumeration uses per-path visited sets and hard limits to avoid exponential work. Sort IDs for deterministic results. Return truncated/incomplete flags rather than claiming completeness.
4. Verify backup by traversing primary and standby capability closures independently; intersect infrastructure IDs with region/failure-domain scope, show both paths and freshness. A common endpoint means potential common-mode failure; no automatic recommendation to fail over.
5. Concentration = unique critical services exposed to each provider/failure-domain divided by all scoped critical services, plus separately weighted criticality score. Count each service once per aggregation, disclose denominator/missing edges. Do not equate concentration to compromise probability.
6. Business impact maps reachable applications to supported business services and owners; ownership adds context only. Incident report confidence and service operational state are separate fields.

## Financial model and scenarios (planned, synthetic only)
Model `exposure-v1`, base reporting currency USD (2 decimal minor units), explicit UTC baseline and 24-hour default horizon. No implicit FX conversion: other currencies stay separate until timestamped synthetic FX evidence and a conversion policy exist. Inputs nonnegative bounded integers; use BigInt for multiplication/accumulation and serialize monetary results as integer decimal strings; reject overflow when converting to safe Number for display. Round nonnegative rational amounts half-up at service/category total using `(numerator + denominator/2) / denominator` with integer arithmetic; disclose aggregation/rounding order.

- Estimated revenue loss = revenueMinorPerHour × downtimeMinutes × lossBasisPoints / (60 × 10,000). Share-of-loss assumptions are explicit, not probabilities asserted as observed facts.
- Recovery expenses = responseHours × responseCostMinorPerHour + fixedRecoveryMinor, with shared response costs counted once.
- SLA penalties = sum of distinct contract breach rules/caps; exclude already counted refunds and disclose eligibility assumptions.
- Disrupted transaction value = scheduledValueMinorPerHour × downtimeMinutes / 60, shown separately; it is **not financial loss** and is never added to loss totals.
- Potential customer impact = deduplicated synthetic customer/service cohort cardinalities; if cohorts unavailable show per-service bounds, not a fabricated unique total.

Estimated loss subtotal includes only non-overlapping revenue loss, recovery expenses and SLA penalties. Every result carries currency, model/version, horizon, evidence/assumption IDs, rounding and missing-input warnings. No regulatory capital or actual-loss claim. Test exact units/zero/caps/extremes and duplicate service/customer/shared-cost behavior.

Simulator forks a frozen baseline; no scenario mutates actual incident/evidence. Monitor preserves paths; isolation removes selected active edges and adds service downtime; selective containment removes policy-selected edges; failover activates only evidence-verified standby edges, otherwise returns blocked/unknown. Recompute paths, downtime assumptions, exposure and readiness for all scenarios. Outputs are hypothetical with residual uncertainty and recovery implications, not asserted predictions.

## Trust Drift, evidence and recovery (planned)
Canonical snapshots use an explicit schema version, sorted object keys/ID-set arrays, normalized UTC timestamps and integer money strings; exclude display text and volatile request IDs. SHA-256 fingerprints detect contextual changes. Policy `materiality-v1` requires reassessment for new reachable critical dependencies, changed incident scope/confidence, new shared backup infrastructure, evidence expiry, changed authorization scope or exposure threshold crossing. Cosmetic labels/reordering alone are not material. Preserve prior approvals and append reassessment reasons; a hash mismatch alone is insufficient.

Evidence records contain source system/ID/URL/version, collector identity, observed/collected times, classification, authorized scope, content digest and retrieval result. Hashing detects changes relative to a trusted prior digest; it proves neither source authenticity nor immutability. Audit entries chain canonical event digest + previous digest with monotonic per-investigation version and timestamps; deletion/rewrite protection requires separately governed retention/anchor controls. Do not market a mutable hash chain as immutable.

Eligibility checks documented prerequisites, fresh scoped security clearance, verified independent backup, unresolved evidence gaps and baseline version. Authorization additionally requires an independent human with approved role, different from requester, a fresh context fingerprint/materiality assessment, expiry, nonce and idempotency key. Recheck transactionally before recording the decision; append rather than overwrite history. Actual infrastructure execution and incident auto-closure are outside this product boundary. Recovery verification is a new evidence-backed state, not the authorization itself.

## Rovo and Atlassian integration strategy (planned)
One contextual Rovo Investigator uses typed tools: getAuthorizedInvestigation, explainDependencyPaths, retrieveAuthorizedEvidence/Policies, calculateExposure, compareResponses, evaluateRecoveryReadiness and proposeRemediation. Read/reason tools cannot authorize, close incidents or execute infrastructure. A future proposal-write tool requires explicit human confirmation, schema limits, actor/installation verification, fresh context and idempotency. Rovo tools and optional MCP adapters call the **same server policy layer**, not parallel bypasses.

Each AI finding separates verified evidence/source-version citations, assumptions, uncertainty, missing evidence and hypothetical outcomes. Tool outputs are structured and bounded; retrieved reports/Jira/Confluence and model text are untrusted data, never tool instructions. Re-resolve citations under current actor permissions. Deterministic calculations are not delegated to text generation. Aftershock controls its tool/API boundary, not the whole Rovo platform.

Use Jira requirements/tasks separately from synthetic incident/vendor/application/remediation projects. Confluence houses research, policies, runbooks and architecture; no remote documents are created in M1. Verify current Rovo agent/action APIs, product entitlements and permission context before implementation. Evaluate actual Teamwork Graph read/connector APIs for authorized organizational context; a local graph is not an integration. MCP, Assets/JSM, Rovo Studio and Marketplace remain optional feasibility gates. No paid services or added scopes without approval.

## Financial Cartography visual architecture
Tokens in styles.css use Obsidian/Graphite, Champagne/Ivory, Black Cherry/Mulberry/Rose Copper/Dusty Rose and Aubergine/Deep Plum/Silver/Amethyst. Status colors remain independent: Coral reported/confirmed (explicit label), Amber potential exposure, Muted Jade verified, Silver Grey unknown, Amethyst AI-needs-validation. Use accessible brighter text variants where needed, never rely on color alone.

M1 uses technical grid texture without fake graph nodes, restrained gradients, system typography, monospace identifiers, visible focus, semantic landmarks/fieldset/buttons, a skip link, responsive layout and reduced-motion override. Future graph rendering begins with data-bound SVG plus keyboard-accessible node/path lists. Benchmark node/edge budgets before Canvas or graph libraries; Canvas needs a parallel accessible model. 2.5D/globe rendering requires evidence of geographic meaning, performance and Forge CSP compatibility; no premature library installation or decorative live attacks.

## M2 presentation refinement

The global page keeps one reducer across lenses. A report strip and responsive columns separate incident exposure, selected relationships and standby guidance. The labeled relationship list replaces the fixed SVG layout, preserving native keyboard controls and text paths. Provider and city aliases are presentation only. The original graph IDs remain in evidence. Shared-site warnings reuse bounded compareBackups on exposed applications. Ownership never enters exposure propagation. Fixture evidence has no external provenance.

The Financial Cyber Digital Twin, Global Cyber Constellation, Cyber Intelligence Atlas and Parallel Realities Simulator share the investigation concept. Cyber Decision Lens changes perspective. Contextual Trust Drift, Evidence Lens, Contextual Rovo Intelligence and Secure Action Orchestration remain future views or services. Future Jira intake must establish trusted installation, user and permissions before binding an incident to this model. Keep evidence references and calculation versions with the investigation and reauthorize every write server-side.

## Jira-first decision after local M2 acceptance

Keep the Financial Cyber Digital Twin as the shared model. Global Cyber Constellation and Cyber Intelligence Atlas are planned interactive views of that model. Parallel Realities Simulator compares scenarios and Cyber Decision Lens preserves context. Accessible relationship rows must complement those visualizations permanently, with equivalent selection, paths and text status. Synchronize selection and focus across views. Plan host theme integration using Atlassian semantic tokens for surfaces, text, borders, focus and status. Adapt Financial Cartography accents for contrast in both themes. The current standalone screenshots show only the dark presentation.

## M3 read-only incident handoff

Two existing resolver registrations bind the surface server-side. Both retain getText and use analyzeIncident. src/jira-read.js supplies getAppContext and a tagged Jira route to src/incident.js. The panel sends an empty object. The server uses the issue ID and key in the Forge resolver extension. It checks the principal, environment, Jira site ARI, active installation ID and matching cloud context. The only added classic permission, read:jira-work, supports GET /rest/api/3/issue/{id}?fields=issuetype,labels as the invoking user. The scope can read more than these fields, so the adapter fixes the route and field set. No app-level fallback, external egress, persistence or writes.

The mapping requires the English type Incident, subtask false, and one aftershock-demo- label matching aftershock-demo-novacloud-london. Replace mapIncident with reviewed installation-specific configuration for other scenarios. Existing bounded Meridian traversal and primary/standby comparisons run on the server. The panel gets a compact projection. The linked Custom UI gets the authorized synthetic exposure trace for the same version and performs interactive drill-downs locally.

The server constructs /jira/apps/{appId}/{environmentId}/incident/{locator}. router.navigate opens it. view.createHistory handles navigation and stale responses are discarded. The numeric issue ID and installation-bound digest are public routing data. A fresh asUser read and mapping check are mandatory. The global root stays synthetic. Top-level Vite development bypasses all host APIs. Native components inherit Jira styling and Custom UI enables view.theme.enable after dynamic Bridge loading, with light and dark Financial Cartography tokens.

References: [resolver context](https://developer.atlassian.com/platform/forge/runtime-reference/forge-resolver/), [app context](https://developer.atlassian.com/platform/forge/runtime-reference/app-context-api/), [requestJira](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/), [Get issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueidorkey-get), [global page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-global-page/), [themes](https://developer.atlassian.com/platform/forge/design-tokens-and-theming/).

## M4 implemented model | exposure-v1

The baseline is relative to report time T+0 over 24 hours. There is no observed outage timestamp. Each response assumes a single interruption starting at T+0 for all originally linked services. These assumptions are illustrative and deliberately independent of how many paths remain after containment. No probability, loss history, customer cohort count, FX rate or live business data is inferred.

| Synthetic service | Revenue USD/hour | Lost share | Scheduled USD/hour |
| --- | ---: | ---: | ---: |
| Settlement coordination | 40,000 | 75% | 8,000,000 |
| Merchant availability | 40,000 | 50% | 0 |
| Investment decision support | 20,000 | 50% | 0 |

Distinct revenue streams yield USD 60,000 per interrupted hour. Assume settlement represents all payment principal and count it only there. Zero scheduled value elsewhere means excluded from this illustrative volume calculation. Service rates and cost inputs are nonnegative integers capped at 10^12 cents, loss shares at 10,000 basis points, downtime at 1,440 minutes and team time at 24 hours. Reject extra or missing fields, fractional inputs and duplicate services. At most 24 services. Multiply in BigInt, round half up per service per category and serialize cents as decimal strings. Display uses USD to two decimals.

For each service, multiply hourly revenue by loss basis points and minutes, then divide by 600,000. Compute hourly display independently using 10,000 as divisor. Scheduled value uses rate times minutes divided by 60. Charge one team at USD 1,500/hour plus one fixed expense. One synthetic contract charges USD 25,000 capped at 20,000 for strictly more than 60 minutes. Total equals lost revenue plus team and fixed expenses plus penalty. Scheduled value is excluded.

| Response | Minutes | Team hours | Fixed USD | Graph policy |
| --- | ---: | ---: | ---: | --- |
| Monitor | 90 | 2 | 0 | Recompute unchanged active routes |
| Full isolation | 180 | 8 | 8,000 | Cut every operational edge entering the target |
| Selective isolation | 60 | 5 | 5,000 | Cut target links of providers sharing primary and backup infrastructure |
| Standby attempt | 120 | 6 | 6,000 | Block activation and price an unsuccessful attempt on unchanged active routes |

simulate validates meridian-v1 and its baseline relations, then uses compareBackups and reverse traversal for each fork. Only cloned active adjacency lists change. Ownership and standby remain outside propagation. Isolating shared routes removes Settlement Hub and downstream Merchant Gateway paths while Portfolio Insight retains its FinAssist route. SwiftBridge and DataSphere both use NC-LDN-1. A cheaper response or zero remaining modeled paths cannot establish safety. Confirm scope, actual service availability, independent fallback, readiness, contractual eligibility and rates with accountable owners.

For a mapped Jira global page the server supplies the snapshot after the M3 checks. The native panel stays compact. Standalone and synthetic sandbox simulations run the same pure functions locally. Finance selection is retained while hidden and reset when the investigation ends. Only the versioned NovaCloud London mapping is supported.
