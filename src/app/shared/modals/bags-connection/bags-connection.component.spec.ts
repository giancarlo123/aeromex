import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagsConnectionComponent } from './bags-connection.component';

describe('BagsConnectionComponent', () => {
  let component: BagsConnectionComponent;
  let fixture: ComponentFixture<BagsConnectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagsConnectionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagsConnectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
