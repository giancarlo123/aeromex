import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintBagTagComponent } from './print-bag-tag.component';

describe('PrintBagTagComponent', () => {
  let component: PrintBagTagComponent;
  let fixture: ComponentFixture<PrintBagTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintBagTagComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintBagTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
