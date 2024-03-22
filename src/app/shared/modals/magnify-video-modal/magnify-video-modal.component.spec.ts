import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagnifyVideoModalComponent } from './magnify-video-modal.component';

describe('MagnifyVideoModalComponent', () => {
  let component: MagnifyVideoModalComponent;
  let fixture: ComponentFixture<MagnifyVideoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MagnifyVideoModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagnifyVideoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
