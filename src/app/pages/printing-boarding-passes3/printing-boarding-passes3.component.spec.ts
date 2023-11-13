import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintingBoardingPasses3Component } from './printing-boarding-passes3.component';

describe('PrintingBoardingPasses3Component', () => {
  let component: PrintingBoardingPasses3Component;
  let fixture: ComponentFixture<PrintingBoardingPasses3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintingBoardingPasses3Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintingBoardingPasses3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
