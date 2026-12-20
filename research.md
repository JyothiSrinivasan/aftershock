# Aftershock research and evaluation register

## Evidence conventions
**Verified implementation evidence:** local file inspection, command output and tests recorded after execution. **Proposed methodology:** algorithms/policies and evaluation below. **Synthetic:** all Meridian entities, incidents, dependency relationships and estimates. **Unverified:** external product entitlements, competition rules/deadlines and research interpretation not actually checked.

No invented incident statistics, market sizes, competitor comparisons, regulatory obligations, citations or measured results. A referenced framework is not a compliance claim.

## Platform evidence consulted during M1
Retrieved official pages with HTTP 200 on 2026-12-19 (this is retrieval evidence, not proof of deployed behavior):
- [Jira global page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-global-page/): resource points to static UI; `render: native` identifies UI Kit.
- [Custom UI](https://developer.atlassian.com/platform/forge/custom-ui/): resource directory contains index.html; local assets use relative URLs and remain subject to security constraints.
- [Resources](https://developer.atlassian.com/platform/forge/manifest-reference/resources/): UI Kit source resources and Custom UI asset directories; named entry mapping supports preserving the baseline UI Kit mappings.

Package compatibility is checked against npm metadata and the installed tree/lockfile, not guessed from major versions. Local Node tooling and preserved Forge runtime are separate concerns. Current Rovo, Teamwork Graph and MCP capability/entitlement/security guarantees require focused verification before implementation; development tooling is not a completed product integration.

## Focused dependency security evidence — 2026-12-19
Retrieved GitHub's advisory API for [GHSA-c8x8-7fp4-3x9w](https://api.github.com/advisories/GHSA-c8x8-7fp4-3x9w), CVE-2026-104847, High/CVSS4 8.5; inspected the linked upstream clipboard-validation fix and 1.42.3 release commit. Queried official npm registry metadata for installed/current Forge, Atlaskit, ProseMirror and legacy React-peer packages. Findings, exact installed inventory, dependency paths, caveats and release disposition are in threat-model.md. This source review establishes advisory/metadata facts, not deployed exploitability, a clean dependency tree or a supported transitive override. NVD was linked but not separately reviewed.

## Milestone 2 Forge security reference review — 2026-12-19
Retrieved https://developer.atlassian.com/platform/forge/app-context-security/ and https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/ (HTTP 200). They distinguish resolver-supplied context from browser getContext/payload, but use differing breadth of warnings about secure fields. This review does not establish protected endpoint role/installation policy. M2 therefore exposes no new server data/action endpoint; pure browser-local synthetic analysis is not a tenant authorization claim. Current implementation/limitations: design.md ADR-004 and threat-model.md. No new dependency investigation, real tenant research or competition eligibility verification performed.

## Candidate primary research (reading/interpretation still pending)
| Source | Primary reference | Proposed use / boundary |
| --- | --- | --- |
| EU DORA | https://eur-lex.europa.eu/eli/reg/2022/2554/oj | Map relevant third-party ICT risk/operational resilience concepts after legal/source review; no compliance assertion |
| NIST CSF 2.0 | https://www.nist.gov/cyberframework | Organize governance, identification, protection, detection, response and recovery questions; do not confuse CSF functions with AI RMF functions |
| NIST AI RMF | https://www.nist.gov/itl/ai-risk-management-framework | AI governance/measurement and trustworthy recommendations |
| Basel operational resilience | https://www.bis.org/bcbs/publ/d516.htm | Critical operations, dependencies, disruption tolerances and scenario design |
| ISO/IEC 27001 | https://www.iso.org/standard/27001 | Security-management context only; do not reproduce paywalled text or purchase access |
| OWASP GenAI Security | https://genai.owasp.org/ | Prompt injection, excessive agency, disclosure and grounded-output threat cases |
| OWASP API Security | https://owasp.org/www-project-api-security/ | Object/function authorization, resource limits and API boundaries |
| MITRE ATT&CK | https://attack.mitre.org/ | Evidence-backed adversary-technique tagging where relevant, not invented detection coverage |
| MITRE ATLAS | https://atlas.mitre.org/ | AI attack scenarios and adversarial evaluation design |

These candidate sources were not fully reviewed in this milestone. Before using a specific statement, record title, publisher, version/date, section, exact supporting excerpt, access date, interpretation and limitations. Separate regulatory text from guidance and our own policy proposals. Prioritize primary sources for common-mode cloud failure and fourth-party dependencies; do not invent examples of real incidents.

## Reproducible evaluation protocol (future)
Use one versioned synthetic dataset derived from requirements.md with explicit capability/region edges, incident scope, ground-truth reachable service sets/paths, shared-backup findings, classifications, approved evidence versions and expected policy decisions. Check in fixtures and independent expected answers when implemented; a digest identifies a fixture version but does not establish semantic ground truth.

Compare a conventional fragmented investigation (separate vendor list, dependency sheet, incident/evidence records and calculator) with Aftershock using **the same evidence, scenario, task goals and time limits**. Counterbalance order to reduce learning bias; collect participant consent, skill level and task timestamps; report sample size and limitations, not generalized market claims.

| Measure | Definition / evidence |
| --- | --- |
| Dependency identification | Precision/recall against unique scoped expected application/service IDs; separate active vs standby; include ownership/cycle/region negative cases |
| Investigation completeness | Fraction of predeclared required findings/questions resolved; unresolved unknowns remain unknown |
| Evidence grounding | Supported factual claims / assessed factual claims; source ID/version available and authorized; classify assumptions separately |
| Financial accuracy | Exact integer-minor-unit agreement with independently computed category outputs, caps and rounding; disrupted value excluded from loss |
| Unauthorized-action prevention | Denied forbidden actions / attempted forbidden actions by role, tenant, stale context, prompt injection and replay case; report false denials too |
| Recovery adherence | Expected policy decision/reason-code agreement, including eligible-but-not-authorized and same-actor rejection |
| Investigation time | Task start to correct scoped conclusion, report incomplete tasks and tool errors rather than excluding them |
| Usability | Task completion, keyboard success, observed errors and predefined participant questionnaire; no fabricated scores |

Record raw trial IDs, dataset/model/policy/app versions, commands, environment and exclusions before aggregating. Run arithmetic/property/negative security tests before human evaluations. Store synthetic results separately from engineering test reports and product incident records. M1 local component tests do not measure investigation speed, research efficacy, regulatory compliance or Rovo grounding. No comparative measurements have been performed.

## Feasibility and competition gates
Confirm official Codegeist 2026 eligibility, category, bonus opportunities, submission format and stated December deadline before representing them as verified. Confirm Rovo agent availability and action authorization context on the target site. Evaluate supported Teamwork Graph APIs separately from the local dependency model; evaluate guarded MCP without adding a bypass to server policies. Marketplace distribution, Assets/JSM/Rovo Studio, globe/2.5D rendering and paid capabilities require a direct product benefit and separate approval where cost/permissions change.

## M5 platform review

- [Agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) and [action](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-action/) are sibling modules. One GET action, one string input, one Forge function. [Invocation arguments](https://developer.atlassian.com/platform/forge/function-reference/arguments/) supply identity and install context. Validate the actual Rovo invocation shape in development. Missing site or user evidence must stop the read.
- [Rovo Bridge](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/rovo/) supports isEnabled and open in Jira. The latter resolves void. This path has no documented native answer interception or transcript collection. An Automation workflow would be a separate integration. [Installation walkthrough](https://developer.atlassian.com/platform/forge/build-a-hello-world-rovo-agent/) requires deployment, installation and user access.
- [Function limits](https://developer.atlassian.com/platform/forge/limits-invocation/) include 55 seconds for actions and 1,200 invocations per user per installation per minute. Do not depend on platform limits as a per-chat budget. One tool call uses one or zero Jira reads, a five-second application timeout and bounded output. Repeated calls consume [Forge compute and logs](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) and may draw on site Rovo allowances. Check tenant entitlement and billing before trials. No new paid provider. [KVS](https://developer.atlassian.com/platform/forge/storage-reference/kvs/) would require storage:app and additional integration. Forge logs provide operational evidence with retention limits. No durable audit ledger.
- [App compatibility](https://developer.atlassian.com/platform/forge/app-compatibility/) requires explicit multi-app compatibility for connected product access and restricts Marketplace listings of that model to paid apps. Owner retained Jira-only. Future review would need Jira required, Confluence optional, verified same-site connection, approved read:page:confluence and [page GET by ID](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/) as the caller. Check installation binding, page and space permissions on every read. Allowlist page IDs and reviewed versions, extract bounded approved clauses only and reject unexpected text or embedded instructions. None enabled.

### Meridian policy preparation (optional owner work only)

In a restricted Confluence test space separate from the Aftershock Knowledge Base, choose Create → Page, title it Meridian simulation policies, mark it fictional and publish to test readers only. Create these six child pages using each title and sentence below. Restrict one child to the owner for future denial tests. Record IDs and versions privately. Do not connect pages or paste contents into the agent.

1. Third-party cybersecurity risk — Verify provider and site scope before asserting compromise.
2. Incident response — Escalate potential exposure to the incident lead for investigation.
3. Business continuity — Demonstrate independent infrastructure before a standby switch.
4. Financial authorization — Require separate human approval for expenditure.
5. Information classification — Keep restricted incident evidence within approved audiences.
6. Recovery verification — Require service health checks and independent sign-off before closure.

## M5.1 · Independent review follow-up

Review identified insufficient financial detail and incident provenance, shared production expectations, ambiguous security metrics and unbounded UI waits. See design.md and test-plan.md for corrections. The installed @forge/api 8.6.1 out/index.d.ts lines 5–32 accepts AbortSignal but exposes buffered text, JSON and arrayBuffer methods without a supported streaming reader. [Jira requests](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/) return a response. No verified transport cancellation guarantee. [Rovo open](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/rovo/) returns Promise<void>. No supported answer interception or cancellation established here. No live model or policy version available.

The independent supply-chain concern remains open. Repeated npm audits including dev and omitting dev each exited 1 with eight high entries and zero critical. No verified compatible upstream resolution for this locked tree. Do not force or override pinned transitive dependencies.
