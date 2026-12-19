import api, { getAppContext, route } from '@forge/api';
import { analyze } from './incident';

// Forge supplies the installation and principal. The product call applies
// Jira browse and issue security rules again, including on a deep link.
export function incidentResolver(surface) {
  return async request => {
    try {
      return await analyze(surface, request, getAppContext(), id =>
        api.asUser().requestJira(route`/rest/api/3/issue/${id}?fields=issuetype,labels`));
    } catch {
      return { status: 'unavailable' };
    }
  };
}
