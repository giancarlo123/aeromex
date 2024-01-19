/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { IropsComponent } from './Irops.component';

describe('IropsComponent', () => {
  let component: IropsComponent;
  let fixture: ComponentFixture<IropsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IropsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IropsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
