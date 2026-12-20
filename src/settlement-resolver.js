import api, { getAppContext, route } from '@forge/api';
import { kvs } from '@forge/kvs';
import { reviewRecovery } from './recovery';
import { reviewSettlement } from './settlement';

// Registered only on the global page. Forge supplies the current principal.
// The Jira issue creator is the requester under the synthetic local policy.
export const settlementResolver = request => resolve(request, false);
export const recoveryResolver = request => resolve(request, true);

async function resolve(request, recovery) {
  try {
    const evaluate = recovery ? reviewRecovery : reviewSettlement;
    return await evaluate(request, getAppContext(), {
      issue: id => recovery
        ? api.asUser().requestJira(route`/rest/api/3/issue/${id}?fields=issuetype,labels,creator,subtasks`)
        : api.asUser().requestJira(route`/rest/api/3/issue/${id}?fields=issuetype,labels,creator`),
      permission: async id => {
        const response = await api.asUser().requestJira(
          route`/rest/api/3/mypermissions?issueId=${id}&permissions=ADMINISTER_PROJECTS`);
        if (response.status !== 200) return false;
        return (await response.json())?.permissions?.ADMINISTER_PROJECTS?.havePermission === true;
      },
      get: key => kvs.get(key),
      create: (key, record) => kvs.set(key, record, { keyPolicy: 'FAIL_IF_EXISTS' }),
    });
  } catch {
    return { status: 'unavailable', canProgress: false };
  }
}
