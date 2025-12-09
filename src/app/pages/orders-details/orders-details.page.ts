import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { IonicSlides } from '@ionic/angular';
import * as moment from 'moment';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-orders-details',
  templateUrl: './orders-details.page.html',
  styleUrls: ['./orders-details.page.scss'],
})
export class OrdersDetailsPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  ordersId: any;
  productId: any;
  productIdData: any = {};
  categoriesId: any;
  off: any = 0;
  sizeData: any = [];
  selectedSlot: any = {};
  mainProductIdData: any = {};
  webType: any;
  moment: any = moment;
  currency: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.ordersId = params.ord_id;
      this.productId = params.product_id
      console.log(this.ordersId)
    });
  }

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }

  ionViewWillEnter() {
    this.statusBar()
    this.webType = localStorage.getItem('webType')
    console.log(this.webType);

    this.getProductRequest()
    this.currency = this.common.currency;
  }

  getProductRequest() {
    this.common.showLoading();
    this.service.getProductRequest(this.ordersId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res.data.productDetail);
        this.mainProductIdData = res.data;
        console.log(this.mainProductIdData?.rooms)
        this.productIdData = res.data.productDetail.find((f: any) => f._id === this.productId)
        console.log(this.productIdData.color)
        if (this.productIdData?.product?.offer) {
          this.off = Math.round(((this.productIdData?.product?.price * 100) / this.productIdData?.product?.offer) - 100).toFixed(2)
        }
        if (this.productIdData?.product?.varients.length) {
          this.sizeData = this.productIdData?.product?.varients[0];
          console.log(this.sizeData)
          this.selectedSlot = this.productIdData?.product?.varients[0]?.size[0];
        }
        this.categoriesId = res?.data?.category?._id;
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  goBack() {
    this.navCtrl.back();
  }

}
