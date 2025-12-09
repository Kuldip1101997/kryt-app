import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CategoriesFilterPage } from './categories-filter.page';

const routes: Routes = [
  {
    path: '',
    component: CategoriesFilterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CategoriesFilterPageRoutingModule {}
