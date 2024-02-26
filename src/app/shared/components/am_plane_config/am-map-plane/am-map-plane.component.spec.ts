import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmMapPlaneComponent } from './am-map-plane.component';

describe('AmMapPlaneComponent', () => {
  let component: AmMapPlaneComponent;
  let fixture: ComponentFixture<AmMapPlaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmMapPlaneComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmMapPlaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
