/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { Bags20kgOnlyWebAppModalComponent } from './bags-20kg-only-web-app-modal.component';

describe('Bags-20kgOnlyWebAppModalComponent', () => {
  let component: Bags20kgOnlyWebAppModalComponent;
  let fixture: ComponentFixture<Bags20kgOnlyWebAppModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Bags20kgOnlyWebAppModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Bags20kgOnlyWebAppModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
