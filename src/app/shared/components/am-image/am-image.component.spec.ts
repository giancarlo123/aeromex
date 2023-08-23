import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmImageComponent } from './am-image.component';

describe('AmImageComponent', () => {
  let component: AmImageComponent;
  let fixture: ComponentFixture<AmImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmImageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
