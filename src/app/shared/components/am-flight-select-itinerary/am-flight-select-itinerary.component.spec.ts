import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmFlightSelectItineraryComponent } from './am-flight-select-itinerary.component';

describe('AmFlightSelectItineraryComponent', () => {
  let component: AmFlightSelectItineraryComponent;
  let fixture: ComponentFixture<AmFlightSelectItineraryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmFlightSelectItineraryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmFlightSelectItineraryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
