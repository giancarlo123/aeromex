import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmBagsPaymentComponent } from './am-bags-payment.component';

describe('AmBagsPaymentComponent', () => {
  let component: AmBagsPaymentComponent;
  let fixture: ComponentFixture<AmBagsPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmBagsPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmBagsPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
