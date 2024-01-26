import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IropsonoElegibleModalComponent } from './IropsonoElegibleModal.component';

describe('IropsonoElegibleModalComponent', () => {
  let component: IropsonoElegibleModalComponent;
  let fixture: ComponentFixture<IropsonoElegibleModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IropsonoElegibleModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IropsonoElegibleModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
