import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoComponents } from './pago-components';

describe('PagoComponents', () => {
  let component: PagoComponents;
  let fixture: ComponentFixture<PagoComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagoComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
