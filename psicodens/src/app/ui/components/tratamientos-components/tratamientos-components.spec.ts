import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TratamientosComponents } from './tratamientos-components';

describe('TratamientosComponents', () => {
  let component: TratamientosComponents;
  let fixture: ComponentFixture<TratamientosComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TratamientosComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TratamientosComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
