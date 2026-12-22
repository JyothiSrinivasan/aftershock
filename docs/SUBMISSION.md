# Devpost submission copy · owner review draft

**Project name** — AFTER SHOCK

**Tagline** — Financial cyber resilience. Find the shared failure point before approving the next move.

**Short description** — A Jira and Rovo prototype for tracing financial service dependencies, comparing response costs and checking settlement authority after a cyber incident.

**Category** — Apps for Specialized Industries · Financial Services

## Inspiration

A settlement team has a primary provider and a standby. Both can fail together if they depend on the same cloud site. In an incident, the people deciding whether to switch providers, isolate a service or reassess a payment need to see that connection quickly. The [industry evidence](INDUSTRY.md) explains why dependency mapping and third-party concentration matter.

## What it does

AFTER SHOCK connects a real Jira work item to a fictional financial group. In the exercise, one reported London incident could reach three applications and three services. Trace a service to its infrastructure and see why DataSphere may be unavailable alongside SwiftBridge. Compare four responses with their cost components, assumed downtime and remaining exposure. Selective isolation is estimated at USD 72,500. It still leaves investment decision support connected. USD 8 million of scheduled transactions could be affected and is excluded from that estimate.

Trust asks whether a prior USD 2.5 million authorization still covers the changed context. Recovery asks whether evidence justifies resuming operations. A completed Jira subtask and a simulated isolation do not verify operational safety.

## How it was built and how it meets the technology requirement

Forge hosts a native Jira UI Kit panel, one Custom UI investigation and server resolvers. The panel and workspace independently check access as the current Jira user. A bounded traversal evaluates active dependencies. Standby paths are checked separately. Integer-cent calculations price each response while a separate graph traversal measures residual links. Context fingerprints bind decisions to their reviewed assumptions. Installation-scoped Forge KVS uses create-only writes. The app exposes no Jira mutation or infrastructure execution action.

## Why financial services

The audience is incident leads, payment operations, operational risk and continuity owners. Exposure of a payment service is different from loss of payment principal. Commercial penalties, recovery expenses and settlement authority have distinct meanings. Bringing them into one investigation helps teams identify what needs evidence and who can decide.

## Innovation and potential impact

The same shared infrastructure finding changes the interpretation of failover, containment cost and historical authority. Each lens retains the selected incident. A person can question the lowest-cost path and inspect the remaining business service without relying on a generated verdict. The intended value is faster, more defensible coordination. No realized savings, adoption or regulatory compliance is claimed.

## Challenges and lessons

The browser bridge requires a host. Separating a public local scenario from authenticated Jira access prevented a blank preview without simulating identity. Real Rovo envelopes also carried additional metadata. The action now projects the fields it consumes and validates them independently of other inputs. Tests showed why a graph with fewer paths, a plausible AI response and a completed task are each insufficient evidence of recovery.

## Development history

M1–M2 established the Forge shell and synthetic model. M3 connected native Jira incident analysis. M4 added financial comparisons. M5 introduced the Investigator, followed by evidence and hosted compatibility corrections. M6 added settlement review. M7 added recovery checks. M8 connects the visual paths, refines agent grounding and prepares distribution. The owner reports M8 deployed successfully to Forge development as 4.2.0. Production distribution and separate judge installation are pending. Independent hosted approvals and concurrency remain unverified.

## Bonus · Best Agents — Rovo/Assignable agents

AFTER SHOCK Investigator is a native Forge `rovo:agent` with four decision perspectives. From a mapped incident, the user opens chat with an issue key and selection hints. Its single GET action rechecks Jira access and returns bounded, typed evidence including representative routes, financial components and uncertainty. The agent can explain why a backup is unsafe and which service remains exposed. It cannot approve a settlement, override authorization, change Jira work or execute recovery. The application validates structured evidence. The final Rovo wording remains model-generated.

## Marketplace bonus · omit unless eligible

Only if a compatible distribution route is confirmed and an actual submission exists, use this copy with the verified link and correct status.

“AFTER SHOCK is a Jira Cloud financial resilience exercise built on Forge. It combines native incident investigation, Rovo evidence and human reassessment. Marketplace evidence is available at [insert verified listing or review-ticket URL].”

## Form and links checklist

- Paste the full [judge instructions](JUDGES.md) into the form. Do not rely on access to private repository links.
- Insert the actual production Sharing installation URL and public YouTube URL. Test both as a reviewer. No URL exists in this draft.
- Include the app ID, industry category, agent write-up, truthful dates, team details and any additional fields in the live form. Leave Marketplace, MCP and Graph prizes unselected.
- Review [originality and attribution](ATTRIBUTION.md). Verify trademark and recording rights. Confirm eligibility and legal declarations personally.

## Feedback drafts · verify before using

**AI tools.** Codex supported implementation, debugging, tests, security checks and writing. A Rovo Dev review prompted stronger evidence contracts and explicit evaluation limits. Native Rovo explains the investigation. The owner visually reviewed hosted milestones. Local automated tests do not establish live model safety.

**Forge experience.** UI Kit made the first interaction native to Jira. Custom UI gave the dependency map room for exploration. User-scoped requests and KVS supported the authorization boundary. More complete examples of action envelope variations, local bridge development and reproducible agent evaluation would have reduced integration uncertainty. The distinction between Marketplace submission and judge installation links was especially important.
