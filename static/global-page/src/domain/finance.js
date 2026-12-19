// Synthetic USD cents only. No browser or Jira text is accepted as a rate.
function requireValid(condition) {
  if (!condition) throw new Error('Invalid financial assumptions.');
}
function integer(value, limit = 1_000_000_000_000) {
  requireValid(Number.isSafeInteger(value) && value >= 0 && value <= limit);
  return BigInt(value);
}
function exact(value, keys) {
  requireValid(value && Object.getPrototypeOf(value) === Object.prototype &&
    Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key)));
}

// Round each service once per category. Never multiply the rounded hourly display.
const halfUp = (n, d) => (n + d / 2n) / d;

export function estimate(input) {
  exact(input, ['minutes', 'services', 'responseHours', 'hourlyLabor', 'fixed', 'graceMinutes', 'penalty', 'cap']);
  const minutes = integer(input.minutes, 1440);
  const services = input.services;
  requireValid(Array.isArray(services) && services.length > 0 && services.length <= 24);
  const seen = new Set();
  let hourly = 0n;
  let revenue = 0n;
  let disrupted = 0n;
  for (const service of services) {
    exact(service, ['id', 'revenueRate', 'lossBps', 'transactionRate']);
    requireValid(typeof service.id === 'string' && /^SVC-[0-9]{2}$/.test(service.id) && !seen.has(service.id));
    seen.add(service.id);
    const weighted = integer(service.revenueRate) * integer(service.lossBps, 10000);
    hourly += halfUp(weighted, 10000n);
    revenue += halfUp(weighted * minutes, 600000n);
    disrupted += halfUp(integer(service.transactionRate) * minutes, 60n);
  }
  // One response team and one contract for the incident, regardless of path count.
  const recovery = integer(input.responseHours, 24) * integer(input.hourlyLabor) + integer(input.fixed);
  const grace = integer(input.graceMinutes, 1440);
  const penalty = integer(input.penalty);
  const cap = integer(input.cap);
  const sla = minutes > grace ? (penalty < cap ? penalty : cap) : 0n;
  const total = revenue + recovery + sla;
  return Object.fromEntries(Object.entries({ hourly, revenue, recovery, sla, total, disrupted })
    .map(([key, value]) => [key, value.toString()]));
}
