import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitaComponents } from './cita-components';

describe('CitaComponents', () => {
  let component: CitaComponents;
  let fixture: ComponentFixture<CitaComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitaComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitaComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
