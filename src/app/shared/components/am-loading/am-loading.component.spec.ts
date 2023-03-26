import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmLoadingComponent } from './am-loading.component';

describe('AmLoadingComponent', () => {
  let component: AmLoadingComponent;
  let fixture: ComponentFixture<AmLoadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmLoadingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
