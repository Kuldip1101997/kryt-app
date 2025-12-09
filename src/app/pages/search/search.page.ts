import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {
  userDetail: any;
  categoryType: any = 'Products';
  productData: any = [];
  serchData: any = '';
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private events: EventService,
    private route: Router,
  ) {
    this.events.subscribe(this.route.url, (e: any) => {
      this.getProduct();

      const userDetail = localStorage.getItem('userDetail')
      if (userDetail) {
        this.userDetail = JSON.parse(userDetail)
      }
      console.log(userDetail)
    })
  }

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }

  ionViewWillEnter() {
    this.getProduct();
    this.statusBar()
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    console.log(userDetail)
  }

  profilePage() {
    if (this.userDetail) {
      this.navCtrl.navigateForward(['/profile']);
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in']);
    }
  }

  getProduct() {
    this.common.showLoading();
    this.service.getProduct(this.common.webType).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  productsearch(e: any) {
    // this.common.showLoading();
    this.service.productsearch(e, this.common.webType).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        // this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
