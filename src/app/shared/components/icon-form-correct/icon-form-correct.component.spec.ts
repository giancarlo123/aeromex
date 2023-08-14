import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconFormCorrectComponent } from './icon-form-correct.component';

describe('IconFormCorrectComponent', () => {
  let component: IconFormCorrectComponent;
  let fixture: ComponentFixture<IconFormCorrectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IconFormCorrectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconFormCorrectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
