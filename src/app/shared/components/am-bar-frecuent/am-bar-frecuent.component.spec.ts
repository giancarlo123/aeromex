import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmBarFrecuentComponent } from './am-bar-frecuent.component';

describe('AmBarFrecuentComponent', () => {
  let component: AmBarFrecuentComponent;
  let fixture: ComponentFixture<AmBarFrecuentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmBarFrecuentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmBarFrecuentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
