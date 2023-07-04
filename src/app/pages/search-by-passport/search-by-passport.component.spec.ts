import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchbypassportComponent } from './search-by-passport.component';

describe('LanguagesComponent', () => {
  let component: SearchbypassportComponent;
  let fixture: ComponentFixture<SearchbypassportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchbypassportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchbypassportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
