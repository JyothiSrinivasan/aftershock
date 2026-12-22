# Owner release runbook

**HOLD.** No production deployment, sharing, listing, account creation, legal acceptance or submission was performed. Commands below are for later authorized use. Do not register another app.

## Distribution order

1. Resolve [security gates](../SECURITY.md), review the actual source and release evidence, confirm ownership, consent and release authorization. Check timing against [the event matrix](MATRIX.md). Keep source private.
2. From this existing Forge root, use Node 24.24.x with npm 11. Use the lockfile on a clean checkout. Verify the app ID below, scope list, authenticated owner and environments. Re-run local checks. The audit currently exits nonzero. Do not run onward as an unattended script.

```powershell
pwd
git status --short
npm.cmd ci --legacy-peer-deps
npm.cmd run verify
npm.cmd audit
npm.cmd audit --omit=dev
git diff --check
forge.cmd lint
forge.cmd install list --non-interactive
```

3. Development 4.2.0 is owner-reported deployed. Do not redeploy it for these local documentation and video files. Check the displayed version and existing installation. Stop on any unexpected approval or upgrade requirement. Exercise [the judge guide](JUDGES.md) and hosted theme and Rovo cases. M8 adds no scope.
4. Only after a separate production release decision run `forge.cmd deploy --non-interactive --environment production`. Do not bypass validation or approve unexpected major-version changes. Production storage is separate from development. Record version, commit, artifact inventory and consent. Reverting requires reviewed source and a new deployment. A Git tag cannot undo KVS writes, installation consent or public distribution.
5. In the [Developer Console](https://developer.atlassian.com/console/myapps/) choose AFTER SHOCK. Open Distribution → Distribution controls → Edit. Only after sharing authorization choose **Sharing** for external admins, supply accurate app details, select Jira only and save. Copy the generated installation link. Anyone with access to that link can seek installation. Organization-only sharing excludes outside judges.
6. Have an authorized site admin verify the link on an eligible fresh Jira test site if available. Confirm consent, blank KVS, panel, global page, mapping, native agent and safe negative cases. No second reviewer is needed for the blocked tour. No such installation has been tested here. Do not regenerate the link, restrict sharing or submit the app for listing during judging. Follow [Forge distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/).

## Marketplace decision

The [event rules](https://codegeist2026.devpost.com/rules) accept a listing or review ticket for the optional prize. Forge states that submitting for listing or adding licensing prevents link distribution for the same app. Protect the mandatory link. Skip this bonus unless Atlassian and the organizer confirm a compliant path that preserves judge access. No separate app, ticket or license was created.

[Free Forge listings](https://developer.atlassian.com/platform/marketplace/listing-forge-apps/) are possible in principle for this Jira-only model. Keep commercial licensing off. Free listing does not guarantee free usage or approval. After judging, if independently authorized, confirm [Developer Space publication](https://developer.atlassian.com/platform/forge/developer-space/publish-developer-space/), partner identity and verification, right to distribute, current approvals, support contact and Marketplace Partner Agreement. Publication can expose contact details. The owner must accept applicable terms personally. Select the production shared app in the published space, provide scope justification, remote disclosures, branding, security and privacy responses, testing instructions, pricing and legal URLs. Address review requests before claiming availability.

## Draft listing

**AFTER SHOCK — Financial cyber resilience**

*Trace shared cloud risk, compare financial responses and review settlement decisions from Jira.*

An incident lead can identify the payment and investment services connected to a reported provider issue, compare four synthetic USD outcomes and inspect authorization history. A native Rovo Investigator explains current-user evidence. Human decision controls and recovery checks keep missing evidence visible. The included Meridian exercise uses fictional operational data. No money or infrastructure moves.

**Highlights and capture checklist** — follow [Marketplace listing principles](https://developer.atlassian.com/platform/marketplace/marketplace-app-listing-principles/). Prepare three genuine 1840 × 900 primary captures with matching alt text and captions. Check current form dimensions for the approved logo and banner. Do not substitute local captures for Jira screens.

| Highlight | Capture and caption |
|---|---|
| Find the shared site | Jira-linked constellation with standby selected. SwiftBridge and DataSphere both depend on one London site. |
| Compare cost and residual risk | Finance with selective isolation and excluded volume. The lowest estimate leaves investment decision support linked. |
| Recheck authority | Trust with original approval, new shared-site risk and creator restriction. No independent decision is implied. |

Also capture the panel, native Rovo sidebar, Recovery with one real completed subtask and one hosted light/dark pair. Remove private site details, users, tabs and unrelated issues. Verify usage rights.

## Privacy and support worksheet · factual draft only

- Jira Cloud only. `read:jira-work` for current-user access to issue type, labels, identifiers, creator, subtask progress and project permission checks. `storage:app` for installation-scoped Forge KVS decisions. No declared external egress, external analytics, banking APIs or Confluence reads.
- The UI sends a Jira key, fixed question and public selection hints to native Rovo. The read action returns a verified key, check time, correlation ID and synthetic projection. Atlassian controls chat processing and history. App logs use fixed event categories, bounded structural diagnostics and generated correlations. No intentional raw prompt, credential or incident-body logging.
- KVS may hold requester/reviewer account IDs, issue references, timestamps, fingerprints, context, decision and evidence. The app has no implemented account erasure/reporting workflow or automatic decision expiry/deletion schedule. Do not promise residency, retention, backup or deletion behavior. Assess current [Forge privacy guidance](https://developer.atlassian.com/platform/forge/user-privacy-guidelines/) and required reporting/erasure, residency, subprocessors, breach response and legal basis.
- Owner must supply verified publisher identity, support URL, monitored security email with AMS access, support hours and response policy, privacy policy, applicable end-user terms and any required DPA. Review the [security requirements](https://developer.atlassian.com/platform/marketplace/security-requirements/), vulnerability deadlines and ECOHELP incident reporting. No contractual commitment is made here.

## Final closure priorities · development 4.2.0

- **Mandatory competition access.** Preserve Apps for Specialized Industries (Financial Services) and Best Agents (Rovo). Check eligibility, terms, credits and permissions. Supply a working external installation link with configuration steps, public English YouTube demo, description, Forge explanation, category, agent bonus write-up and all required Devpost fields before the [deadline](MATRIX.md). Verify receipt. A public repository or Marketplace listing is not a substitute.
- **Material hold.** A supported fix for the [high dependency finding](ATLASSIAN-SUPPORT.md) is outstanding. Resolve applicable account-data obligations, the monitored contact, terms and release risks before distribution. Do not submit for Marketplace listing or enable commercial licensing. This is the project's release hold, separate from the public competition checklist.
- **Production assurance.** Single-user demonstration is intentional. Record independent live authorization, decision persistence and concurrency, revocation, tenant isolation, native answer evaluation, lifecycle handling, independent scanning and accessibility as open. No second reviewer account is requested. Do not represent simulated results as assurance.
- **Source publication.** Keep private. Follow the [source-only export procedure](PRIVACY.md) if separately authorized. Confirm third-party notices and rights in the approved artwork and footage. Private recording materials and support correspondence remain local.
