import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagSelectionComponent } from './bag-selection.component';

describe('BagSelectionComponent', () => {
  let component: BagSelectionComponent;
  let fixture: ComponentFixture<BagSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagSelectionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
