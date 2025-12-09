import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CategoriesCardsPage } from './categories-cards.page';

const routes: Routes = [
  {
    path: '',
    component: CategoriesCardsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CategoriesCardsPageRoutingModule {}
