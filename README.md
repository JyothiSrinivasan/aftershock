# AFTER SHOCK
**Financial cyber resilience** · Jira Cloud and native Rovo · Codegeist 2026

[Watch the narrated demo on YouTube (4 min 50 sec)](https://youtu.be/zYGawUCMp90) · [Judge setup](docs/JUDGES.md) · [Verification record](docs/VERIFICATION.md)

Two payment providers look independent. What happens when they both depend on one London cloud site?

AFTER SHOCK helps incident leads, payments teams and operational resilience specialists investigate that question in Jira. Explore a fictional bank’s dependencies, compare four responses and check whether a previously approved USD 2.5 million settlement still has a valid basis. No payments, remediation commands or infrastructure changes are executed.

> **External release on hold.** Forge recorded a successful production deployment of **major version 2 on 22 December 2026 at 17:42 UTC**. Security and privacy issues remain open. Judge access and a clean-site installation have not been verified.

## Global Cyber Constellation

Follow Settlement Hub through SwiftBridge, then trace the standby route through DataSphere. Both lead to NovaCloud London. Select Merchant Gateway to see how an indirect dependency extends the exposure.

![Global Cyber Constellation showing the primary and standby routes to NovaCloud London](docs/screens/constellation-1440-dark.png)

*Actual local Chrome capture with synthetic data.* [Light desktop](docs/screens/constellation-1440-light.png) · [Mobile light](docs/screens/constellation-400-light.png) · [Mobile dark](docs/screens/constellation-400-dark.png)

## Follow the incident

On an authorized Jira test installation, create a top-level **Incident** with the single label `aftershock-demo-novacloud-london`. Open **Apps → AFTER SHOCK Incident Intelligence → Analyze business impact**. Expect three potentially exposed applications and three services. Choose **Open full investigation**.

The following three screenshots are frames from the [recorded demonstration](https://youtu.be/zYGawUCMp90).

### Finance

Selective isolation costs an estimated USD 72,500 in the exercise, compared with USD 220,000 for full isolation. Investment decision support remains linked through Portfolio Insight. The model excludes USD 8 million in potentially delayed transactions from the selective estimate.

![Finance compares four synthetic responses and breaks down selective isolation costs](docs/screens/finance.png)

In Jira, Ask Rovo opens AFTER SHOCK Investigator with the incident and selection. Its only app action reads evidence as the current user. The interface remains usable without chat.

### Trust

The original settlement approval stays in the history. The new incident affects both routes, so the exercise requires reassessment by a project administrator other than the issue creator.

![Trust compares the original settlement context with the current exposure and requires review](docs/screens/trust.png)

### Recovery

The demo shows one completed Jira subtask and recovery still blocked. The app reads visible progress, but it has no live source for containment, reconciliation or failover evidence. Even full isolation cannot establish recovery.

![Recovery remains blocked with missing containment evidence and a failed backup check](docs/screens/recovery.png)

## How it works

The native Forge UI Kit issue panel opens a React 18 Custom UI global page. The incident label selects a fictional scenario. Deterministic dependency traversal reveals that SwiftBridge and DataSphere both rely on NC-LDN-1. The four financial estimates use synthetic inputs. Rovo explains evidence and cannot change the model or authorize a decision.

Jira reads use the current user's permissions. Separate server-side resolvers check human decision requests and store review records in installation-scoped Forge KVS. Jira identities and visible work items can be real even in a fictional exercise. Use a dedicated test site with fictional issues. Recovery reads visible Jira progress and never performs remediation.

## Local development

Use Node 24.24.x and npm 11 from the root. The lockfile has legacy React peer conflicts. Review [security limitations](SECURITY.md) before installing.

```powershell
npm.cmd ci --legacy-peer-deps
npm.cmd run verify
npm.cmd run dev
```

Open the printed localhost address in a top-level browser tab. Click **Simulate NovaCloud incident**. This preview uses public synthetic data and has no Forge identity, storage, chat or approval powers. A production build requires a Jira host. For authenticated lint run `pwd` and `forge.cmd lint` at the root.

## Evidence and release status

The [M8 verification record](docs/VERIFICATION.md) covers the local build and tests. The owner reported development version 4.2.0. These results do not establish that the production deployment matches the tested source or passed hosted acceptance.

| Recorded M8 check | Result |
|---|---|
| Local workflow | 302/302 tests in 18 files passed, including 67 focused tests. ESLint, Vite build and artifact checks passed. |
| Rovo boundaries | 29 mocked action cases and 14 deterministic checks passed. Six live evaluation groups remain untested. |
| Full and production-only npm audits | Both reported eight high entries and zero critical. Four installed ProseMirror View copies are below 1.42.3. |

[GHSA-c8x8-7fp4-3x9w](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w) concerns HTML paste. The app supplies no rich-text paste editor. Inspection found no ProseMirror module among 171 production Custom UI modules. Hosted UI Kit reachability remains unresolved. No vendor clearance or waiver is recorded. See [dependency evidence](docs/ATLASSIAN-SUPPORT.md) and [security gates](SECURITY.md).

Hosted restricted-user denial, independent reviewers, concurrent decisions, revocation, cross-installation isolation and storage lifecycle still need verification. Rovo answers can be wrong. The app cannot retrieve Confluence policies or certify regulatory compliance.

**Personal data.** Settlement records in Forge KVS include the issue creator’s and reviewer’s Atlassian account IDs, issue reference, modeled context, decision and timestamp. The app has no automatic record expiry, account-level erasure or correction workflow, or periodic personal data reporting. Uninstalling does not immediately erase records. Keep sensitive information out of Jira exercises and Rovo chat.

Read the [privacy review](docs/PRIVACY.md), [draft Privacy Policy](PRIVACY-POLICY.md) and [draft Terms of Service](TERMS-OF-SERVICE.md). Operator details, a monitored contact and storage countries remain unconfirmed.

## Documentation

| Audience | Start here |
|---|---|
| Judges | [Setup and expected outcomes](docs/JUDGES.md) · [Industry problem and differentiation](docs/INDUSTRY.md) |
| Engineers | [Architecture and USD methodology](docs/ENGINEERING.md) · [Verification](docs/VERIFICATION.md) · [Detailed design](design.md) |
| Security reviewers | [Responsible reporting](SECURITY.md) · [Threat model](threat-model.md) · [Attribution](docs/ATTRIBUTION.md) |
| Release owner | [Requirements matrix](docs/MATRIX.md) · [Distribution and listing](docs/RELEASE.md) · [Devpost copy](docs/SUBMISSION.md) · [Storyboard](docs/VIDEO.md) |

Earlier requirements and acceptance records remain in [requirements](requirements.md), [tasks](tasks.md), [test plan](test-plan.md) and [research](research.md). Their milestone-specific deployment and test counts are historical.
