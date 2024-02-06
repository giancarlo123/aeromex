import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmpassengerButtonSelectComponent } from './ampassenger-button-select.component';

describe('AmpassengerButtonSelectComponent', () => {
  let component: AmpassengerButtonSelectComponent;
  let fixture: ComponentFixture<AmpassengerButtonSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmpassengerButtonSelectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmpassengerButtonSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
