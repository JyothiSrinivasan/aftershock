# Aftershock requirements

## Objective and delivery boundary
AI-powered third-party cyber risk intelligence and operational resilience for global finance. Build an installable Forge product, not a visual prototype masquerading as a completed investigation engine. Milestone 1 implements specifications, a React Custom UI global-page foundation, and real starter-resolver connectivity only. Every feature below is a future requirement unless explicitly identified as M1.

Not a SIEM, EDR, fraud detector, payment processor, post-quantum product, QuantumVault AI replica, generic chatbot or disconnected dashboard collection. Payments are one scenario among banking, insurance, investment and digital operations. No real customers, transactions, infrastructure or credentials.

## Required product capabilities and acceptance criteria
| ID | Requirement | Acceptance evidence (future unless M1) |
| --- | --- | --- |
| FR-01 | DISCOVER → TRACE → INVESTIGATE → ASSESS → SIMULATE → AUTHORIZE → RECOVER within one investigation | Changing lens/view preserves selected incident, entity, evidence and baseline version |
| FR-02 | Typed direct/indirect operational dependency traversal, cycle detection and path reconstruction | Exact expected reachable sets/paths; ownership never propagates impact |
| FR-03 | Shared infrastructure, concentration and backup verification | Find primary/backup common-mode failure from graph edges, never a hardcoded story |
| FR-04 | Financial Cyber Digital Twin, Global Cyber Constellation, Cyber Intelligence Atlas and Parallel Realities Simulator share one model | Selection/filter/path highlighting synchronize; node selection, zoom, pan, semantic zoom and accessible list; no decorative attack animation |
| FR-05 | Cyber Decision Lens: Cybersecurity, Finance, Trust, Recovery | Perspective changes do not reset investigation; M1 implements lens selection on an empty workspace |
| FR-06 | Explainable financial and business-service impact | Versioned deterministic calculations; loss and disrupted value remain separate; see design.md |
| FR-07 | Evidence Lens links authorized Jira, Confluence, synthetic reports and recovery evidence | Source ID/version, provenance, time, classification, SHA-256 integrity result and explicit gaps |
| FR-08 | Trust Drift Radar reassesses historic authorizations | Preserve original approval; canonical snapshot hash AND documented materiality rule; cosmetic changes alone do not revoke approval |
| FR-09 | Scenario comparison: monitor, full isolation, selective containment, verified failover | Same frozen baseline; compare active paths, downtime, exposure, uncertainty and recovery implications; clearly hypothetical |
| FR-10 | Recovery prerequisites and independent human authorization | Eligibility does not grant authorization; stale evidence, shared backup and same-person approval fail closed; never execute infrastructure changes or auto-close incidents |
| FR-11 | Contextual Rovo Investigator with guarded deterministic tools | Actual product Rovo invocation and permission-bound retrieval demonstrated later, not development-assistant activity |
| FR-12 | Contagion Replay from recorded state/evidence | Replay recorded versions/time, distinguish observation from inference; feasibility-gated, not prerecorded animation |
| M1-01 | Lightweight branded shell, loading/success/error/retry, response validation, render fallback, async cleanup | Automated tests and production build; real Jira iframe remains deployment-gated |
| M1-02 | Preserve identity, runtime, handlers, keys, issue panel and permissions | Automated invariant checks and manifest/diff review |

## Milestone 2 bounded implementation status
Owner authorized local M2 on 19 December 2026. Implemented the synthetic registry below, deterministic active-edge BFS/shortest paths/cycle protection, primary/backup infrastructure comparison, entity inspection, path highlighting and a browser-local NovaCloud scenario/reset. No new backend data/action resolver is exposed; protected investigation operations stay unavailable until trusted context and authorization policy are established. M1 getText/issue panel remain unchanged. No tenant data, storage, permissions, egress, financial estimates, Rovo/MCP/Teamwork Graph or recovery actions are added. Detailed scope resolution is in design.md.

## Synthetic demonstration ecosystem (implemented local fixture in M2)
All organizations, providers, incidents, estimates and records described here are fictional/synthetic. Meridian Global Financial Group operates in New York (NY), London (LDN), Frankfurt (FRA), Singapore (SG), Sydney (SYD).

Divisions: **Meridian Bank** (retail/corporate banking), **Meridian Pay** (payments/settlements), **Meridian Insurance** (insurance/claims), **Meridian Capital** (investments/wealth), **Meridian Digital** (digital banking/cloud/fintech).

Providers: NovaCloud (cloud infrastructure); VeriCore (identity verification/KYC); SwiftBridge (payment infrastructure); DataSphere (storage); SecureLink (authentication); ClaimSync (insurance processing); FinAssist (AI financial services).

All owner roles below are synthetic. Classification describes intended information sensitivity; fixtures contain no genuine sensitive data. Primary/backup refers to the application's critical provider capability, not a claim that different provider types are interchangeable.

| App ID / application | Business service | Owning division / accountable role | Regions | Classification | Primary → backup provider capability | Other direct operational dependencies |
| --- | --- | --- | --- | --- | --- | --- |
| APP-01 Retail Access | Retail account access | Bank / Retail platform owner | NY, LDN | Confidential | NovaCloud → DataSphere compute | APP-10, APP-11 |
| APP-02 Corporate Treasury | Corporate cash positions | Bank / Treasury technology owner | LDN, FRA | Restricted | DataSphere → NovaCloud storage | APP-10, APP-12 |
| APP-03 Client Onboarding | Customer due diligence | Bank / KYC operations owner | SG, SYD | Restricted | VeriCore → SecureLink KYC | APP-10 |
| APP-04 Settlement Hub | Payment settlement coordination | Pay / Settlement owner | NY, LDN, SG | Restricted | SwiftBridge → DataSphere settlement | APP-10, APP-12 |
| APP-05 Merchant Gateway | Merchant payment availability | Pay / Merchant services owner | FRA, SYD | Restricted | NovaCloud → DataSphere compute | APP-04, APP-10 |
| APP-06 Claims Workbench | Claims processing | Insurance / Claims technology owner | LDN, SYD | Restricted | ClaimSync → FinAssist claims | APP-10, APP-12 |
| APP-07 Policy Servicing | Insurance policy administration | Insurance / Policy platform owner | FRA, SG | Confidential | DataSphere → NovaCloud storage | APP-06, APP-10 |
| APP-08 Wealth Portal | Investment customer access | Capital / Wealth technology owner | NY, SG | Confidential | NovaCloud → DataSphere compute | APP-10, APP-12 |
| APP-09 Portfolio Insight | Investment decision support | Capital / Investment analytics owner | LDN, FRA | Restricted | FinAssist → NovaCloud inference | APP-12 |
| APP-10 Identity Gateway | Shared user authentication | Digital / Identity security owner | All five | Restricted | SecureLink → VeriCore authentication | None |
| APP-11 Digital API Fabric | Digital banking API delivery | Digital / API platform owner | All five | Confidential | NovaCloud → DataSphere compute | APP-10 |
| APP-12 Records Vault | Cross-division operational records | Digital / Records custodian | FRA, SG | Restricted | DataSphere → NovaCloud storage | APP-10 |

Provider capability claims are deliberately synthetic: fallback offerings (DataSphere compute/settlement, SecureLink KYC, VeriCore authentication, FinAssist claims, NovaCloud inference) must carry capability evidence and health/freshness checks. A configured backup is not a verified alternative.

### Ground-truth dependency fixture implemented in M2 (scoped simplification)
Use capability endpoints scoped by service/region to avoid assuming every provider offering shares identical infrastructure. Record active vs standby edges; standby dependencies are evaluated for failover, not counted as current production impact.
- SwiftBridge settlement → NovaCloud `NC-LDN-1`; DataSphere settlement → NovaCloud `NC-LDN-1`. Thus APP-04 primary AND standby share this cloud endpoint. Its failover must be flagged as common-mode exposure, not independent recovery.
- SecureLink authentication → NovaCloud `NC-SG-1`; VeriCore authentication → DataSphere `DS-SYD-1`. VeriCore KYC → NovaCloud `NC-FRA-1`; SecureLink KYC → NovaCloud `NC-FRA-1`.
- ClaimSync claims → DataSphere `DS-SYD-1`; FinAssist claims → NovaCloud `NC-SYD-1`. FinAssist inference → NovaCloud `NC-LDN-1`; DataSphere storage → NovaCloud region-scoped endpoints. DataSphere compute primary fallback → independently hosted `DS-SYD-1` where specified.
- Ground truth for an incident at `NC-LDN-1`: APP-04 and APP-09 have direct capability-mediated paths; APP-05 has an indirect path through APP-04. APP-04 standby remains exposed. Other regions are unknown until scoped evidence is supplied; provider ownership alone adds no impact.
- M2 tests include isolated X → Y → Z → X, a converging diamond, ownership/standby negative cases, missing references and bounded incomplete results. M2 returns a reachable cycle flag, not an enumerated cycle witness; one canonical shortest path per reachable entity, not every possible path.
- M2 fixture uses six region-specific infrastructure endpoints; DataSphere storage is hosted at NC-FRA-1, NovaCloud storage at NC-SG-1, compute at NC-NY-1/DS-SYD-1. Claims/inference/auth/KYC endpoint assignments follow the explicit relationships above. RegionIds describe operations/deployment metadata, not automatic geographic filtering. The sole incident target is NC-LDN-1; no provider-wide compromise inference. Cross-region application dependencies can still produce exposure. Temporal/region-filtered queries and exhaustive path enumeration remain future work.

## Status semantics
Store incident report confidence separately from entity operational condition. A **reported incident** is not **confirmed compromise**. Traversal yields **potential exposure** through an **operational dependency**, not proof of infection. **Unknown** must remain explicit when evidence is missing. **Verified recovery** requires scoped, fresh checks and independent authorization records; do not silently infer it from provider availability.

## Non-functional requirements
- Server-verified actor, tenant/installation boundaries, least privilege and separation of duties; all future sensitive operations fail closed. No client-side role enforcement as security.
- Schema-validated bounded inputs/results, deterministic model versions, safe/redacted logs, evidence provenance and accessible loading/empty/error states. No HTML rendering of retrieved reports.
- Responsive keyboard-operable controls, visible focus, labels beyond color, reduced motion; target WCAG 2.2 AA with real browser/manual verification before claiming conformance.
- Proposed graph budget: 2,000 nodes, 10,000 edges, depth 32, 100 displayed paths; reject/truncate explicitly and surface incomplete results. Benchmark before treating these as validated limits.
- No new scopes, egress, paid subscriptions, deployments, Git writes or unrelated product expansion in M1.

## Optional integrations and competition
Primary target: Codegeist 2026 Specialized Industries; Rovo integration is the primary bonus target. Teamwork Graph, MCP, Marketplace, JSM/Assets/Rovo Studio are feasibility-gated opportunities, not implemented integrations or reasons for unrelated complexity. A custom graph is not Teamwork Graph.

Owner-supplied target: submit December 22, 2026 before 22:00 IST, ahead of the stated December 23 01:30 IST deadline. Official eligibility, category, bonus rules and deadlines are unverified. Confirm official competition terms, privacy/distribution requirements and required demo/submission artifacts before promising eligibility. Prepare installable app, reproducible tests, architecture/security notes, truthful integration evidence and a synthetic scenario demo; exact submission deliverables depend on verified rules.

## M2 customer experience acceptance

One investigation answers what happened, what could be affected, whether standby shares infrastructure and what to verify next. Show the report scope, incident-wide potential application and service totals, direct provider versus indirect application routes and shared-site warnings before technical details. Changing the selected entity must preserve incident totals. Unknown coverage cannot establish safety. A standby route does not establish recovery. Offer keyboard-accessible contextual routes, grouped exploration, technical evidence on request and discreet system status. Standalone Vite preview uses only public synthetic data.

## Owner-approved Jira-first direction

Start with a genuine Jira incident and maintain one accessible investigation through evidence, decisions and verified outcomes. Preserve Financial Cartography in Jira light and dark themes. Prioritize clear findings and meaningful interaction for customers and judges. The synthetic preview remains a development aid. Host integration and theme adaptation are pending.

## M3 local scope superseding the M2 backend restriction for one read

A licensed Jira user with issue visibility can explicitly analyze a mapped Incident and follow it into the existing global investigation. Provide application and service counts, service names, shared-site standby warnings, guidance and expandable evidence. Reject unsupported types and absent or ambiguous mappings. Separate Jira identity from synthetic paths and unknown real impact. Preserve the native theme, accessible rows, planned interactive views and public standalone simulation. No financial calculations, Confluence reads, AI or remediation writes.

## M4 local acceptance criteria

The owner permits a read-only synthetic extension to the Finance lens. Use the existing mapped Jira incident or explicit sandbox simulation. Show assumed downtime, revenue per hour lost, lost revenue, recovery, capped SLA cost, total USD cost and separate scheduled value. Model four hypothetical responses on independently traversed operational graphs. Preserve prior potential exposure and the selected investigation across lenses. A blocked standby attempt must not imply successful recovery. Missing coverage or pricing must withhold the estimate. No new permissions, inputs from Jira financial fields, writes or AI.

## M5 · Jira-only intelligence

- One native Investigator explains exposure, cost, trust and recovery from a mapped accessible Incident. Each request requires a fresh user-scoped Jira read. Reject invalid identity, installation, schema, mapping and unavailable data without issue details.
- A lens question may carry the key alongside fixed text and M5.1 synthetic selection hints. Keep the Financial Cyber Digital Twin, Global Cyber Constellation, Cyber Intelligence Atlas and Parallel Realities in one continuous workspace. Rovo failure must leave all deterministic controls usable.
- Show synthetic assumptions, shared infrastructure, blocked standby and excluded transaction value. Abstain from claims about real loss, compromise, policy compliance or recovery. No approvals, writes or external calls beyond the Jira read.
- Owner decision keeps Confluence disconnected. Require redacted automatic test evidence and separate hosted validation before claiming agent quality.

## M5.1 · Evidence integrity

Require a fresh canonical key, UTC check time, random action correlation, synthetic incident ID, source classification and versioned financial evidence on success. Exclude actor and installation data. Require abstention for missing evidence, independent expected financial and dependency outcomes, bounded waiting and separation of local boundary tests from live evaluation. Preserve Jira-only access and the original graph and cost algorithms.
