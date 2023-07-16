import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuPassengerSelectionComponent } from './menu-passenger-selection.component';

describe('MenuPassengerSelectionComponent', () => {
  let component: MenuPassengerSelectionComponent;
  let fixture: ComponentFixture<MenuPassengerSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuPassengerSelectionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuPassengerSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
