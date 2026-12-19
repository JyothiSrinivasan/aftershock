import { describe, expect, it } from 'vitest';
import { estimate } from '../static/global-page/src/domain/finance';
import { simulate } from '../static/global-page/src/domain/realities';
import { ecosystem } from '../static/global-page/src/domain/ecosystem';

const service = { id: 'SVC-01', revenueRate: 10000, lossBps: 5000, transactionRate: 500000 };
const input = { minutes: 90, services: [service], responseHours: 2, hourlyLabor: 1000,
  fixed: 500, graceMinutes: 60, penalty: 10000, cap: 8000 };

describe('USD cents and contractual assumptions', () => {
  it('caps the single penalty and excludes payment principal from cost', () => {
    expect(estimate(input)).toEqual({ hourly: '5000', revenue: '7500', recovery: '2500',
      sla: '8000', total: '18000', disrupted: '750000' });
    expect(estimate({ ...input, services: [{ ...service, transactionRate: 0 }] }).total).toBe('18000');
  });
  it('keeps incurred response expenses at zero downtime and does not charge at the threshold', () => {
    expect(estimate({ ...input, minutes: 0 })).toMatchObject({ revenue: '0', disrupted: '0', sla: '0', total: '2500' });
    expect(estimate({ ...input, minutes: 60 }).sla).toBe('0');
    expect(estimate({ ...input, minutes: 61, penalty: 1 }).sla).toBe('1');
  });
  it('rounds half a cent up without compounding hourly rounding', () => {
    const services = [{ ...service, revenueRate: 1, transactionRate: 1 }];
    expect(estimate({ ...input, services, minutes: 30 })).toMatchObject({ hourly: '1', revenue: '0', disrupted: '1' });
    expect(estimate({ ...input, services, minutes: 60 }).revenue).toBe('1');
  });
  it('charges shared recovery and contract only once and rejects repeated services', () => {
    expect(estimate({ ...input, services: [service, { ...service, id: 'SVC-02' }] }).total).toBe('25500');
    expect(() => estimate({ ...input, services: [service, service] })).toThrow();
  });
  it.each([NaN, Infinity, -1, 1441, 1.1, '30', null, undefined])('rejects invalid minutes %s', minutes => {
    expect(() => estimate({ ...input, minutes })).toThrow();
  });
  it.each([{ fixed: -1 }, { hourlyLabor: 1e13 }, { responseHours: 25 }, { penalty: NaN },
    { services: [] }, { services: [{ ...service, lossBps: 10001 }] }, { services: [{ ...service, revenueRate: -1 }] },
    { services: [{ ...service, transactionRate: Infinity }] }, { currency: 'EUR' }])('rejects invalid assumptions %#', patch => {
    expect(() => estimate({ ...input, ...patch })).toThrow();
  });
  it('requires every input and handles maximum rates without floating point multiplication', () => {
    for (const key of Object.keys(input)) {
      const partial = { ...input };
      delete partial[key];
      expect(() => estimate(partial)).toThrow();
    }
    expect(estimate({ ...input, services: [{ ...service, revenueRate: 1e12, lossBps: 9999 }], minutes: 1440 }).revenue)
      .toBe('23997600000000');
  });
});

describe('Parallel Realities', () => {
  it('retraces all four responses without rewriting history or treating standby as active', () => {
    const before = JSON.stringify(ecosystem);
    const { scenarios, history, shared } = simulate();
    const [monitor, full, selective, standby] = scenarios;
    expect(monitor.residual).toEqual(history);
    expect(monitor.residual).not.toBe(history);
    expect(history.services).toHaveLength(3);
    expect(history.applications.map(item => item.id)).not.toContain('APP-06');
    expect(full.residual).toEqual({ applications: [], services: [] });
    expect(selective.residual.services.map(item => item.id)).toEqual(['SVC-09']);
    expect(standby.blocked).toBe(true);
    expect(standby.residual).toEqual(history);
    expect(standby.residual).not.toBe(history);
    expect(shared[0]).toMatchObject({ name: 'Settlement Hub', id: 'NC-LDN-1',
      primaryPath: ['APP-04', 'CAP-SWIFT-SETTLEMENT', 'NC-LDN-1'],
      backupPath: ['APP-04', 'CAP-DATA-SETTLEMENT', 'NC-LDN-1'] });
    expect(scenarios.map(item => item.cost.total)).toEqual(['11300000', '22000000', '7250000', '15500000']);
    expect(JSON.stringify(ecosystem)).toBe(before);
  });
  it('discovers an alternative dependency after isolation without duplicating cost', () => {
    const edge = { id: 'ALT', from: 'APP-05', to: 'APP-09', mode: 'active', type: 'dependsOn' };
    const result = simulate({ ...ecosystem, edges: [...ecosystem.edges, edge] });
    expect(result.scenarios[2].residual.services.find(item => item.id === 'SVC-05').path)
      .toEqual(['SVC-05', 'APP-05', 'APP-09', 'CAP-FIN-INFERENCE', 'NC-LDN-1']);
    expect(result.scenarios[2].cost.total).toBe('7250000');
  });
  it('withholds findings on incomplete standby coverage or missing pricing', () => {
    expect(simulate({ ...ecosystem, edges: ecosystem.edges.filter(edge => edge.from !== 'CAP-DATA-SETTLEMENT') })).toBeNull();
    const extra = { id: 'NEW', from: 'APP-06', to: 'APP-04', mode: 'active', type: 'dependsOn' };
    expect(simulate({ ...ecosystem, edges: [...ecosystem.edges, extra] })).toBeNull();
  });
});
