import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintingBoardingPasses2Component } from './printing-boarding-passes2.component';

describe('PrintingBoardingPasses2Component', () => {
  let component: PrintingBoardingPasses2Component;
  let fixture: ComponentFixture<PrintingBoardingPasses2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintingBoardingPasses2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintingBoardingPasses2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
