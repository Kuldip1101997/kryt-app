import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { IonicSlides } from '@ionic/angular';
import { EventService } from 'src/app/event.service';
import { Router } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  settingData: any = [];
  productData: any = [];
  categoryData: any = [];
  categoryType: any = 'Products';
  userDetail: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private events: EventService,
    private route: Router,
  ) {

    this.events.subscribe(this.route.url, (e: any) => {
      console.log(e)
      this.getsetting();
      this.getProduct();
      this.getCategory();

      const userDetail = localStorage.getItem('userDetail')
      if (userDetail) {
        this.userDetail = JSON.parse(userDetail)
      }
      console.log(userDetail)
    })

    console.log(this.common.currency)
  }

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }

  ionViewWillEnter() {
    this.getsetting();
    this.getProduct();
    this.getCategory();
    this.statusBar();
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    console.log(userDetail)
  }

  searchPage() {
    this.navCtrl.navigateForward(['/tabs/search']);
  }

  profilePage() {
    if (this.userDetail) {
      this.navCtrl.navigateForward(['/profile']);
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in']);
    }
  }

  getsetting() {
    this.common.showLoading();
    this.service.getsetting().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.settingData = res.setting[0]?.carousel;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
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

  getCategory() {
    this.common.showLoading();
    this.service.getCategory(this.common.webType).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.categoryData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  productViewPage() {
    this.navCtrl.navigateForward(['/tabs/search']);
  }

  categoriesPage() {
    this.navCtrl.navigateForward(['/tabs/categories']);
  }
}
