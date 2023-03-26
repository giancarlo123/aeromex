import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmKeyComponent } from './am-key.component';

describe('AmKeyComponent', () => {
  let component: AmKeyComponent;
  let fixture: ComponentFixture<AmKeyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmKeyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmKeyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
