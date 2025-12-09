import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionistaComponents } from './recepcionista-components';

describe('RecepcionistaComponents', () => {
  let component: RecepcionistaComponents;
  let fixture: ComponentFixture<RecepcionistaComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionistaComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionistaComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
