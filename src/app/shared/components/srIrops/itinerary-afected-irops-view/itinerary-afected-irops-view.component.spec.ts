/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ItineraryAfectedIropsViewComponent } from './itinerary-afected-irops-view.component';

describe('ItineraryAfectedIropsViewComponent', () => {
  let component: ItineraryAfectedIropsViewComponent;
  let fixture: ComponentFixture<ItineraryAfectedIropsViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ItineraryAfectedIropsViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItineraryAfectedIropsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
