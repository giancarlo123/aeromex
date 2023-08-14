import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimaticComponent } from './timatic.component';

describe('TimaticComponent', () => {
  let component: TimaticComponent;
  let fixture: ComponentFixture<TimaticComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TimaticComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimaticComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
