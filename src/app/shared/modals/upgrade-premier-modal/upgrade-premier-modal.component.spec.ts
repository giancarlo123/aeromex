import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpgradePremierModalComponent } from './upgrade-premier-modal.component';

describe('UpgradePremierModalComponent', () => {
  let component: UpgradePremierModalComponent;
  let fixture: ComponentFixture<UpgradePremierModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpgradePremierModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpgradePremierModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
