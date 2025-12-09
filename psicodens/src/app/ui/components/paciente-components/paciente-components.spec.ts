import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacienteComponents } from './paciente-components';

describe('PacienteComponents', () => {
  let component: PacienteComponents;
  let fixture: ComponentFixture<PacienteComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacienteComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacienteComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
