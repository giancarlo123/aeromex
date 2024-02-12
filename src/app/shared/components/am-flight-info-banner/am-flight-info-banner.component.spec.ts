import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmFlightInfoBannerComponent } from './am-flight-info-banner.component';

describe('AmFlightInfoBannerComponent', () => {
  let component: AmFlightInfoBannerComponent;
  let fixture: ComponentFixture<AmFlightInfoBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmFlightInfoBannerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmFlightInfoBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
