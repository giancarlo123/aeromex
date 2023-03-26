import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmSeatCircleComponent } from './am-seat-circle.component';

describe('AmSeatCircleComponent', () => {
  let component: AmSeatCircleComponent;
  let fixture: ComponentFixture<AmSeatCircleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmSeatCircleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmSeatCircleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
