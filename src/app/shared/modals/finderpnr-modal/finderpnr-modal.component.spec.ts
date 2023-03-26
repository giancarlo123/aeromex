import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinderpnrModalComponent } from './finderpnr-modal.component';

describe('FinderpnrModalComponent', () => {
  let component: FinderpnrModalComponent;
  let fixture: ComponentFixture<FinderpnrModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FinderpnrModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FinderpnrModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
