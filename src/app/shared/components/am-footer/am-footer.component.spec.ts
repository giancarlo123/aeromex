import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmFooterComponent } from './am-footer.component';

describe('AmFooterComponent', () => {
  let component: AmFooterComponent;
  let fixture: ComponentFixture<AmFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmFooterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
