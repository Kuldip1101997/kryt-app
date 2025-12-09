import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProductCardsPage } from './product-cards.page';

const routes: Routes = [
  {
    path: '',
    component: ProductCardsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductCardsPageRoutingModule {}
