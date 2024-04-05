import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectNewFlightComponent } from './select-new-flight.component';

describe('SelectNewFlightComponent', () => {
  let component: SelectNewFlightComponent;
  let fixture: ComponentFixture<SelectNewFlightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectNewFlightComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectNewFlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
