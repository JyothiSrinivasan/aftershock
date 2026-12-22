# Privacy and storage lifecycle · technical disclosure for review

This is a prototype inventory, not a legal agreement or a promise of service. Use a private synthetic test site. Fictional service and financial values do not make Jira identities, issue references, logs or voice recordings anonymous.

| Boundary | Data and purpose | Lifetime and access |
|---|---|---|
| Jira and Forge request | Current user, installation and site context, issue ID/key, type, labels, creator, project permission and visible child progress as needed | Checked as the caller, with no app-principal fallback. UI projections omit account IDs. Source issues remain under Jira administration. |
| Native Rovo | User question, key and public selection hints. Bounded action result includes the verified key, synthetic evidence and correlation | Atlassian handles chat. No transcript archive in the app. Do not put sensitive content in prompts. Prior chat cannot be revoked by a subsequent denial. |
| Forge logs | Controlled event labels, structural checks, opaque request correlations | Restrict access to authorized maintainers. Review platform retention and any exports. No raw prompt, request or Jira body intentionally logged. |
| Forge KVS | Settlement review stores original and current context, issue binding, requester and reviewer account IDs, decision, time and checksum. Recovery records can contain account IDs and observations if a valid positive path exists | Installation-scoped, create-only under settlement-v1 and recovery-v1 prefixes. No application TTL, erasure job or reporting process. Historical synthetic approval is not a real user's decision. |
| Local engineering and video | Git author identity, private historic site references, test artifacts, screened captures, owner's recorded voice and renders | Separate private workspace. Approved synthetic screenshots alone are intended for project documentation. Exclude raw materials, outputs and local reports. Remove unneeded copies only after owner review. |

No declared external egress, credentials collection, bank integration, infrastructure control or Confluence retrieval. There is no guarantee that a hosted site contains no personal data simply because independent approval has not been observed.

## Before public sharing

1. Assign an accountable owner and monitored reporting contact. Document purposes, applicable terms, lawful basis, subprocessors, access, residency and justified retention. Review account-ID handling under the [Forge privacy guidelines](https://developer.atlassian.com/platform/forge/user-privacy-guidelines/). Do not assume an exemption based on where IDs are stored.
2. Resolve the reporting, erasure and refresh obligations for these records. If required, implement and test reporting at the platform cadence, tenant-scoped identification of affected records, unknown/deleted-account handling and verified erasure or refresh. Reconcile changes with historical evidence integrity by failing closed and requiring reassessment. Do not silently alter approvals. This lifecycle work is not implemented or authorized in this closure pass.
3. For a request, verify the requester and installation privately, record minimal case metadata, restrict further processing, involve the privacy owner and follow applicable reporting deadlines. Verify completion across relevant stores, logs and exports before confirming an outcome. Never send a raw decision payload to an unverified contact.
4. [Forge hosted storage](https://developer.atlassian.com/platform/forge/storage-reference/) currently retains app data for 28 days following uninstall. Reinstallation does not automatically restore that data. Eligible recovery requests must be submitted within 21 days with required customer authorization. Do not rely on uninstall as an immediate erasure method or guaranteed backup.
5. Owner must approve actual privacy and support documents. Existing private maintainer contact instructions are suitable only for a closed exercise. Do not publish placeholders, invented contact details or legal assurances.

## Minimal safe source publication procedure

Keep the existing repository private. Ordinary Git author and committer name/email are attribution metadata, not credentials. One distinct identity was observed. Historical documentation contains a private tenant reference and should not be exposed by changing repository visibility. Git history is unchanged. No credential rotation is indicated solely by attribution or a tenant name.

After separate authorization for publication, prefer a **new source-only export** of reviewed files from an explicitly approved release snapshot without any .git, historical commits, ignored files, local paths, recordings, audit artifacts, environment files or build output. Use the approved LF attributes and lockfile. Avoid exporting the current HEAD by itself while M8 is unstaged. Verify permitted notices, rights in the emblem, screenshot contents and chosen author email. Scan the exact export and re-run the build, tests and audits before separate owner sign-off. Do not reuse the private remote or push tags. No public source repository was required by the reviewed public event rules.
