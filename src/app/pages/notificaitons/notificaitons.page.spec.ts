import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificaitonsPage } from './notificaitons.page';

describe('NotificaitonsPage', () => {
  let component: NotificaitonsPage;
  let fixture: ComponentFixture<NotificaitonsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NotificaitonsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
