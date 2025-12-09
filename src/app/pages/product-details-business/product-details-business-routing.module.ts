import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProductDetailsBusinessPage } from './product-details-business.page';

const routes: Routes = [
  {
    path: '',
    component: ProductDetailsBusinessPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductDetailsBusinessPageRoutingModule {}
