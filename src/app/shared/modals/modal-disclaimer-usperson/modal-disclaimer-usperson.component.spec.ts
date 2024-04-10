import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDisclaimerUSPersonComponent } from './modal-disclaimer-usperson.component';

describe('ModalDisclaimerUSPersonComponent', () => {
  let component: ModalDisclaimerUSPersonComponent;
  let fixture: ComponentFixture<ModalDisclaimerUSPersonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalDisclaimerUSPersonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDisclaimerUSPersonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
