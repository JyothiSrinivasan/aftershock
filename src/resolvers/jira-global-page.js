import { incidentResolver } from '../jira-read';
import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Connectivity-only endpoint: no user data or product APIs are accessed.
// Do not log resolver requests; they can contain identity and sensitive context.
resolver.define('getText', () => {
  return 'Hello, world!';
});

resolver.define('analyzeIncident', incidentResolver('jira-global-page'));

export const handler = resolver.getDefinitions();
