import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NotificaitonsPageRoutingModule } from './notificaitons-routing.module';

import { NotificaitonsPage } from './notificaitons.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NotificaitonsPageRoutingModule
  ],
  declarations: [NotificaitonsPage]
})
export class NotificaitonsPageModule {}
