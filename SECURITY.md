# Security and responsible reporting

**External release HOLD.** Use fictional incidents in a private test site only. This prototype cannot certify safety, authorize a real payment, execute recovery or attest regulatory compliance.

## Reporting

Contact the project maintainer through the existing private project channel. Use GitHub's private vulnerability reporting option only if the repository owner has enabled it. If unavailable, request a private channel before sending technical details. Do not open a public issue with sensitive information. Include version, affected surface, sanitized reproduction, expected behavior and impact. Never send tokens, site names, account IDs, live incident details or raw logs. A monitored public security contact and response process must be established before distribution. No SLA is promised.

## Release gates

See [dependency escalation and all introducing branches](docs/ATLASSIAN-SUPPORT.md) and [privacy, storage lifecycle and safe source publication](docs/PRIVACY.md).

- [GHSA-c8x8-7fp4-3x9w](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w) affects HTML paste in prosemirror-view before 1.42.3. Both production and full-tree audits report eight high entries including transitive propagation. See [verification](docs/VERIFICATION.md). The [Marketplace security requirements](https://developer.atlassian.com/platform/marketplace/security-requirements/) preclude known high or critical library vulnerabilities. No waiver.
- Retest all nested copies after supported Forge/Atlaskit updates. Preserve React 18 compatibility and review installation scripts. Do not use a forced audit fix or pin across unverified editor contracts.
- Live restricted-user denial, independent reviewers, revocation, concurrent decisions, cross-installation isolation, storage lifecycle, native Rovo quality, comprehensive accessibility and independent scanner coverage remain open. The owner declined another reviewer account. Keep the missing evidence visible.
- Before any public source release review the full history, author identity, historic tenant references and rights. Removing a site identifier from current documentation does not remove it from Git history.
- Verify privacy handling, security contact, incident response, applicable terms and user data lifecycle before external installation. See [release guide](docs/RELEASE.md).

## Trust boundaries

The read-only agent has no Jira mutation or financial authority. Human review writes are separate global-page resolvers. Authorization is checked on every request. A locator, label, model response or UI selection never conveys permission. Logs contain fixed classifications, structural flags and opaque correlation IDs. Treat even pseudonymous correlations as restricted. KVS records contain account IDs. The historical approval, operational graph and prices are synthetic. More detail in the [threat model](threat-model.md).
