import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagsDropOffResultComponent } from './bags-drop-off-result.component';

describe('BagsDropOffResultComponent', () => {
  let component: BagsDropOffResultComponent;
  let fixture: ComponentFixture<BagsDropOffResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagsDropOffResultComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagsDropOffResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
