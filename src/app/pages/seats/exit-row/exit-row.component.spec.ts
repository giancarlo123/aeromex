import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExitRowComponent } from './exit-row.component';

describe('ExitRowComponent', () => {
  let component: ExitRowComponent;
  let fixture: ComponentFixture<ExitRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExitRowComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExitRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
