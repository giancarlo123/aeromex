/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ItineraryCanceledIropsViewComponent } from './itinerary-canceled-irops-view.component';

describe('ItineraryCanceledIropsViewComponent', () => {
  let component: ItineraryCanceledIropsViewComponent;
  let fixture: ComponentFixture<ItineraryCanceledIropsViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ItineraryCanceledIropsViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItineraryCanceledIropsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
