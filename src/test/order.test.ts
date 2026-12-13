import { describe, expect, it } from 'vitest';
import { orderTotal, packages } from '../lib/order';
describe('Prețurile comenzii existente', () => {
  it('păstrează prețurile pachetelor de pe site', () => { expect(packages.map(p => p.price)).toEqual([45, 69, 79]); });
  it('adaugă 19 lei pentru fiecare frate sau soră', () => { expect(orderTotal(69, 1)).toBe(88); expect(orderTotal(69, 2)).toBe(107); });
  it('limitează comanda la trei copii', () => { expect(orderTotal(69, 3)).toBe(107); expect(orderTotal(69, -1)).toBe(69); });
});
