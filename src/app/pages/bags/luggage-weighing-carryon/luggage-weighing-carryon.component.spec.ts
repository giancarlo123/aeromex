import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuggageWeighingCarryOnComponent } from './luggage-weighing-carryon.component';

describe('LuggageWeighingCarryOnComponent', () => {
  let component: LuggageWeighingCarryOnComponent;
  let fixture: ComponentFixture<LuggageWeighingCarryOnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LuggageWeighingCarryOnComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuggageWeighingCarryOnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
