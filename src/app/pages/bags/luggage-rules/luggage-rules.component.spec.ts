import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuggageRulesComponent } from './luggage-rules.component';

describe('LuggageRulesComponent', () => {
  let component: LuggageRulesComponent;
  let fixture: ComponentFixture<LuggageRulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LuggageRulesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuggageRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
