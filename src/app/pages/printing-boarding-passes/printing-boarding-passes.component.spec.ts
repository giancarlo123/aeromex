import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintingBoardingPassesComponent } from './printing-boarding-passes.component';

describe('PrintingBoardingPassesComponent', () => {
  let component: PrintingBoardingPassesComponent;
  let fixture: ComponentFixture<PrintingBoardingPassesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintingBoardingPassesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintingBoardingPassesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
