import { TestBed } from '@angular/core/testing';

import { OdontologicosService } from './odontologicos-service';

describe('OdontologicosService', () => {
  let service: OdontologicosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OdontologicosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
