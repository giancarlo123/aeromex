import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoosePassagersComponent } from './choose-passagers.component';

describe('ChoosePassagersComponent', () => {
  let component: ChoosePassagersComponent;
  let fixture: ComponentFixture<ChoosePassagersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChoosePassagersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoosePassagersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
