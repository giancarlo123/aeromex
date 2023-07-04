import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseboardingpassComponent } from './use-boarding-pass.component';

describe('UseboardingpassComponent', () => {
  let component: UseboardingpassComponent;
  let fixture: ComponentFixture<UseboardingpassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UseboardingpassComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UseboardingpassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
