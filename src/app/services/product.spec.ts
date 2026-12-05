import { TestBed } from '@angular/core/testing';
import { ProductService } from './product';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ProductService);
  });

  it('finds the cheapest store', () => {
    expect(service.best(service.getProduct('iphone-16')!).store).toBe('Flipkart');
  });

  it('gives a verdict score between 0 and 100', () => {
    for (const p of service.products) {
      const v = service.verdict(p);
      expect(v.score).toBeGreaterThanOrEqual(0);
      expect(v.score).toBeLessThanOrEqual(100);
    }
  });

  it('limits compare list to 3 products', () => {
    ['iphone-16', 'galaxy-s24', 'macbook-air-m3', 'hp-victus-15'].forEach((id) => service.toggleCompare(id));
    expect(service.compareIds().length).toBe(3);
  });

  it('saves price alerts', () => {
    service.setAlert('iphone-16', 65000);
    expect(JSON.parse(localStorage.getItem('bybAlerts')!)[0].target).toBe(65000);
  });
});
