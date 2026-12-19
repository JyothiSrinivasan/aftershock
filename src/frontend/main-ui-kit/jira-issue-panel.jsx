import React, { useState } from 'react';
import ForgeReconciler, { Button, Heading, Image, Inline, Stack, Text, SectionMessage, useProductContext } from '@forge/react';
import { invoke, router } from '@forge/bridge';
import emblem from '../../../static/global-page/public/emblem.svg';
import { incidentMessage } from '../../incident-messages';

function Panel({ issueKey }) {
  const [result, setResult] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [navigationFailed, setNavigationFailed] = useState(false);
  const loading = result?.status === 'loading';
  async function run() {
    setExpanded(false);
    setNavigationFailed(false);
    setResult({ status: 'loading' });
    try {
      // No identity, site, issue key or mapping comes from this component.
      setResult(await invoke('analyzeIncident', {}));
    } catch {
      setResult({ status: 'unavailable' });
    }
  }
  return <Stack space="space.150">
    <Inline space="space.100" alignBlock="center">
      <Image src={emblem} alt="AFTER SHOCK" width="28px" height="28px" />
      <Heading size="small">Business impact · {issueKey}</Heading>
    </Inline>
    <Text>Jira issue · Synthetic Meridian dependencies. Real impact remains unknown.</Text>
    <Button appearance="primary" isDisabled={loading} onClick={run}>
      {loading ? 'Checking Jira access…' : 'Analyze business impact'}
    </Button>
    {!result && <Text>Check whether this issue maps to the NovaCloud London demonstration.</Text>}
    {result && !loading && (result.status === 'ready' && result.key === issueKey ? <>
      <Heading size="small">{result.applications.length} potentially exposed applications · {result.services.length} business services</Heading>
      <Text>{result.services.join(' · ')}</Text>
      {result.shared.length > 0 && <SectionMessage appearance="warning" title="Backup may also be affected">
        <Text>{result.shared.join(', ')} relies on the same London site for primary and standby service.</Text>
      </SectionMessage>}
      <Text>Next step · Confirm service health and an independent fallback with the owner before switching.</Text>
      <Button onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide evidence' : 'Show technical evidence'}</Button>
      {expanded && <Text>Jira {result.key} · Incident · aftershock-demo-novacloud-london maps to {result.target} in {result.version}. Active paths reach {result.applications.join(', ')}. Standby is checked separately. Recovery is unverified.</Text>}
      <Button onClick={() => router.navigate(result.path).catch(() => setNavigationFailed(true))}>Open full investigation</Button>
      {navigationFailed && <Text>Unable to open the investigation. Try again from Jira.</Text>}
    </> : <Text>{incidentMessage(result.status)}</Text>)}
  </Stack>;
}

function App() {
  // UI context controls display and resets stale state only. The resolver
  // independently obtains and validates the issue and user from Forge.
  const context = useProductContext();
  const issue = context?.extension?.issue;
  if (!context) return <Text>Loading Jira context…</Text>;
  if (!issue?.key) return <Text>Open this panel on a Jira issue.</Text>;
  return <Panel key={issue.id + ':' + issue.key} issueKey={issue.key} />;
}

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
