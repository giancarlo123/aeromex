import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmPremierDislaimerComponent } from './confirm-premier-dislaimer.component';

describe('ConfirmPremierDislaimerComponent', () => {
  let component: ConfirmPremierDislaimerComponent;
  let fixture: ComponentFixture<ConfirmPremierDislaimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmPremierDislaimerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmPremierDislaimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
