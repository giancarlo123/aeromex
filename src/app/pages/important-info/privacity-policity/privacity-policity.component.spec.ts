import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivacityPolicityComponent } from './privacity-policity.component';

describe('PrivacityPolicityComponent', () => {
  let component: PrivacityPolicityComponent;
  let fixture: ComponentFixture<PrivacityPolicityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivacityPolicityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrivacityPolicityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
