import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesCardsPage } from './categories-cards.page';

describe('CategoriesCardsPage', () => {
  let component: CategoriesCardsPage;
  let fixture: ComponentFixture<CategoriesCardsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriesCardsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
