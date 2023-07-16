import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagTagPrintingConfirmComponent } from './bag-tag-printing-confirm.component';

describe('BagTagPrintingConfirmComponent', () => {
  let component: BagTagPrintingConfirmComponent;
  let fixture: ComponentFixture<BagTagPrintingConfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagTagPrintingConfirmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagTagPrintingConfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
