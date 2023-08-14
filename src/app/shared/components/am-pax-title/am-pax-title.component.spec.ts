import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmPaxTitleComponent } from './am-pax-title.component';

describe('AmPaxTitleComponent', () => {
  let component: AmPaxTitleComponent;
  let fixture: ComponentFixture<AmPaxTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmPaxTitleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmPaxTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
