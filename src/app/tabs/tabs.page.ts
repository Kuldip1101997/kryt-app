import { Component } from '@angular/core';
import { CommonService } from '../common.service';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { EventService } from '../event.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  currentTabs: any;
  webType: any
  constructor(
    private common: CommonService,
    private route: Router,
    private navCtrl: NavController,
    private events: EventService
  ) {

  }

  ionViewWillEnter() {
    this.webType = this.common.webType
    console.log(this.webType)
  }

  setWebType(type: any) {
    this.webType = type
    this.common.webType = type
    console.log(this.route.url)
    localStorage.setItem('webType', type)
    this.navCtrl.navigateForward(this.route.url)
    this.events.publish(this.route.url, this.route.url)
  }

  selected(e: any) {
    console.log(e)
    this.currentTabs = e.tab
  }
}
