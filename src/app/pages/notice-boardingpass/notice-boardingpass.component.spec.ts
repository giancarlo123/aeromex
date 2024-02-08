import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticeBoardingpassComponent } from './notice-boardingpass.component';

describe('NoticeBoardingpassComponent', () => {
  let component: NoticeBoardingpassComponent;
  let fixture: ComponentFixture<NoticeBoardingpassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NoticeBoardingpassComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoticeBoardingpassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
