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

## Dependency data model and algorithms (planned)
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
