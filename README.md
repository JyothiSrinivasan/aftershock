
# AFTER SHOCK

### Financial Cyber Resilience · Intelligence Beyond the Incident

**AI-powered third-party cyber risk intelligence and operational resilience for global financial institutions.**

![Atlassian Forge](https://img.shields.io/badge/Atlassian-Forge-0052CC)
![Jira](https://img.shields.io/badge/Integration-Jira-2684FF)
![Rovo](https://img.shields.io/badge/AI-Rovo-6554C0)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![Tests](https://img.shields.io/badge/Local_Tests-302_Passed-2E8B57)
![Codegeist](https://img.shields.io/badge/Codegeist-2026-D6B778)
![Status](https://img.shields.io/badge/Release-Evaluation_Prototype-orange)

**Built for Atlassian Codegeist 2026 — Apps for Specialized Industries**

[Watch the Demonstration](https://youtu.be/zYGawUCMp90) · [Privacy Policy](https://aftershock-legal.jyothi-techportfolio.workers.dev/privacy-policy.html) · [Terms of Service](https://aftershock-legal.jyothi-techportfolio.workers.dev/terms-of-service.html)

---

## The Problem

In finance, no institution operates alone.

Every payment, settlement, investment and digital banking service depends on an interconnected network of technology providers, infrastructure and third-party services.

When one provider experiences a cyber incident, the consequences can travel far beyond the original point of failure.

Traditional incident management may identify what failed, but decision-makers also need to understand:

- Which critical business services could be affected?
- Do primary and backup providers share hidden infrastructure?
- What are the potential financial consequences?
- Can previously approved financial decisions still be trusted?
- Is recovery supported by sufficient evidence?

AFTER SHOCK brings these questions into a unified Jira-native investigation workspace.

## The Solution

AFTER SHOCK connects cybersecurity intelligence, financial exposure modelling, contextual trust assessment and recovery governance within the Atlassian ecosystem.

Rather than treating cyber incidents as isolated technical events, it investigates how disruption could propagate across interconnected financial services.

Its guiding principle is:

> AI reasons. Deterministic policies enforce. Humans authorize.

The application combines native Rovo intelligence with deterministic dependency analysis, explainable financial calculations and human-controlled decision boundaries.

## Demonstration

[![AFTER SHOCK — Codegeist 2026 Demonstration](https://img.youtube.com/vi/zYGawUCMp90/maxresdefault.jpg)](https://youtu.be/zYGawUCMp90)

The demonstration showcases the working Forge application inside Jira, including dependency investigation, financial scenario comparison, Rovo intelligence, trust reassessment and evidence-based recovery.

**Duration:** Under five minutes.

---

## Core Capabilities

| Capability | Purpose |
|---|---|
| Global Cyber Constellation | Interactive visualization of interconnected financial services and technology dependencies. |
| Contagion Analysis | Deterministic tracing of direct and indirect potential incident exposure. |
| Hidden Dependency Discovery | Identification of shared infrastructure across primary and standby providers. |
| Parallel Realities | Comparison of alternative incident response strategies and estimated financial consequences. |
| Rovo Investigator | Context-aware AI assistance grounded in application-generated evidence. |
| Contextual Trust Drift Detection | Reassessment of previously approved decisions when material risk conditions change. |
| Human Authorization | Independent reviewer requirements and separation of duties. |
| Evidence-Based Recovery | Recovery readiness assessment that distinguishes completed tasks from verified evidence. |
| Financial Cartography | A unified visual language connecting cyber, financial, trust and recovery perspectives. |

## Four Perspectives. One Investigation.

### 01 — Cybersecurity

Understand how a third-party incident could propagate through the financial ecosystem.

- Direct and indirect dependency tracing.
- Interactive dependency graph.
- Primary and standby infrastructure comparison.
- Shared dependency and common-mode failure detection.
- Explicit distinction between potential exposure and confirmed compromise.

### 02 — Finance

Compare the estimated consequences of alternative response strategies.

- Revenue exposure modelling.
- Recovery expenditure estimates.
- Contractual penalty calculations.
- Potentially disrupted transaction value.
- Residual dependency exposure.
- Explainable scenario assumptions and cost breakdowns.

### 03 — Trust

Determine whether historical authorization remains appropriate after a material change in risk.

- Contextual Trust Drift Detection.
- Historical approval preservation.
- SHA-256 context fingerprints.
- Independent reviewer requirements.
- Self-approval prevention.
- Installation-scoped decision storage.

### 04 — Recovery

Evaluate whether sufficient evidence exists to support recovery.

- Containment evidence.
- Dependency investigation.
- Potential data exposure assessment.
- Backup and failover verification.
- Integrity evidence.
- Financial authorization reassessment.
- Independent recovery approval.

Completed Jira subtasks alone cannot establish operational recovery.

---

## The Meridian Financial Ecosystem

AFTER SHOCK demonstrates its capabilities through **Meridian Global Financial Group**, a fictional multinational financial institution.

| Ecosystem component | Modelled entities |
|---|---:|
| Financial institution | 1 |
| Business divisions | 5 |
| Third-party providers | 7 |
| Critical applications | 12 |
| Business services | 12 |
| Provider capabilities | 14 |
| Infrastructure endpoints | 6 |
| Total graph nodes | 57 |
| Dependency and ownership relationships | 117 |

All financial institutions, provider incidents, transaction values and operational scenarios are synthetic.

Jira identities and application review records, however, may contain real user identifiers.

## Signature Investigation — Hidden Shared Dependencies

A reported incident affecting the fictional NovaCloud London infrastructure endpoint initiates an investigation.

The dependency engine identifies three potentially exposed applications:

- Settlement Hub.
- Portfolio Insight.
- Merchant Gateway.

The critical discovery is that apparently independent primary and standby settlement providers depend on the same infrastructure endpoint.

Switching providers therefore does not necessarily eliminate the underlying exposure.

This demonstrates **common-mode failure** — a significant consideration in third-party risk management and financial operational resilience.

## Parallel Realities — Financial Intelligence

AFTER SHOCK compares four hypothetical incident response strategies.

| Response strategy | Estimated cost | Potentially disrupted transaction value | Remaining potentially exposed services |
|---|---:|---:|---:|
| Continued monitoring | $113,000 | $12 million | 3 |
| Full isolation | $220,000 | $24 million | 0 |
| Selective isolation | $72,500 | $8 million | 1 |
| Standby failover — blocked | $155,000 | $16 million | 3 |

The blocked failover figure represents a hypothetical failed-attempt cost.

Potentially disrupted transaction value is reported separately and is not included in estimated incident cost.

These figures are deterministic outputs of a fictional financial model, not confirmed losses or real-world forecasts.

The least expensive strategy is not automatically the safest strategy.

---

## System Architecture

```mermaid
flowchart TD
    A[Jira Incident] --> B[AFTER SHOCK Issue Panel]
    B --> C[Forge Custom UI Workspace]
    C --> D[Forge Resolver and Authorization]
    D --> E[Dependency Analysis Engine]
    D --> F[Financial Scenario Engine]
    D --> G[Trust Drift Engine]
    D --> H[Recovery Readiness Engine]
    G --> I[Forge Key-Value Store]
    H --> I
    J[Native Rovo Investigator] --> K[Read-Only Evidence Action]
    K --> D
    E --> L[Global Cyber Constellation]
    F --> M[Parallel Realities]
    G --> N[Human Review]
    H --> O[Recovery Evidence]
```

### Technology Stack

| Layer | Technology |
|---|---|
| Application platform | Atlassian Forge |
| Host application | Jira Cloud |
| AI intelligence | Atlassian Rovo |
| Frontend | React, JavaScript, Vite, CSS |
| Backend | Node.js, Forge resolvers |
| Native integration | Forge UI Kit, Forge Bridge |
| Persistence | Forge Key-Value Store |
| Dependency intelligence | Directed graph traversal and path analysis |
| Context integrity | SHA-256 |
| Verification | Automated unit, component, contract and security tests |
| Development environment | VS Code, Codex, Rovo Dev, Git and GitHub |

## Atlassian Integration

AFTER SHOCK is implemented as a Forge-native application rather than an external dashboard embedded through a link.

Its integrations include:

- Jira global-page investigation workspace.
- Native Jira incident issue panel.
- Current-user Jira API access.
- Forge-hosted application storage.
- Native Rovo agent with a read-only evidence action.
- Jira subtask progress synchronization.
- Forge development and production deployment.

### Requested Permissions

| Scope | Purpose |
|---|---|
| `read:jira-work` | Read accessible Jira incident and work-item information. |
| `storage:app` | Maintain application-owned decision records. |

The application declares no developer-configured external network destinations.

It does not execute financial transactions, modify Jira issues or perform infrastructure changes.

## AI Security and Governance

AFTER SHOCK treats AI as an intelligence layer rather than an unrestricted operational authority.

Implemented security controls include:

- Trusted caller and installation-context validation.
- Current-user Jira authorization checks.
- Read-only Rovo evidence actions.
- Structured request and response validation.
- Installation-scoped storage.
- Independent reviewer authorization.
- Self-approval prevention.
- Stale-context rejection.
- Create-only decision persistence.
- Context integrity fingerprints.
- Bounded request processing.
- Security decision diagnostics.
- Fail-closed recovery requirements.

Native Rovo responses may still be incomplete or incorrect and should be checked against the underlying application evidence.

SHA-256 fingerprints support integrity comparison but do not independently establish authenticity or prevent privileged rewriting.

## Engineering Verification

The recorded M8 verification checkpoint achieved:

| Verification | Recorded result |
|---|---|
| Automated local tests | 302 passed |
| Test files | 18 |
| JavaScript and React lint | Passed |
| Production frontend build | Passed |
| Build artifact validation | Passed |
| Forge manifest lint | Passed |
| Hosted development functionality | Demonstrated |
| Native Rovo integration | Demonstrated |
| Production deployment | Successful |
| Installation landing page | Verified |
| Independent fresh-site installation | Not yet verified |

Automated tests cover dependency propagation, financial calculations, request validation, authorization, trust drift, decision persistence and recovery boundaries.

Mocked tests, deterministic tests and hosted observations are treated as separate evidence categories.

Passing tests and successful deployment do not constitute comprehensive security certification.

---

## Installation and Evaluation

AFTER SHOCK has been deployed to Atlassian Forge production.

**Production version:** 2.0.0  
**Deployment date:** 22 December 2026

A Jira installation link has been generated. External evaluation remains subject to the outstanding security and privacy requirements described below.

### Demonstration Configuration

For an authorized evaluation on a dedicated Jira test site:

1. Install AFTER SHOCK using the authorized Forge installation link.
2. Create an Incident work item.
3. Set the incident summary to:

   `Exercise — NovaCloud London provider report`

4. Add the exact label:

   `aftershock-demo-novacloud-london`

5. Open the AFTER SHOCK Incident Intelligence panel.
6. Select **Analyze business impact**.
7. Select **Open full investigation**.
8. Explore Cybersecurity, Finance, Trust and Recovery.

Expected initial result: three potentially exposed applications and three business services.

Rovo availability depends on the host environment.

See [Judge Instructions](docs/JUDGES.md) for additional configuration guidance.

## Local Development

### Prerequisites

- Node.js 24.24.0 or a later Node 24 patch.
- npm 11.
- Atlassian Forge CLI.
- Authorized Jira Cloud development environment.

### Windows PowerShell

```powershell
npm.cmd ci --ignore-scripts --no-fund --no-audit
npm.cmd run verify
forge.cmd lint
```

To start the local frontend:

```powershell
npm.cmd run dev
```

Local standalone demonstrations use synthetic data. They are not substitutes for genuine hosted Jira and Rovo verification.

### Repository Structure

```text
aftershock/
├── manifest.yml
├── src/
├── static/
│   └── global-page/
├── tests/
├── scripts/
├── docs/
├── README.md
├── SECURITY.md
├── PRIVACY-POLICY.md
├── TERMS-OF-SERVICE.md
├── requirements.md
├── design.md
├── threat-model.md
├── research.md
├── test-plan.md
└── tasks.md
```

## Technical Documentation

| Document | Description |
|---|---|
| [Requirements](requirements.md) | Product objectives and acceptance criteria. |
| [System Design](design.md) | Architecture, algorithms and engineering decisions. |
| [Threat Model](threat-model.md) | Application and AI security threats and mitigations. |
| [Research](research.md) | Industry context and evaluation methodology. |
| [Test Plan](test-plan.md) | Verification procedures and evidence boundaries. |
| [Engineering](docs/ENGINEERING.md) | Technical implementation details. |
| [Verification](docs/VERIFICATION.md) | Recorded verification results. |
| [Security](SECURITY.md) | Security disclosures and limitations. |
| [Judge Instructions](docs/JUDGES.md) | Evaluation and demonstration setup. |
| [Attribution](docs/ATTRIBUTION.md) | Technology and asset acknowledgements. |

## Security by Design

AFTER SHOCK incorporates security and governance throughout its architecture, combining deterministic authorization, controlled AI capabilities and human oversight.

Key safeguards include:

- Role-based authorization and separation of duties.
- Installation-scoped data storage.
- Read-only Rovo evidence retrieval.
- SHA-256 context integrity verification.
- Structured input and output validation.
- Fail-closed recovery authorization.
- Security diagnostics and traceable decision records.

The recorded engineering checkpoint includes 302 passing automated tests, covering functional behaviour, financial calculations and security boundaries.

AFTER SHOCK is an evaluation prototype. Known dependency advisories, privacy lifecycle limitations and outstanding security verification are documented in [SECURITY.md](SECURITY.md) and [Verification](docs/VERIFICATION.md). External evaluation remains subject to applicable security and privacy requirements.


## Industry Relevance

AFTER SHOCK explores challenges relevant to:

- Banking and financial services.
- Payment service providers.
- Insurance institutions.
- Investment management.
- Financial technology companies.
- Third-party cyber risk management.
- Operational resilience and business continuity.
- AI security and governance.

Its design is informed by operational resilience principles, including the Basel Committee's Principles for Operational Resilience and the Financial Stability Board's third-party risk management toolkit.

No regulatory compliance or certification is claimed.

## Codegeist 2026

**Competition:** Atlassian Codegeist 2026

**Category:** Apps for Specialized Industries — Financial Services

**Bonus focus:** Native Rovo agent integration

AFTER SHOCK demonstrates how Atlassian Forge, Jira and Rovo can support a specialized financial cybersecurity investigation workflow.

## Future Directions

- Supported dependency remediation and expanded security assurance.
- Privacy lifecycle automation.
- Broader financial ecosystem modelling.
- Additional operational evidence integrations.
- Independent evaluation of investigation effectiveness.
- Expanded accessibility and deployment verification.

## About the Developer

**Jyothi Srinivasan**

Independent Developer | AI Security | Cybersecurity | Financial Technology

My work explores the intersection of artificial intelligence, cybersecurity, financial intelligence and secure application engineering.

AFTER SHOCK reflects my interest in building explainable, security-conscious AI systems for complex financial environments.

[GitHub Profile](https://github.com/JyothiSrinivasan) · [Contact](mailto:jyothi.techportfolio@gmail.com)

---

**AFTER SHOCK**

*See the connections. Understand the consequences. Make informed decisions.*
