import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticeChildComponent } from './notice-child.component';

describe('NoticeChildComponent', () => {
  let component: NoticeChildComponent;
  let fixture: ComponentFixture<NoticeChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NoticeChildComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoticeChildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
