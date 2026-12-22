# Dependency closure · support request ready to send

**Subject** — Forge Bridge 7.5.1 and UI Kit 12.6.2 resolve vulnerable ProseMirror versions through Atlaskit

**To Atlassian developer support**

Our Jira-only Forge app uses native UI Kit, Custom UI and the native Rovo Bridge. On Node 24.24.0 and npm 11.21.3 both npm audit and npm audit --omit=dev report eight high entries arising from [GHSA-c8x8-7fp4-3x9w / CVE-2026-104847](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w). Four installed prosemirror-view copies are below the first fixed release, 1.42.3. Current Bridge alone still requires adf-schema 56.x. Current editor-prosemirror 9.1.0 pins 1.41.9. We have no app-authored rich text paste surface and found no ProseMirror module in the 171-module Custom UI build. That does not establish UI Kit or platform safety.

Please identify a supported Bridge, UI Kit and Atlaskit version combination that resolves every copy to a patched version, or the upstream fix ticket and expected release. Is a supported Bridge build available without the vulnerable ADF chain? Please confirm whether the affected paste handler is included in any hosted runtime delivery for these modules and advise on the applicable remediation process. We are holding external distribution and have applied no override or waiver.

Reproduce from the lock with `npm.cmd ci --legacy-peer-deps`, `npm.cmd ls prosemirror-view --all`, `npm.cmd explain prosemirror-view` and `npm.cmd audit --omit=dev`. Share only redacted outputs and the dependency paths below. Do not attach account information, credentials, site URLs or issue content.

## Exact installed graph

Names below omit @atlaskit/ except where another namespace is shown. The four physical leaves have multiple parents. npm ls can collapse shared parents.

| Copy under node_modules | Direct pin | All introducing branches |
|---|---|---|
| prosemirror-view | editor-prosemirror 8.0.3 → 1.41.5 | Both @forge/bridge 7.5.1 and @forge/react 12.6.2 depend on adf-schema 56.7.3 → editor 8.0.3 |
| @atlaskit/adf-schema-generator/node_modules/prosemirror-view | editor 9.1.0 → 1.41.9 | All schema paths below → adf-schema-generator 4.0.4 → editor 9.1.0 |
| @atlaskit/adf-utils/node_modules/prosemirror-view | editor 9.1.0 → 1.41.9 | @forge/react → adf-utils 20.9.88 → editor directly and via its adf-schema 57.8.2 |
| @atlaskit/forge-react-types/node_modules/prosemirror-view | editor 9.1.0 → 1.41.9 | @forge/react → forge-react-types 2.21.0 → its adf-schema 57.8.2 → editor |

Schema paths feeding the shared generator are the 56.7.3 branch and both nested 57.8.2 branches. @forge/react also depends on @forge/bridge so every Bridge path is reachable through React too. The dropcursor, history and state packages referenced by the editor packages also resolve their view dependency to the shared root 1.41.5. These edges do not add more physical copies.

## Local disposition

Registry checks found the installed Bridge and UI Kit current. Newer adf-utils 20.9.89, schema 57.8.3 and generator 4.0.5 still select the editor 9 line whose current 9.1.0 pins 1.41.9. An independent root leaf cannot replace nested exact constraints.

The retained UI Kit global-page starter is a rollback resource. Removing it or the connectivity greeting cannot remove an introducing package. The active panel uses UI Kit. The investigation requires Bridge for resolvers, navigation, theme and chat. React and React DOM render Custom UI. API, resolver and KVS support server identity, Jira access and decisions. Test/build tools are outside the relevant production chains.

[Custom UI is supported for issue panels](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-panel/). Even a full migration that also removed the rollback resource and @forge/react would leave Bridge's schema → editor 8 and schema → generator → editor 9 branches. The change would add regression risk without closing the advisory. Preserve the native panel. No support request was transmitted.
