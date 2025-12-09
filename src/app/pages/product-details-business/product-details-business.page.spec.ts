import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailsBusinessPage } from './product-details-business.page';

describe('ProductDetailsBusinessPage', () => {
  let component: ProductDetailsBusinessPage;
  let fixture: ComponentFixture<ProductDetailsBusinessPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductDetailsBusinessPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
