import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalApllyInfoComponent } from './modal-aplly-info.component';

describe('ModalApllyInfoComponent', () => {
  let component: ModalApllyInfoComponent;
  let fixture: ComponentFixture<ModalApllyInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalApllyInfoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalApllyInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
