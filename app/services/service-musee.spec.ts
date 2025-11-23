import { TestBed } from '@angular/core/testing';

import { ServiceMusee } from './service-musee';

describe('ServiceMusee', () => {
  let service: ServiceMusee;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceMusee);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
