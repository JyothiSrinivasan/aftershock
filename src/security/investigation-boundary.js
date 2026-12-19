// No sensitive resolver is registered in Milestone 2. A trusted actor, verified
// installation scope and role policy are prerequisites, not frontend assertions.
// This fail-closed seam deliberately exposes no handler through the manifest.
export function unavailableInvestigationOperation() {
  throw new Error('Investigation service unavailable.');
}
