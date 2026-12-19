// Entirely fictional, versioned demonstration fixture. Capability ownership is
// context only; only explicit dependsOn edges participate in exposure traversal.
const nodes = [];
const edges = [];
const regions = ['NY', 'LDN', 'FRA', 'SG', 'SYD'];
const node = (id, type, name, metadata = {}) => nodes.push({ id, type, name, synthetic: true, regionIds: [], ...metadata });
const edge = (from, to, type = 'dependsOn', mode = 'active') => edges.push({ id: `${from}:${type}:${mode}:${to}`, from, to, type, mode });
node('ORG-MERIDIAN', 'organization', 'Meridian Global Financial Group', { regionIds: regions });
for (const [id, name] of [['BANK', 'Bank'], ['PAY', 'Pay'], ['INSURANCE', 'Insurance'], ['CAPITAL', 'Capital'], ['DIGITAL', 'Digital']]) {
  node(`DIV-${id}`, 'division', `Meridian ${name}`, { regionIds: regions });
  edge(`DIV-${id}`, 'ORG-MERIDIAN', 'ownedBy');
}
for (const [id, name, offering] of [
  ['NOVA', 'NovaCloud', 'Cloud infrastructure'], ['VERI', 'VeriCore', 'Identity verification and KYC'],
  ['SWIFT', 'SwiftBridge', 'Payment infrastructure'], ['DATA', 'DataSphere', 'Data storage'],
  ['SECURE', 'SecureLink', 'Authentication'], ['CLAIM', 'ClaimSync', 'Insurance processing'], ['FIN', 'FinAssist', 'AI financial services'],
]) node(`V-${id}`, 'vendor', name, { offering });
for (const [id, vendor, region] of [
  ['NC-NY-1', 'NOVA', 'NY'], ['NC-LDN-1', 'NOVA', 'LDN'], ['NC-FRA-1', 'NOVA', 'FRA'],
  ['NC-SG-1', 'NOVA', 'SG'], ['NC-SYD-1', 'NOVA', 'SYD'], ['DS-SYD-1', 'DATA', 'SYD'],
]) {
  node(id, 'infrastructure', id, { vendorId: `V-${vendor}`, regionIds: [region] });
  edge(id, `V-${vendor}`, 'ownedBy');
}
for (const [id, name, vendor, infra] of [
  ['NOVA-COMPUTE', 'NovaCloud compute', 'NOVA', 'NC-NY-1'], ['DATA-COMPUTE', 'DataSphere compute', 'DATA', 'DS-SYD-1'],
  ['DATA-STORAGE', 'DataSphere storage', 'DATA', 'NC-FRA-1'], ['NOVA-STORAGE', 'NovaCloud storage', 'NOVA', 'NC-SG-1'],
  ['VERI-KYC', 'VeriCore KYC', 'VERI', 'NC-FRA-1'], ['SECURE-KYC', 'SecureLink KYC', 'SECURE', 'NC-FRA-1'],
  ['SWIFT-SETTLEMENT', 'SwiftBridge settlement', 'SWIFT', 'NC-LDN-1'], ['DATA-SETTLEMENT', 'DataSphere settlement', 'DATA', 'NC-LDN-1'],
  ['CLAIM-CLAIMS', 'ClaimSync claims', 'CLAIM', 'DS-SYD-1'], ['FIN-CLAIMS', 'FinAssist claims', 'FIN', 'NC-SYD-1'],
  ['FIN-INFERENCE', 'FinAssist inference', 'FIN', 'NC-LDN-1'], ['NOVA-INFERENCE', 'NovaCloud inference', 'NOVA', 'NC-FRA-1'],
  ['SECURE-AUTH', 'SecureLink authentication', 'SECURE', 'NC-SG-1'], ['VERI-AUTH', 'VeriCore authentication', 'VERI', 'DS-SYD-1'],
]) {
  node(`CAP-${id}`, 'capability', name, { vendorId: `V-${vendor}`, regionIds: nodes.find((item) => item.id === infra).regionIds });
  edge(`CAP-${id}`, `V-${vendor}`, 'ownedBy');
  edge(`CAP-${id}`, infra);
}
const applications = [
  ['01', 'Retail Access', 'Retail account access', 'BANK', 'Retail platform owner', 'Confidential', ['NY', 'LDN'], 'NOVA-COMPUTE', 'DATA-COMPUTE', ['10', '11']],
  ['02', 'Corporate Treasury', 'Corporate cash positions', 'BANK', 'Treasury technology owner', 'Restricted', ['LDN', 'FRA'], 'DATA-STORAGE', 'NOVA-STORAGE', ['10', '12']],
  ['03', 'Client Onboarding', 'Customer due diligence', 'BANK', 'KYC operations owner', 'Restricted', ['SG', 'SYD'], 'VERI-KYC', 'SECURE-KYC', ['10']],
  ['04', 'Settlement Hub', 'Payment settlement coordination', 'PAY', 'Settlement owner', 'Restricted', ['NY', 'LDN', 'SG'], 'SWIFT-SETTLEMENT', 'DATA-SETTLEMENT', ['10', '12']],
  ['05', 'Merchant Gateway', 'Merchant payment availability', 'PAY', 'Merchant services owner', 'Restricted', ['FRA', 'SYD'], 'NOVA-COMPUTE', 'DATA-COMPUTE', ['04', '10']],
  ['06', 'Claims Workbench', 'Claims processing', 'INSURANCE', 'Claims technology owner', 'Restricted', ['LDN', 'SYD'], 'CLAIM-CLAIMS', 'FIN-CLAIMS', ['10', '12']],
  ['07', 'Policy Servicing', 'Insurance policy administration', 'INSURANCE', 'Policy platform owner', 'Confidential', ['FRA', 'SG'], 'DATA-STORAGE', 'NOVA-STORAGE', ['06', '10']],
  ['08', 'Wealth Portal', 'Investment customer access', 'CAPITAL', 'Wealth technology owner', 'Confidential', ['NY', 'SG'], 'NOVA-COMPUTE', 'DATA-COMPUTE', ['10', '12']],
  ['09', 'Portfolio Insight', 'Investment decision support', 'CAPITAL', 'Investment analytics owner', 'Restricted', ['LDN', 'FRA'], 'FIN-INFERENCE', 'NOVA-INFERENCE', ['12']],
  ['10', 'Identity Gateway', 'Shared user authentication', 'DIGITAL', 'Identity security owner', 'Restricted', regions, 'SECURE-AUTH', 'VERI-AUTH', []],
  ['11', 'Digital API Fabric', 'Digital banking API delivery', 'DIGITAL', 'API platform owner', 'Confidential', regions, 'NOVA-COMPUTE', 'DATA-COMPUTE', ['10']],
  ['12', 'Records Vault', 'Cross-division operational records', 'DIGITAL', 'Records custodian', 'Restricted', ['FRA', 'SG'], 'DATA-STORAGE', 'NOVA-STORAGE', ['10']],
];
for (const [suffix, name, service, division, owner, classification, regionIds, primary, backup, dependencies] of applications) {
  const id = `APP-${suffix}`;
  const metadata = { divisionId: `DIV-${division}`, owner, classification, criticality: 'critical', regionIds };
  node(id, 'application', name, { ...metadata, primaryId: `CAP-${primary}`, backupId: `CAP-${backup}` });
  node(`SVC-${suffix}`, 'service', service, metadata);
  edge(id, `DIV-${division}`, 'ownedBy');
  edge(`SVC-${suffix}`, `DIV-${division}`, 'ownedBy');
  edge(`SVC-${suffix}`, id);
  edge(id, `CAP-${primary}`);
  edge(id, `CAP-${backup}`, 'dependsOn', 'standby');
  dependencies.forEach((dependency) => edge(id, `APP-${dependency}`));
}
// Freeze source fixtures so reset and scenario work can never mutate the baseline.
function freeze(value) {
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); }
  return value;
}
export const ecosystem = freeze({ version: 'meridian-v1', synthetic: true, nodes, edges });
export const novaCloudIncident = freeze({ id: 'INC-NOVA-LDN-001', label: 'Synthetic NovaCloud London incident', targetId: 'NC-LDN-1', status: 'reported', synthetic: true });
