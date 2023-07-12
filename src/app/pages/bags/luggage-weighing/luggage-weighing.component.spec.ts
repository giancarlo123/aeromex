import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuggageWeighingComponent } from './luggage-weighing.component';

describe('LuggageWeighingComponent', () => {
  let component: LuggageWeighingComponent;
  let fixture: ComponentFixture<LuggageWeighingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LuggageWeighingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuggageWeighingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
