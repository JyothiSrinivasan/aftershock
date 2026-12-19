const messages = {
  context: 'Open AFTER SHOCK from a Jira issue on this installation.',
  denied: 'Issue unavailable or access denied. Check your Jira permissions.',
  invalid: 'This investigation link is invalid. Reopen it from the issue.',
  unsupported: 'This demonstration supports the Incident issue type only.',
  unmapped: 'No unique demo mapping. Use the single label aftershock-demo-novacloud-london on the designated demonstration incident.',
  unavailable: 'Jira information is unavailable. Check access and try again.',
};
export function incidentMessage(status) {
  return Object.hasOwn(messages, status) ? messages[status] : messages.unavailable;
}
