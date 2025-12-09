import { Component, OnInit } from '@angular/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-product-view',
  templateUrl: './product-view.page.html',
  styleUrls: ['./product-view.page.scss'],
})
export class ProductViewPage implements OnInit {
  productData: any = [];
  categoryType: any = 'Products';
  serchData: any = '';
  userDetail: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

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

  productsearch() {
    // this.common.showLoading();
    // this.service.productsearch(this.serchData).subscribe(
    //   (res: any) => {
    //     this.common.hideLoading();
    //     console.log(res);
    //     this.productData = res.data;
    //     // this.common.presentToaster(res?.message)
    //   },
    //   (err) => {
    //     this.common.hideLoading();
    //     console.log(err);
    //     this.common.presentToaster(err?.error?.message);
    //   }
    // );
  }
}
