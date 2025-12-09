import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiciosOdontologicosComponents } from './servicios-odontologicos-components';

describe('ServiciosOdontologicosComponents', () => {
  let component: ServiciosOdontologicosComponents;
  let fixture: ComponentFixture<ServiciosOdontologicosComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiciosOdontologicosComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiciosOdontologicosComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
