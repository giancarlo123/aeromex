import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmBagsBannerComponent } from './am-bags-banner.component';

describe('BagsBannerComponent', () => {
  let component: AmBagsBannerComponent;
  let fixture: ComponentFixture<AmBagsBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmBagsBannerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmBagsBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
