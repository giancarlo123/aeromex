import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmKeyboardComponent } from './am-keyboard.component';

describe('AmKeyboardComponent', () => {
  let component: AmKeyboardComponent;
  let fixture: ComponentFixture<AmKeyboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmKeyboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmKeyboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
