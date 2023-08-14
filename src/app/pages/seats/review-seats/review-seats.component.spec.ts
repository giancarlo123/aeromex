import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewSeatsComponent } from './review-seats.component';

describe('ReviewSeatsComponent', () => {
  let component: ReviewSeatsComponent;
  let fixture: ComponentFixture<ReviewSeatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviewSeatsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReviewSeatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
