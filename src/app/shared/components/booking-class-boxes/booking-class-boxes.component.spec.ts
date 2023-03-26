import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingClassBoxesComponent } from './booking-class-boxes.component';

describe('BookingClassBoxesComponent', () => {
  let component: BookingClassBoxesComponent;
  let fixture: ComponentFixture<BookingClassBoxesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookingClassBoxesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingClassBoxesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
