import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmStatusbarComponent } from './am-statusbar.component';

describe('AmStatusbarComponent', () => {
  let component: AmStatusbarComponent;
  let fixture: ComponentFixture<AmStatusbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmStatusbarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmStatusbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
