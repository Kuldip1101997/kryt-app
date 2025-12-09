import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesFilterPage } from './categories-filter.page';

describe('CategoriesFilterPage', () => {
  let component: CategoriesFilterPage;
  let fixture: ComponentFixture<CategoriesFilterPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriesFilterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
