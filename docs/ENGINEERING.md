# Architecture and financial method

```mermaid
flowchart LR
  P[Native Jira issue panel] --> R[Forge incident resolver]
  R -->|asUser| J[Jira Cloud]
  R -->|Installation-bound locator| W[Custom UI investigation]
  W -->|Recheck access| R
  R --> D[Deterministic graph and USD model]
  W --> H[Trust and Recovery resolvers]
  H -->|Issue and permissions asUser| J
  H --> K[Installation-scoped Forge KVS]
  W -->|User opens chat| A[Rovo Investigator]
  A --> G[GET read-aftershock]
  G -->|Fresh current-user read| J
  G --> D
```

The app ID is fixed by Forge. Installation, environment, site, actor, Jira issue ID and canonical key come from the runtime and Jira. Neither the label nor the locator grants access. Global navigation discards stale responses. A new installation can read the model with empty KVS. The demo uses one fictional incident, a fixed English work type and a public synthetic dependency registry. It does not discover a customer's infrastructure.

The model starts at NC-LDN-1 and traverses active reverse dependencies, retaining representative shortest paths and bounding work. Ownership is descriptive. Standby routes are compared independently of active propagation. The constellation draws actual path edges in a four-layer layout for this fixture. Native controls and relationship rows support keyboard exploration. Partial graph results are withheld at the server boundary.

## Financial method

All figures are synthetic USD over a 24-hour planning horizon. The engine uses integer cents, basis points and half-up rounding per service. Distinct interrupted streams contribute 40,000 × 75%, 40,000 × 50% and 20,000 × 50% per hour. Each scenario prices all originally exposed services for its assumed duration. Labor costs 1,500 per response hour. A single 25,000 SLA charge capped at 20,000 applies strictly above 60 minutes. Scheduled settlement value is 8 million per hour counted once and excluded from estimated cost.

| Response | Minutes | Revenue interruption | Labor hours + fixed USD | Recovery expenses | SLA | Total | Excluded volume | Linked services |
|---|---:|---:|---|---:|---:|---:|---:|---:|
| Monitor | 90 | 90,000 | 2 + 0 | 3,000 | 20,000 | 113,000 | 12m | 3 |
| Full | 180 | 180,000 | 8 + 8,000 | 20,000 | 20,000 | 220,000 | 24m | 0 |
| Selective | 60 | 60,000 | 5 + 5,000 | 12,500 | 0 | 72,500 | 8m | 1 |
| Blocked standby attempt | 120 | 120,000 | 6 + 6,000 | 15,000 | 20,000 | 155,000 | 16m | 3 |

Full isolation removes modeled active routes to London. Selective removes the London links associated with shared providers, leaving Investment decision support → Portfolio Insight → FinAssist inference → NC-LDN-1. Both use separate adjacency indexes and repeat traversal. A blocked attempt leaves the baseline unchanged. Durations, cost and volume are assumptions, independent of residual path counts. The USD 2.5 million settlement is a separate authorization example.

## Security boundaries

Forge resolver identity and fresh Jira reads enforce issue visibility. Authoritative fields have bounded formats. Rovo projects a small allowlist from extensible metadata, ignores unrelated fields and cannot select a user or request writes. Its five-second wait and 64 KiB parsing limit cannot guarantee cancellation or hard memory bounds. Native generated prose is outside the validator. Check it against the application. Automated Confluence policy evidence retrieval is unavailable.

The fixture's historical approval is synthetic. Its independent reassessment requires a different project administrator and the current fingerprint. A scoped create-only record binds evidence, UTC time and reviewer to a context. Checksums detect changes without proving authenticity or immutability. Jira permission checks and KVS writes are separate operations. Recovery rechecks the decision and historical graph. Complete operational evidence is unavailable in the shipping fixture. No workflow executes infrastructure or transfers funds. See [security](../SECURITY.md).
