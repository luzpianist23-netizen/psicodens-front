import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiciosPsicologicosComponents } from './servicios-psicologicos-components';

describe('ServiciosPsicologicosComponents', () => {
  let component: ServiciosPsicologicosComponents;
  let fixture: ComponentFixture<ServiciosPsicologicosComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiciosPsicologicosComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiciosPsicologicosComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
