import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmScrollComponent } from './am-scroll.component';

describe('AmScrollComponent', () => {
  let component: AmScrollComponent;
  let fixture: ComponentFixture<AmScrollComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmScrollComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmScrollComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
