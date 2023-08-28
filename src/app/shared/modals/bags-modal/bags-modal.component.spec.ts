import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagsModalComponent } from './bags-modal.component';

describe('BagsModalComponent', () => {
  let component: BagsModalComponent;
  let fixture: ComponentFixture<BagsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagsModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
