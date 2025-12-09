import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CategoriesCardsPageRoutingModule } from './categories-cards-routing.module';

import { CategoriesCardsPage } from './categories-cards.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CategoriesCardsPageRoutingModule
  ],
  declarations: [CategoriesCardsPage],
  exports: [CategoriesCardsPage]
})
export class CategoriesCardsPageModule { }
