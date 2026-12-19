import { incidentResolver } from '../jira-read';
import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Preserve the starter response without logging user or issue context.
resolver.define('getText', () => {
  return 'Hello, world!';
});

resolver.define('analyzeIncident', incidentResolver('jira-issue-panel'));

export const handler = resolver.getDefinitions();
