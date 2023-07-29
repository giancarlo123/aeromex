import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScanpassportComponent } from './scan-passport.component';

describe('ScanpassportComponent', () => {
  let component: ScanpassportComponent;
  let fixture: ComponentFixture<ScanpassportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScanpassportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScanpassportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
