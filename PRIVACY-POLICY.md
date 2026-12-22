# AFTER SHOCK Privacy Policy

**Review draft · 22 December 2026 · Jira Cloud evaluation prototype**

AFTER SHOCK models a fictional financial incident. **Jira users and their decisions can still be identifiable.** Use a dedicated test site with fictional issues. Do not enter customer records, payment details, credentials or confidential incident information in Jira or Rovo for this exercise.

The AFTER SHOCK operator is responsible for the privacy, security and integrity of end-user data processed by the app. Atlassian provides Jira, Forge and Rovo. Using those services does not transfer the operator’s responsibility to Atlassian.

**Operator and private contact** — The operator’s legal identity and monitored privacy and security contact have yet to be confirmed. This draft is not in effect. Do not install for external evaluation until those details and the storage countries below are supplied.

## What the app uses and why

| Source | Information and purpose |
|---|---|
| Forge | Account ID, site, installation and request context help identify the caller, check access and separate installations. |
| Jira | The app reads issue identifiers, work type and labels to match an accessible Incident to the fictional scenario. It uses the creator’s account ID and the caller’s project permission to check reviewer independence. It counts visible subtasks and their completion status for the recovery view. Jira may return additional fields within creator or subtask objects. |
| Your selections | The app uses the selected scenario and response to show modeled dependencies, estimates and decision requirements. The bank, providers, transaction values and prior example approval are fictional. |
| Human review | A successful settlement review links the issue creator and reviewer to a decision so the app can check whether it applies to the current scenario and show the outcome. The creator can be recorded even if they never open AFTER SHOCK. |

The app requests `read:jira-work` for Jira reads as the current user and `storage:app` for Forge-hosted app storage. It does not write Jira issues or retrieve Confluence content.

## Decision records and access

The app stores settlement records in the Forge Key-Value Store (KVS) for the installation. Each record includes the requester’s and reviewer’s Atlassian account IDs, an issue reference, original and current modeled context, the decision, time, permission name and integrity checksums. The IDs are stored directly. Checksums do not anonymize them.

Opening the investigation alone does not create a settlement decision. Users who pass the Jira and app checks may see the review outcome and time. The review view omits the stored account IDs. The prototype also defines a recovery approval record with account IDs, time, observations and decision references. No live operational evidence source is connected to enable that approval.

## Rovo, logs and sharing

If you use AFTER SHOCK Investigator, Atlassian’s native Rovo service processes your question and may receive the issue key and scenario selections. The agent’s read-only action checks Jira access and can return the verified key, modeled evidence, check time and a request reference. The app does not maintain a separate chat archive. A later access denial does not remove information already shown in chat. Check your organization’s Rovo settings before use.

App diagnostics can include event categories, structural checks and request references that may link related activity. The app does not intentionally log raw prompts, Jira responses or credentials. Authorized maintainers may access diagnostics through Forge. Atlassian manages its own service logs and chat handling.

The app uses Atlassian services and declares no external network destinations. It has no bank connection or external AI endpoint configured by the app developer. This does not describe every service provider used by Atlassian. See [Atlassian’s privacy policy](https://www.atlassian.com/legal/privacy-policy).

## Storage locations and retention

**Storage countries remain unconfirmed.** The operator must identify the applicable countries for the intended installation, including Forge storage, diagnostics and relevant Rovo processing, before issuing this policy. No specific residency is promised.

The app creates decision records without an expiry date. It has no automatic purge, account-level erasure or correction workflow, or periodic personal data reporting to Atlassian. Records may persist throughout the installation. Jira changes do not automatically remove stored decisions.

Atlassian currently documents a [28-day retention period for Forge-hosted storage after uninstall](https://developer.atlassian.com/platform/forge/storage-reference/). Uninstalling does not immediately erase data. Reinstallation does not automatically restore records. That period does not set retention for Jira, Rovo conversations, logs or copies held separately by a site administrator.

## Questions and requests

For an existing private exercise, contact your Jira site administrator privately to identify the operator and raise an access, correction, deletion or other privacy request. Provide the app name and a brief description. Do not post account IDs, issue contents or decision records publicly. There is no in-app request tool. This draft makes no promise of a completed deletion or response time and does not limit your legal rights.
