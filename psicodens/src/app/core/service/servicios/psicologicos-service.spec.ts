import { TestBed } from '@angular/core/testing';

import { PsicologicosService } from './psicologicos-service';

describe('PsicologicosService', () => {
  let service: PsicologicosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PsicologicosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
