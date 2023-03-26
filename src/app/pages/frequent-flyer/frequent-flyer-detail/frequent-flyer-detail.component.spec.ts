import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrequentFlyerDetailComponent } from './frequent-flyer-detail.component';

describe('FrequentFlyerDetailComponent', () => {
  let component: FrequentFlyerDetailComponent;
  let fixture: ComponentFixture<FrequentFlyerDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrequentFlyerDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrequentFlyerDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
