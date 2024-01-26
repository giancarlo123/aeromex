import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsPersonQuestionComponent } from './us-person-question.component';

describe('UsPersonQuestionComponent', () => {
  let component: UsPersonQuestionComponent;
  let fixture: ComponentFixture<UsPersonQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UsPersonQuestionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsPersonQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
