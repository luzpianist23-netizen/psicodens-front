import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfesionalComponents } from './profesional-components';

describe('ProfesionalComponents', () => {
  let component: ProfesionalComponents;
  let fixture: ComponentFixture<ProfesionalComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfesionalComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfesionalComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
