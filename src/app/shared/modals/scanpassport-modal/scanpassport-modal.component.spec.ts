import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScanpassportModalComponent } from './scanpassport-modal.component';

describe('ScanpassportModalComponent', () => {
  let component: ScanpassportModalComponent;
  let fixture: ComponentFixture<ScanpassportModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScanpassportModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScanpassportModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
