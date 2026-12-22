# M8 release evidence · 21 December 2026

**Owner-reported M8 development 4.2.0. External release HOLD.** Existing private source baseline `59a721bde9c4e59eae89f523fadb6a09fe0d0865`, annotated tag `m7-dev-4.1.0`. The tag identifies the local checkpoint. No byte-for-byte comparison with a hosted Forge deployment was performed.

| Check | Observed evidence | Boundary |
|---|---|---|
| M7 before edits | 299/299 tests in 18 files, lint, production build, artifact checks, Forge lint and staged diff passed | Local |
| M8 focused | 67/67 across incident, Rovo compatibility and investigation suites | Controlled Jira and Forge responses, component tests |
| M8 full workflow | 302/302 in 18 files, ESLint, Vite and artifact checks passed | Node 24.24.0, Vitest 5.1.2. Focused tests included |
| Independent model checks | M4 four totals, SLA boundary, component sums, excluded volume, selective path, graph changes and baseline preservation | Synthetic |
| Rovo boundary artifact | 29 mocked action and 14 deterministic rows passed, none failed or inconclusive. Six live groups untested | Regenerate ignored security-audit-artifacts/m5.json with full verify. No live model rate |
| Portability | PAYOPS-136 on different site and installation, FINOPS-274 in agent input, refusal of a foreign locator and empty-store review | Mocked. No real fresh installation |
| Chrome | 1440 × 1000 and 400 × 785. Both light and dark. Tab focus and Enter on DataSphere, four costs, Trust drift, Recovery blocked, lens return, reset and no page overflow | Actual local standalone browser. Theme attribute set in Chrome. No hosted sync or formal accessibility certification |
| Owner observations | M4 functional acceptance, M5 agent integration and M6 Trust history, fingerprint, creator restriction, Finance and native response regressions | Prior development observations. M7 4.1.0 and M8 4.2.0 reported deployed. One completed Jira subtask with blocked recovery is the reference case, never a fixed UI value |
| Hosted M8 | Jira theme, actual agent output, cross-site access, current-user enforcement, independent decisions, revocation, concurrency and persistence | Not verified. The owner declined a second reviewer. Never turn the requester into their own reviewer |

## Build and dependency checks

Use the [root commands](../README.md#local-development). The artifact validator checks identity, runtime, resource shape, local asset references, scope allowlist, one GET action, declared inputs and agent guardrail wording. LF checkout rules cover HTML, SVG and text. PNG files remain binary.

Eight output files matched byte-for-byte in a separate directory with LF-normalized source and a copy of the same installed dependency layout. SHA-256 of the sorted Windows relative filename/content-hash pairs encoded as compact JSON was `e1db4866e75406fd55922b0d1bb6d9cb82aa7c42ce77610db99e95e55107d0ba`. A trial resolving dependencies from the parent directory changed JS chunk names, references and HTML. The JS matched after normalizing chunk references. This is a local repeat build, not independent clean-install or hosted reproducibility.

Both full and production-only npm audits exited 1 with eight high entries, zero critical. [The ProseMirror advisory](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w) affects HTML paste before 1.42.3. Four leaf copies occur under the following runtime dependencies.

- @forge/bridge 7.5.1 → @atlaskit/adf-schema 56.7.3 → editor-prosemirror 8.0.3 → prosemirror-view 1.41.5. Its adf-schema-generator path also pulls editor-prosemirror 9.1.0 → 1.41.9.
- @forge/react 12.6.2 → adf-utils or forge-react-types → adf-schema on the types branch → editor-prosemirror 9.1.0 → 1.41.9.

Registry checks found the installed Forge packages and editor-prosemirror 9.1.0 current. The latter still pins 1.41.9. A newer leaf exists but adding a root copy would leave the vulnerable nested pins. Await supported upstream changes, retest all nested versions with npm ls and audit, then exercise the native panel, bridge, build and hosted app. No overrides. No editor or ProseMirror module appeared among 171 production Custom UI modules. This narrows observed reachability only. Hosted UI Kit, tooling and future routes remain unproven.

React 18.3.1 conflicts with older React 16 peer declarations from react-scrolllock 5.0.1 and @atlaskit/analytics-next-stable-react-context 1.0.1. Legacy peer resolution does not repair those contracts. Bridge brings iframe-resizer 4.4.5. Its postinstall script prints a v5 notice. Keep lifecycle review open and await compatible upstream replacements.

## Static review and release hygiene

Local source review and bounded pattern checks covered tracked and untracked files, all four reachable commit snapshots and messages, and eight production files. Checked token formats, private keys, credential assignments, site and account traces, sensitive filenames, unsafe DOM and execution APIs, browser storage, application-principal fallback, remote fetch and fixed tenant or issue references. No confirmed credential in scope. An authorization explanation string and synthetic test data triggered manual review. Git identity metadata and private site references in prior documentation require privacy review before publication. The current documentation removes the private site. No history rewrite.

FSRT, OpenGrep, Semgrep and Gitleaks were unavailable. Built-in checks, manual review and patterns cannot replace those tools. Independent scans, complete accessibility coverage, hosted M8 verification, decision retention/privacy review and the high severity advisory remain release gates. No claim of certification.
