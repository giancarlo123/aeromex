import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticeGuaComponent } from './notice-gua.component';

describe('NoticeGuaComponent', () => {
  let component: NoticeGuaComponent;
  let fixture: ComponentFixture<NoticeGuaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NoticeGuaComponent ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NoticeGuaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

