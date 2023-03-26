import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmSelectPassengerComponent } from './am-select-passenger.component';

describe('AmSelectPassengerComponent', () => {
  let component: AmSelectPassengerComponent;
  let fixture: ComponentFixture<AmSelectPassengerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmSelectPassengerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmSelectPassengerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
