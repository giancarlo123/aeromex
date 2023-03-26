import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FindByDestinationComponent } from './find-by-destination.component';

describe('FindByDestinationComponent', () => {
  let component: FindByDestinationComponent;
  let fixture: ComponentFixture<FindByDestinationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FindByDestinationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FindByDestinationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
