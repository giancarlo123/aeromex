/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { IropsAfectedNoKioskComponent } from './irops-afected-no-kiosk.component';

describe('IropsAfectedNoKioskComponent', () => {
  let component: IropsAfectedNoKioskComponent;
  let fixture: ComponentFixture<IropsAfectedNoKioskComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IropsAfectedNoKioskComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IropsAfectedNoKioskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
