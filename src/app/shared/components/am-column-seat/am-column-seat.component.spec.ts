import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmColumnSeatComponent } from './am-column-seat.component';

describe('AmColumnSeatComponent', () => {
  let component: AmColumnSeatComponent;
  let fixture: ComponentFixture<AmColumnSeatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmColumnSeatComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmColumnSeatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
