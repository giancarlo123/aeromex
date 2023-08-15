import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmCounterComponent } from './am-counter.component';

describe('AmCounterComponent', () => {
  let component: AmCounterComponent;
  let fixture: ComponentFixture<AmCounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmCounterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
