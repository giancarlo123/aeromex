import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertPremierDisclaimerComponent } from './alert-premier-disclaimer.component';

describe('AlertPremierDisclaimerComponent', () => {
  let component: AlertPremierDisclaimerComponent;
  let fixture: ComponentFixture<AlertPremierDisclaimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlertPremierDisclaimerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlertPremierDisclaimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
