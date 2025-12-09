import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { HttpParams } from '@angular/common/http';
import * as moment from 'moment';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
})
export class ProductDetailsPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  productId: any;
  productIdData: any = {};
  off: any = 0;
  sizeData: any = [];
  selectedSlot: any = {};
  categoriesId: any;
  productData: any = [];
  cartData: any = [];
  userDetail: any;
  reviewsBtn: any = 'Product';
  productReviews: any = [];
  moment: any = moment;
  reting: any = 0;
  sellerReviews: any = [];
  currency: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.statusBar();
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.productId = params.pro_id;
      console.log(this.productId)

      const userDetail = localStorage.getItem('userDetail')
      if (userDetail) {
        this.userDetail = JSON.parse(userDetail)
      }
      this.getProductByslug()
      this.currency = this.common.currency;
    });
  }

  ngOnInit() {
  }
  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }

  chat() {

    this.common.showLoading();
    const data = {
      conn_id: this.productIdData.userid + this.userDetail._id,
      user: this.productIdData.userid,
      customer: this.userDetail._id,
      type: 'sellersupport',
      to: 'user'
    }
    this.service.createConnection(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.navCtrl.navigateForward('/inbox')
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // ionViewWillEnter() {
  //   const userDetail = localStorage.getItem('userDetail')
  //   if (userDetail) {
  //     this.userDetail = JSON.parse(userDetail)
  //   }
  //   this.getProductByslug()
  // }

  productReviewsButton(type: any) {
    console.log(type)
    this.reviewsBtn = type
  }

  getProductByslug() {
    this.common.showLoading();
    this.service.getProductByslug(this.productId, this.userDetail?._id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.productIdData = res.data;
        this.productReviews = res.data?.reviews;
        this.sellerReviews = res.data?.sellerreviews;
        if (this.productIdData?.offer) {
          this.off = Math.round(((this.productIdData?.price * 100) / this.productIdData?.offer)).toFixed(2)
        }
        if (this.productIdData?.varients.length) {
          this.sizeData = this.productIdData?.varients[0];
          // console.log(this.sizeData)
          // this.selectedSlot = this.productIdData?.varients[0]?.size[0];
        }
        this.categoriesId = res?.data?.category?._id;
        this.getProductByCatrgoryId(res?.data?.category?.slug, res?.data?._id)
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getProductByCatrgoryId(category_id: any, product_id: any) {
    this.common.showLoading();
    let data = new HttpParams()
    data = data.append('category', category_id)
    data = data.append('product_id', product_id)
    this.service.getProductByCatrgoryId(data).subscribe(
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

  goBack() {
    this.navCtrl.back();
  }

  cartPage() {
    const addCartData = localStorage.getItem("addCartDetail");
    if (addCartData) {
      this.cartData = JSON.parse(addCartData)
    }

    console.log(this.cartData)
    const d = this.cartData
    const c = this.cartData.find((f: any) => f._id === this.productIdData?._id)
    if (!c) {
      console.log(d)
      this.productIdData.qty = 1
      this.productIdData.total = this.productIdData.price,
        this.productIdData.color = this.sizeData?.color,
        this.productIdData.size = this.selectedSlot?.size,
        console.log(this.sizeData)
      d.push(this.productIdData)
      // setCartData(d)
      localStorage.setItem("addCartDetail", JSON.stringify(d));
    }
    this.navCtrl.navigateForward(['/tabs/cart']);
  }

  onRatingChange(e: any) {
    console.log(e)
    this.reting = e.rating
    e.rating = e.rating
  }
}
