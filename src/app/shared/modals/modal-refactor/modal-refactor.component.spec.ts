import { ComponentFixture, TestBed } from '@angular/core/testing';

import { modalRefactorComponent } from './modal-refactor.component';

describe('BagsConnectionComponent', () => {
  let component: modalRefactorComponent;
  let fixture: ComponentFixture<modalRefactorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ modalRefactorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(modalRefactorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
