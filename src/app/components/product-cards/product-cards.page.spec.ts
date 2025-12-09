import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardsPage } from './product-cards.page';

describe('ProductCardsPage', () => {
  let component: ProductCardsPage;
  let fixture: ComponentFixture<ProductCardsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductCardsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
