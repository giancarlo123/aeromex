import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmRowSeatComponent } from './am-row-seat.component';

describe('AmRowSeatComponent', () => {
  let component: AmRowSeatComponent;
  let fixture: ComponentFixture<AmRowSeatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmRowSeatComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmRowSeatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
